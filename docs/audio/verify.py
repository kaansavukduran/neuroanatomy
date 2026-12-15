"""Check that each offline narration matches the latest captions and is a playable mono MP3."""
from pathlib import Path
import hashlib, json, soundfile as sf, sys, numpy as np, re
src=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'phrases.json'))
out=Path(sys.argv[2] if len(sys.argv)>2 else 'mp3')
meta=json.load(open(out.name+'-generated.json'))
checks=Path(out.name+'-checked.json')
asr=json.load(open(checks)) if checks.exists() else {}
# Reuse text and vocab preparation only. No model or engine needs to be loaded.
from normalize import turkish
wrong=[]; n=total=size=0
minimum=1; maximum=0
for k,entry in src.items():
    text=entry['text'] if isinstance(entry,dict) else entry
    path=out/f'{k}.mp3'
    if not path.exists():
        wrong.append(k+' missing')
        continue
    account=meta[k]
    if account['spoken']!=turkish(text):
        wrong.append(k+' changed text')
    raw=path.read_bytes()
    if hashlib.sha256(raw).hexdigest()!=account['sha256']:
        wrong.append(k+' changed file')
    if k.endswith('-q') and len(account['spoken'].split('|'))!=4:
        wrong.append(k+' missing choices')
    a,sr=sf.read(str(path))
    assert sf.info(str(path)).format=='MP3' and len(a.shape)==1 and sr==24000 and len(a)>sr
    assert np.abs(a).max()<1 and np.isfinite(a).all()
    rms=np.sqrt(np.mean(a**2)); db=20*np.log10(rms)
    if db<-32 or db>-17: wrong.append(f'{k} level {db}')
    minimum=min(minimum,rms)
    maximum=max(maximum,np.abs(a).max())
    total+=len(a)/sr
    size+=len(raw)
    n+=asr.get(k,{}).get('sha')==account['sha256']
extra={p.stem for p in out.glob('*.mp3')}-set(src)
print(f'{len(src)} expected, {len(extra)} extraneous, {len(wrong)} problems, {n} ASR checks')
print(f'{total:.1f}s, {size/1e6:.2f} MB, min RMS {20*np.log10(minimum):.2f} dBFS, max peak {20*np.log10(maximum):.2f} dBFS')
if extra: print('Extra',sorted(extra))
if wrong: print(wrong);sys.exit(1)
