"""Arrangement -> one stem per instrument (GeneralUser GS samples)."""
import os,sys,re,numpy as np,soundfile as sf,tinysoundfont
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,R+'/scripts')
from songdata import build,T,P,BPM
rng=np.random.default_rng(5); B,NN,L,S=build(); SR=48000; END=T(len(B)*4)+3
Q={'':(0,4,7),'m':(0,3,7),'7':(0,4,7,10),'m7':(0,3,7,10),'m6':(0,3,7,9),'7sus4':(0,5,7,10)}
def ch(s,sh):
    m=re.match(r'([A-G][#b]?)(m7|m6|m|7sus4|7)?(?:/([A-G][#b]?))?$',s); f=lambda x:(dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)[x[0]]+x.count('#')-x.count('b')+sh)%12
    r=f(m[1]); return r,[(r+i)%12 for i in Q[m[2] or '']],f(m[3]) if m[3] else r
E={}
def add(part,b,p,d,v,j=.006): E.setdefault(part,[]).append((max(0,T(b)+rng.normal(0,j)),T(b+d),int(p),int(np.clip(v+rng.normal(0,4),1,127))))
def voic(pcs,lo): 
    o=[]
    for pc in pcs: o.append(lo+(pc-lo)%12)
    return sorted(o)
def low(pc,lo=28): return lo+(pc-lo)%12
def mel(part,b,s,sh,v,leg=.92):
    for tk in s.split():
        n,d=tk.split(':'); d=float(d)
        if n!='r': add(part,b,P(n)+sh,d*leg,v)
        b+=d
