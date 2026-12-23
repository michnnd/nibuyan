import warnings;warnings.filterwarnings('ignore')
import sys,json,re,numpy as np,soundfile as sf
from kokoro import KModel,KPipeline
R='hexgrad/Kokoro-82M-v1.1-zh'; m=KModel(repo_id=R).eval(); p=KPipeline(lang_code='z',repo_id=R,model=m)
t='今天晚上我站在舞台上，轻轻唱一首歌给你听。'
for v in sys.argv[2:]:
    for r in p(t,voice=v,speed=.8):
        d=r.pred_dur.tolist() if r.pred_dur is not None else None
        sf.write(f'{sys.argv[1]}/k_{v}.wav',r.audio.numpy(),24000); json.dump(dict(ph=r.phonemes,dur=d),open(f'{sys.argv[1]}/k_{v}.json','w'),ensure_ascii=False); print(v,r.phonemes,len(d),len(r.phonemes),sum(d)*600/24000,len(r.audio)/24000)
