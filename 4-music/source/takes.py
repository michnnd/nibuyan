"""Sing the whole song in 9 s phrases. Lead twice (2 seeds), harmony, and a male octave for the final chorus."""
from sing import *
import copy,threading,subprocess,re
from songdata import P
sw=lambda: float(re.search(r'used = ([\d.]+)M',subprocess.check_output(['sysctl','vm.swapusage'],text=True)).group(1)); s0=sw()
def dog():
    while 1:
        time.sleep(3)
        fr=int(re.search(r'(\d+)%',subprocess.check_output(['memory_pressure'],text=True).splitlines()[-1]).group(1))
        if fr<25: print('STOP: free memory',fr,flush=True); os._exit(4)
        if sw()-s0>2000: print('STOP: swap grew',flush=True); os._exit(3)
threading.Thread(target=dog,daemon=True).start()
cfg,m,D=load(); B,NN,L,S=build()
G=[];
for i in range(0,len(L)):
    if G and len(G[-1])<2 and L[G[-1][-1]]['section']==L[i]['section'] and L[i]['b0']-L[G[-1][-1]]['b1']<4: G[-1].append(i)
    else: G.append([i])
print(G)
H=copy.deepcopy(NN); HM={}
def seth(i,ps):
    ns=[n for n in H if n['line']==i]; ps=ps.split(); assert len(ps)==len(ns),(i,len(ps),len(ns)); sh=ns[0]['p']-ns[0]['w']
    for n,p in zip(ns,ps): n['p']=P(p)+sh
    HM[i]=1
for i,l in enumerate(L):
    if 'Chorus' in l['section'] and 'Pre' not in l['section']:
        if '這齣戲' in l['text']: seth(i,'c4 e4 g4 g4 a4 '+('d4' if L[i-1]['section']!=l['section'] else 'b4'))
        elif '掛掉' in l['text']: seth(i,'a4 a4 f4 f4 f4 f4 a4 d4 g4 b4 g4 b4 g4 g4')
        elif '把燈' in l['text']: seth(i,'f4 a4 f4 a4 f4 a4 f4 a4 d4 g4 b4 g4 b4 g4 g4')
fin=[i for i,l in enumerate(L) if l['section']=='Final Chorus']
os.makedirs(R+'/takes',exist_ok=True)
def run(tag,v,groups,notes,seed,sh=0):
    pm=json.load(open(f'{R}/work/boot_{v}.json')); w=f'{R}/work/boot_{v}.wav'
    for g in groups:
        f=f'{R}/takes/{tag}_{g[0]:02d}'
        if os.path.exists(f+'.wav'): continue
        tm,t0,dur=meta(notes,L,g,sh); a=infer(m,D,pm,w,tm,seed*100+g[0]); sf.write(f+'.wav',a,24000); tm.update(t0=t0,lines=g); json.dump(tm,open(f+'.json','w'))
    print(tag,'done',time.strftime('%T'),flush=True)
gl=[g for g in G if '掛掉' in ''.join(L[i]['text'] for i in g)]
run('leadA','zf_027',G,NN,1)
run('harm','zf_017',[[i] for i in HM],H,2)
run('leadB','zf_027',gl,NN,3)
run('male','zm_056',[fin[:2],fin[2:]],NN,4,-12)
run('leadB','zf_027',[g for g in G if g[0] in(12,10,20,18,23)],NN,5)
run('leadC','zf_027',gl,NN,6)