bars=[]
for i,(sec,sh,cs) in enumerate(B): bars.append((sec,sh,[(k*4/len(cs),4/len(cs),*ch(c,sh)) for k,c in enumerate(cs)]))
for s in S:
    n,b0,nb,sh=s['name'],s['bar'],s['bars'],s['shift']
    for k in range(nb):
        i=b0+k; b=i*4; C=bars[i][2]; nxt=bars[i+1][2][0] if i+1<len(bars) else C[0]
        big=n in('Chorus','Final Chorus'); fin=n=='Final Chorus'
        stop=(n=='Verse 2' and k==8)or(n=='Intro' and k==3)
        last=n=='Outro' and k==2
        # ---- bass
        if last: add('bass',b,low(C[0][4]),.8,100); add('bass',b+2,low(C[0][4]),1,112)
        elif stop: add('bass',b,low(C[0][4]),.5,96)
        elif n=='Bridge':
            for o,d,r,pc,bs in C: add('bass',b+o,low(bs),d*.9,78)
            if k==7: add('bass',b+2,low(C[0][2])+7,.9,88); add('bass',b+3,low(C[0][2])+4,.9,92)
        elif big:
            for o,d,r,pc,bs in C:
                w=[low(bs),low(pc[1]),low(pc[2]),None] if d==4 else [low(bs),None]
                nb_=low(nxt[4]) if o+d==4 else low(C[1][4])
                w[-1]=nb_+(1 if rng.random()<.4 else -1)
                for q,p in enumerate(w): add('bass',b+o+q,p,.88,98 if q%2==0 else 90)
        else:
            for o,d,r,pc,bs in C:
                add('bass',b+o,low(bs),.75,92)
                if d==4: add('bass',b+2,low(pc[2]) if bs==r else low(r),.75,84); 
                if d==4 and k%2==1: add('bass',b+3.5,low(nxt[4])-1,.4,76)
        # ---- drums (brush kit)
        D=lambda o,p,v,d=.4: add('drums',b+o,p,d,v,.004)
        if last: D(0,36,90);D(0,49,64,3);D(2,36,110);D(2,38,105);D(2,49,84,3)
        elif stop:
            D(0,36,90)
            for q,o in enumerate((1,1.5,2,2.5,3,3.25,3.5,3.75)): D(o,(76,77)[q%2] if q<4 else 38,58+q*7)
        elif n=='Intro' and k<2: D(1,44,40);D(3,44,44); D(2.5,76,40)
        elif n=='Bridge':
            D(0,40,48,3.6); D(2,44,38)
            if k==7:
                for q in range(8): D(2+q*.25,38,42+q*9)
        elif big:
            D(0,36,86);D(2,36,78);D(1,38,82);D(3,38,88)
            for o in(0,1,1.5,2,3,3.5): D(o,51,62 if o%1==0 else 50)
            D(1,44,56);D(3,44,56)
            if k==0: D(0,49,86 if fin else 78,4)
            if k%4==3: D(3.5,38,64);D(2.5,38,52);D(3.75,45,60)
            if fin and k%2: D(3.5,54,50)
            if fin: D(1,54,58);D(3,54,58)
        else:
            D(0,40,56,.9);D(2,40,52,.9);D(1,38,54);D(3,38,60);D(1,44,50);D(3,44,52);D(0,36,62)
            if n=='Verse 2': D(1.5,76,40);D(3.5,77,40)
            if n=='Pre-Chorus':
                D(2,36,60)
                if k==3:
                    for q in range(6): D(2.5+q*.25,38,48+q*9)
        # ---- pizzicato
        for o,d,r,pc,bs in C:
            v3=voic(pc[:4] if len(pc)>3 else pc,57+sh)
            if last:
                if o==0:
                    for t in(0,2): [add('pizz',b+t,p+12*(q>1),.4,100) for q,p in enumerate(v3)]
            elif stop: 
                [add('pizz',b,p,.3,96) for p in v3]
                if n=='Verse 2':
                    for q,p in enumerate((76,74,71,68)): add('pizz',b+1+q*.5,p,.3,80+q*4)
            elif n=='Bridge':
                if k>=6: [add('pizz',b+o+t,v3[int(t*2)%len(v3)]+12,.3,58+k*3) for t in np.arange(0,d,.5)]
            elif big:
                for t in np.arange(.5,d,1): [add('pizz',b+o+t,p+12,.25,60) for p in v3[-3:]]
            else:
                pat=[0,1,2,1,0,2,1,2]
                for q,t in enumerate(np.arange(0,d,.5)): add('pizz',b+o+t,v3[pat[(q+2*(k%2))%8]%len(v3)]+(12 if q%4==3 else 0),.3,82 if q%2==0 else 66)
            # ---- guitar (la pompe) chorus, pre
            if (big or n=='Pre-Chorus' or (n=='Outro' and not last)) and not stop:
                g=voic(pc,50+sh)
                for t in range(int(d)): 
                    st=(o+t)%2==1
                    for q,p in enumerate(g): add('gtr',b+o+t+q*.012,p,.32 if st else .6,(78 if st else 62)-(14 if n=='Pre-Chorus' else 0))
            # ---- accordion
            a=voic(pc,60+sh)
            if last:
                for t in(0,2): [add('acc',b+t,p,.5 if t==0 else 1.2,92) for p in a]
            elif big: [add('acc',b+o,p,d*.96,66+8*fin) for p in a]
            elif n in('Verse 1','Verse 2','Interlude') and not stop:
                for t in(1,3): 
                    if o<=t<o+d: [add('acc',b+t,p,.22,56 if n=='Verse 1' else 64) for p in a[:3]]
            elif n=='Bridge': [add('acc',b+o,p,d*.98,46+3*k) for p in a]
            # ---- strings
            st=voic(pc,55+sh)
            if big: [add('str',b+o,p+(12 if fin else 0),d*.98,58+10*fin) for p in st]
            if n=='Pre-Chorus' or (n=='Bridge' and k>=4): [add('trem',b+o,p,d*.98,44+10*(k%4)) for p in st]
            if n=='Bridge' and not k==7:
                e=voic(pc,60)+[voic(pc,60)[0]+12]
                for q,t in enumerate(np.arange(0,d,.5)): add('pno',b+o+t,e[[0,1,2,3,2,1,2,1][q%8]%len(e)],.9,54 if q else 62)
                add('pno',b+o,low(bs,40),d*.95,56)
    b=b0*4
    if n=='Intro':
        mel('cla',b,'a4:.5 c5:.5 e5:.5 d#5:.5 e5:1 r:1 d5:.5 b4:.5 g#4:.5 b4:.5 e4:1 r:1 a4:.5 c5:.5 e5:.5 g#5:.5 a5:1.5 r:.5 g#5:.5',0,84)
        for r0 in(9,11): 
            for q in range(6): add('glk',b+r0+q*.125,(88,92)[q%2],.12,66,.001)     # telephone bell
    if n=='Interlude':
        mel('cla',b,'r:1 a5:.5 f5:.5 g#5:.5 e5:.5 d5:.5 b4:.5 c5:.5 a4:.5 c5:.5 e5:.5 a5:1 e5:1 d#5:.5 e5:.5 f5:.5 e5:.5 d5:.5 b4:.5 g#4:1',0,86)
    if n in('Verse 1','Verse 2'):
        f=[(2.5,'e5:.5 d#5:.5 e5:.5'),(7,'g#4:.5 b4:.5'),(18.5,'a5:.5 f5:.5 c5:.5'),(23,'e5:.5 g5:.5')]
        if n=='Verse 1': f+=[(31,'d5:.5 b4:.5')]
        else: f[0]=(3,'e5:.5 d#5:.5')
        for o,m in f: mel('cla' if n=='Verse 1' else 'glk',b+o,m,0 if n=='Verse 1' else 12,72 if n=='Verse 1' else 60,.6)
    if n=='Pre-Chorus': mel('cla',b,'r:3 a4:.5 c5:.5 r:3 b4:.5 d5:.5',0,70)
    if n in('Chorus','Final Chorus'):
        v=74 if n=='Chorus' else 84
        for o in(0,16):
            mel('cla',b+o,'r:2.5 e5:.5 g5:.5 e5:.5 r:2.5 d5:.5 b4:.5 d5:.5',sh,v)
            mel('glk',b+o,'e5:.5 g5:.5 c6:1 r:2 b5:.5 c6:.5 '+('g5:1' if o==0 else 'd6:1'),sh+12,60)
        mel('cla',b+32,'r:3 e5:.5 g5:.5' if n=='Chorus' else 'r:1 g4:.5 a4:.5 c5:.5 d5:.5 e5:.5 g5:.5',sh,v+4)
        if n=='Final Chorus': mel('cla',b+36,'e5:1 d5:.5 c5:.5 g4:2',sh,v)
    if n=='Bridge': mel('cla',b,'r:15 c5:.5 e5:.5 r:8 r:1 g5:.5 f5:.5 d5:.5 c5:.5 b4:.5 d5:.5 c#5:.5 e5:.5 g5:.5 a5:.5 b5:.5 c#6:.5',0,68)
    if n=='Outro':
        for p_,v in(('cla',90),('acc',84),('glk',58)): mel(p_,b,'e5:.5 g5:.5 c6:1.5 r:.5 b5:.5 a5:.5 a5:.5 g5:.5 f5:.5 d5:.5 g5:.5 b4:.5 a4:.5 b4:.5',sh+(12 if p_=='glk' else 0),v)
        mel('cla',b+8,'c5:.8 r:1.2 c6:1',sh,96)
