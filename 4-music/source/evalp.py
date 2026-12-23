"""Evaluate every phrase take with whisper-small + pitch; write pick.json (best lead per phrase)"""
from check import *
import glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,R+'/scripts'); from songdata import build
B,NN,L,S=build(); res={}
for f in sorted(glob.glob(R+'/takes/lead*.wav')):
    tag,g=os.path.basename(f)[:-4].split('_'); tm=json.load(open(f[:-4]+'.json')); ref=' '.join(L[i]['text'] for i in tm['lines']); y,sr=sf.read(f); h=asr(y,sr); e=pitch(y,sr,tm); c,p,n=score(ref,h)
    ok=int((abs(e)<.5).sum()); res.setdefault(int(g),{})[tag]=dict(chars=c,syl=p,n=n,pitch_ok=ok,notes=len(e),worst=round(float(np.nanmax(abs(e))),1),hyp=h); print(g,tag,f'char {c}/{n} syl {p}/{n} pitch {ok}/{len(e)}',h,flush=True)
pick=[(g,max(d,key=lambda t:d[t]['syl']/d[t]['n']+.6*d[t]['pitch_ok']/d[t]['notes']+.1*d[t]['chars']/d[t]['n'])) for g,d in sorted(res.items())]
json.dump(pick,open(R+'/work/pick.json','w')); json.dump(res,open(R+'/work/eval.json','w'),ensure_ascii=False,indent=1)
b=[res[g][t] for g,t in pick]; print(pick); print('PICKED char %d/%d syl %d/%d pitch %d/%d'%tuple(sum(x[k] for x in b) for k in('chars','n','syl','n','pitch_ok','notes')))
