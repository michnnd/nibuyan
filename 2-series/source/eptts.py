import warnings;warnings.filterwarnings('ignore')
import numpy as np,soundfile as sf,json,os,sys,re
from kokoro import KModel,KPipeline
from epvoices import V,VIC,MK
S=json.load(open('series.json')); R='hexgrad/Kokoro-82M-v1.1-zh'; m=KModel(repo_id=R).eval(); p=KPipeline(lang_code='z',repo_id=R,model=m)
def say(t,v,sp,st,f):
    t=t.replace('……','，').replace('…','，').replace('165','一六五').replace('呃，','呃，'); t=re.sub('，+','，',t).strip('，')
    if not re.search('[。？！]$',t): t+='。'
    a=np.concatenate([r.audio.numpy() for r in p(t,voice=v,speed=sp)]); n=np.where(np.abs(a)>.01)[0]; a=a[max(0,n[0]-500):n[-1]+1000]
    if st!=1: N=int(len(a)*st); a=np.interp(np.linspace(0,len(a)-1,N),np.arange(len(a)),a)
    a=a/np.abs(a).max()*.8; sf.write(f,a.astype('float32'),24000); return round(len(a)/24000,3)
for n in map(int,sys.argv[1:] or range(1,11)):
    E=S[n-1]; os.makedirs(f'ep/v{n}',exist_ok=True); D={}; L=[]
    for j,b in enumerate(E['beats']):
        t=b.get('zh') if b['k'] in('say','backstage') else b.get('voice') if b['k']=='chat' else None
        if not t: continue
        if b['k']=='chat': who=('mask',next(x['mask'] for x in E['beats'][j:] if x.get('mask')))
        elif b['k']=='backstage': who=('staff',)
        else: who=(b['who'],b.get('mask'))
        v,sp,st=MK[who[1]] if who[0]=='mask' else VIC[n] if who[0]=='victim' else V[who[0]]
        if b.get('mood') in('sad',): sp*=.93
        if b.get('mood')=='worried': sp*=.97
        D[f'b{j}']=say(t,v,sp,st,f'ep/v{n}/b{j}.wav'); L.append((f'b{j}',t))
    for k in('rule','hook'): v,sp,st=V['granny']; D[k]=say(E[k],v,sp,st,f'ep/v{n}/{k}.wav'); L.append((k,E[k]))
    json.dump(D,open(f'ep/v{n}/dur.json','w')); json.dump(L,open(f'ep/v{n}/lines.json','w'),ensure_ascii=False); print(n,round(sum(D.values()),1),flush=True)
