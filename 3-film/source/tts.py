import warnings;warnings.filterwarnings('ignore')
import torch;torch.set_num_threads(3)
import numpy as np,soundfile as sf,json,os,sys,re,hashlib
from kokoro import KModel,KPipeline
from voices import V
R='hexgrad/Kokoro-82M-v1.1-zh'; D=os.environ.get('DEV','cpu'); m=KModel(repo_id=R).to(D).eval(); p=KPipeline(lang_code='z',repo_id=R,model=m)
def say(t,v,sp,st,f):
    t=t.replace('165','一六五'); t=re.sub('[「」『』《》（）]','',t); t=re.sub('[…—～]+','，',t); t=re.sub('，+','，',t).strip('，')
    t=re.sub('，([。？！])',r'\1',t)
    if not re.search('[。？！]$',t): t+='。'
    a=np.concatenate([r.audio.cpu().numpy() for r in p(t,voice=v,speed=sp)]); n=np.where(np.abs(a)>.01)[0]; a=a[max(0,n[0]-500):n[-1]+1000]
    if st!=1: N=int(len(a)*st); a=np.interp(np.linspace(0,len(a)-1,N),np.arange(len(a)),a)
    sf.write(f,(a/np.abs(a).max()*.8).astype('float32'),24000)
for n in sys.argv[1:]:
    c=json.load(open(f'script/ch{int(n):02d}.json')); os.makedirs('v',exist_ok=True); k=0
    for s in c['scenes']:
        for b in s['beats']:
            if b.get('zh') and b.get('who'):
                v,sp,st=V[b['who']]; mo=b.get('mood'); sp*={'sad':.92,'worried':.97,'happy':1.03,'surprised':1.03}.get(mo,1)
                h=hashlib.md5(f"{b['who']}|{b['zh']}|{round(sp,3)}|{st}".encode()).hexdigest()[:12]; f=f'v/{h}.wav'
                if not os.path.exists(f): say(b['zh'],v,sp,st,f); k+=1
    print('ch',n,'new lines',k,flush=True)
