import warnings;warnings.filterwarnings('ignore')
import numpy as np,soundfile as sf,json
from kokoro import KModel,KPipeline
from lines import L,V
R='hexgrad/Kokoro-82M-v1.1-zh'; m=KModel(repo_id=R).eval(); p=KPipeline(lang_code='z',repo_id=R,model=m); D={}
for i,v,s,t in L:
    a=np.concatenate([r.audio.numpy() for r in p(t,voice=V[v],speed=s)]); n=np.where(np.abs(a)>.01)[0]; a=a[max(0,n[0]-600):n[-1]+1200]; 
    if v=='lady': N=int(len(a)*1.09); a=np.interp(np.linspace(0,len(a)-1,N),np.arange(len(a)),a)  # a little lower and slower
    a=a/np.abs(a).max()*.8
    sf.write(f'voice/{i}.wav',a.astype('float32'),24000); D[i]=round(len(a)/24000,2)
json.dump(D,open('voice/dur.json','w')); print(D,sum(D.values()))
