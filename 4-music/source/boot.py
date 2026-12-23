"""Kokoro speech -> first sung clip (becomes the sung reference)"""
from sing import *
import re,librosa
cfg,m,D=load(); print('mps GB',torch.mps.current_allocated_memory()/1e9,flush=True)
B,NN,L,S=build()
for v in sys.argv[1:]:
    j=json.load(open(f'{R}/work/k_{v}.json')); wav=f'{R}/work/k_{v}.wav'; y,_=sf.read(wav,dtype='float32')
    f0,_,_=librosa.pyin(y,fmin=90,fmax=500,sr=24000,hop_length=480,frame_length=2048)
    txt='今天晚上我站在舞台上轻轻唱一首歌给你听'; ph=['zh_'+OV.get(c,p) for c,p in zip(txt,lazy_pinyin(txt,style=Style.TONE3,neutral_tone_with_five=True))]
    # syllables end at tone digits; durations have bos/eos
    d=np.array(j['dur'])*600/24000; s=j['ph']; cur=d[0]; out=[]; pend=0; k=0
    for c,x in zip(s,d[1:-1]):
        if re.match(r'[\s,，。.!?/;]',c): out.append(['<SP>',x]); continue
        pend+=x
        if c.isdigit(): out.append([ph[k],pend]); k+=1; pend=0
    assert k==len(ph),(k,len(ph),s); out=[['<SP>',cur]]+out+[['<SP>',d[-1]]]
    t=0; M=[];Y=[]
    for q,x in out:
        seg=f0[int(t*50):int((t+x)*50)+1]; seg=seg[~np.isnan(seg)]; M.append(0 if q=='<SP>' else int(round(librosa.hz_to_midi(np.median(seg)))) if len(seg) else 57); Y.append(1 if q=='<SP>' else 2); t+=x
    print(v,'speech pitches',[x for x in M if x])
    pm=dict(duration=' '.join(f'{x:.4f}' for _,x in out),phoneme=' '.join(q for q,_ in out),note_pitch=' '.join(map(str,M)),note_type=' '.join(map(str,Y)))
    li=[i for i,l in enumerate(L) if l['section']=='Chorus'][:2]
    for sh in ((-12,) if v[:2]=='zm' else (0,)):
        tm,t0,dur=meta(NN,L,li,sh); t1=time.time(); a=infer(m,D,pm,wav,tm,7); f=f'{R}/work/boot_{v}'
        sf.write(f+'.wav',a,24000); json.dump(tm,open(f+'.json','w')); print(v,sh,'len',len(a)/24000,'want',dur,'took',round(time.time()-t1,1),'peak',abs(a).max(),flush=True)
