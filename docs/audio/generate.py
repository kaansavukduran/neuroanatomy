"""Offline Ahenk Cep ONNX client for project-specific, short Turkish captions.
Run from a folder containing the four FP32 graphs and cfg.json, then
python generate.py phrases.json mp3
Requires onnxruntime, numpy, scipy, lameenc and soundfile.
See voice-credit.md for attribution and model location.
"""
from pathlib import Path
import os, re, sys, json, hashlib, time, unicodedata
import numpy as np
import scipy.signal as ss
import soundfile as sf
import onnxruntime as ort
import lameenc
ort.disable_telemetry_events()
config = json.loads(Path('cfg.json').read_text())
vocab = {ch:i for i,ch in enumerate(config['vocab'])}
options = ort.SessionOptions()
options.intra_op_num_threads = int(os.environ.get('TTS_THREADS','2'))
options.inter_op_num_threads = 1
options.add_session_config_entry("session.intra_op.allow_spinning","0")
options.graph_optimization_level=ort.GraphOptimizationLevel.ORT_ENABLE_ALL
options.log_severity_level=3

def graph(name):
    item = config['files'][name]['fp32']
    path = Path(item['file'])
    assert hashlib.sha256(path.read_bytes()).hexdigest()==item['sha256']
    return ort.InferenceSession(str(path), sess_options=options, providers=['CPUExecutionProvider'])

textnet, condnet, flow, vocoder = [graph(x) for x in ('text','cond','step','decoder')]
def scalar(x): return np.array([x], np.float32)

from normalize import turkish

def render(s, style='neutral', speed=.93, seed=7, steps=16, cfg=2.0):
    word_counts=np.array([len(w)+1 for w in s.split()])
    word_counts[-1]-=1
    words=np.repeat(np.arange(len(word_counts)),word_counts)
    first=np.repeat(np.cumsum(word_counts)-word_counts,word_counts)
    ids=np.array([[vocab[char] for char in s]],np.int64)
    h,duration=textnet.run(None, {'ids':ids,'style':np.array([config['styles'].index(style)],np.int64)})
    duration=duration/speed
    length=np.clip(np.rint(np.bincount(words,weights=duration[0])),1,250).astype(np.int64)
    frame_to_word=np.repeat(np.arange(len(length)),length)
    position=np.concatenate([np.arange(n)/n for n in length]).astype(np.float32)
    cond=condnet.run(None,{'h':h,'dur':duration,'cw':words[None],'wstart':first[None],
                            'fw':frame_to_word[None],'fp':position[None]})[0]
    state=np.random.default_rng(seed).standard_normal((1,len(position),config['latent_dim']),dtype=np.float32)
    for i in range(steps):
        state=flow.run(None,{'x':state,'cond':cond,'t':scalar(i/steps),'dt':scalar(1/steps),'cfg':scalar(cfg)})[0]
    wave=vocoder.run(None,{'z':np.ascontiguousarray(state.transpose(0,2,1))})[0][0]
    assert len(wave)==len(position)*config['hop']
    return wave

def output(s, path, **kwargs):
    pieces=[]
    for segment in s.split('|'):
        assert len(segment) < 230, segment
        if pieces: pieces.append(np.zeros(12480,np.float32))
        pieces.append(render(segment,**kwargs))
    audio=np.concatenate(pieces)
    rate=config['sample_rate']//2
    audio=ss.resample_poly(audio,1,2)
    audio=ss.sosfilt(ss.butter(2,62,'highpass',fs=rate,output='sos'),audio)
    rms=np.sqrt(np.mean(audio**2))
    peak=np.max(np.abs(audio))
    assert rms>1e-4 and np.isfinite(peak)
    audio*=min(0.78/peak,.103/rms)
    fade=np.linspace(0,1,120)
    audio[:len(fade)]*=fade
    audio[-len(fade):]*=fade[::-1]
    audio=np.pad(audio,(360,1440))
    encoder=lameenc.Encoder()
    encoder.set_bit_rate(64)
    encoder.set_in_sample_rate(rate)
    encoder.set_out_sample_rate(rate)
    encoder.set_channels(1)
    encoder.set_quality(2)
    mp3=encoder.encode((audio*32767).astype('<i2').tobytes())+encoder.flush()
    path.write_bytes(mp3)
    readback,rr=sf.read(str(path))
    assert rr==rate and np.abs(readback).max()<1 and np.sqrt(np.mean(readback**2))>.006
    return len(readback)/rate

def generate(d, folder):
    folder=Path(folder)
    folder.mkdir(exist_ok=True)
    audit=Path(f'{folder.name}-generated.json')
    records=json.loads(audit.read_text()) if audit.exists() else {}
    start=time.monotonic()
    fails=[]
    for i,(key,phrase) in enumerate(d.items()):
        assert re.fullmatch(r'[\w-]+',key),key
        params={}
        if isinstance(phrase,dict):
            params={k:v for k,v in phrase.items() if k!='text'}
            phrase=phrase['text']
        path=folder/f'{key}.mp3'
        try:
            s=turkish(phrase)
            if path.exists() and key in records and records[key]['spoken']==s and records[key]['params']==params:
                continue
            duration=output(s,path,**params)
            info={'spoken':s,'params':params,'duration':round(duration,3),'sha256':hashlib.sha256(path.read_bytes()).hexdigest()}
            records[key]=info
            audit.write_text(json.dumps(records,ensure_ascii=False,indent=1))
            print(f'{i+1}/{len(d)} {key} {duration:.2f}s',s,flush=True)
        except (AssertionError,ValueError) as e:
            fails.append((key,phrase,str(e)))
    print('synthesis completed in', round(time.monotonic()-start,2), 's')
    if fails: raise ValueError(fails)

if __name__=='__main__':
    generate(json.loads(Path(sys.argv[1]).read_text()), sys.argv[2])
