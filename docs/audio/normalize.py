import json, re, unicodedata
from pathlib import Path

vocab = {ch:i for i,ch in enumerate(json.loads(Path('cfg.json').read_text())['vocab'])}
def turkish(s):
    if '|' in s: return '|'.join(map(turkish,s.split('|')))
    s=unicodedata.normalize('NFC',s).replace('?.','?').replace('!.','!')
    s=s.replace('X ışın','iks ışın').replace('X-ışın','iks ışın')
    s=s.replace('ACA','a ce a').replace('PCA','pe ce a').replace('MCA','me ce a')
    ordinals = {'I':'birinci','II':'ikinci','III':'üçüncü','IV':'dördüncü','V':'beşinci',
                'VI':'altıncı','VII':'yedinci','VIII':'sekizinci','IX':'dokuzuncu','X':'onuncu','XI':'on birinci','XII':'on ikinci'}
    s=s.replace('V1.','beşinci sinirin birinci dalı.')
    s=re.sub(r'\b(?:XII|XI|IX|X|VIII|VII|VI|V|IV|III|II|I)\b',lambda match:ordinals[match[0]]+' sinir',s)
    s=s.replace('VPL','ve pe le').replace('Purkinje','Purkinye').replace('NAD⁺','nad artı').replace('NADH','nad haş')
    s=s.replace('GPCR','ge pe ce re').replace('G protein','ge protein').replace('GABA','gaba')
    s=s.replace('NMDA','en em de a').replace('AMPA','ampa')
    s=s.replace('ACTH','a ce te haş').replace('TSH','te se haş')
    s=s.replace('ADP','a de pe').replace('GLUT1','glut bir')
    s=s.replace('BT','be te').replace('ATP’yi','a te peyi').replace('EMG','e me ge')
    s=s.replace('ATP','a te pe').replace('NAD+','nad artı').replace('NAD','nad')
    s=s.replace('3B','üç boyutlu').replace('DNA','de ne a').replace('MR','emar').replace('BOS','bos').replace('EEG','e e ge')
    s=s.replace('İ','i').replace('I','ı').lower().translate(str.maketrans('âîû‘’“”–—','aiu\'\'""--'))
    s=' '.join(s.replace('…','.').split()).replace('"','').strip()
    if s[-1] not in '.?!': s+='.'
    if set(s)-set(vocab): raise ValueError((s,set(s)-set(vocab)))
    return s