PR=dict(bass=(0,32),drums=(128,40),pizz=(0,45),gtr=(0,24),acc=(0,21),str=(0,48),trem=(0,44),cla=(0,71),glk=(0,9),pno=(0,0))
os.makedirs(R+'/work/stems',exist_ok=True)
for part,ev in E.items():
    sy=tinysoundfont.Synth(samplerate=SR,gain=-6); sid=sy.sfload(R+'/models/sf/GeneralUser-GS.sf2'); bk,pr=PR[part]
    if part=='drums': sy.program_select(9,sid,bk,pr,True) if True else 0
    else: sy.program_select(0,sid,bk,pr)
    c=9 if part=='drums' else 0; tl=[]
    for a,z,p,v in ev: tl+=[(int(a*SR),1,p,v),(int(max(z,a+.05)*SR),0,p,0)]
    tl.sort(key=lambda x:(x[0],x[1])); pos=0; out=[]
    for t,on,p,v in tl:
        if t>pos: out.append(np.frombuffer(bytes(sy.generate(t-pos)),dtype=np.float32).copy()); pos=t
        sy.noteon(c,p,v) if on else sy.noteoff(c,p)
    out.append(np.frombuffer(bytes(sy.generate(int(END*SR)-pos)),dtype=np.float32).copy())
    y=np.concatenate(out).reshape(-1,2); sf.write(f'{R}/work/stems/{part}.wav',y,SR,subtype='FLOAT'); print(part,len(ev),'peak %.2f rms %.3f'%(abs(y).max(),y.std()),flush=True)
