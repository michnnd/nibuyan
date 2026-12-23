import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000; D=json.load(open('voice/dur.json')); T={}
T['pick']=5.6; T['clerk']=6.7; e=lambda i:T[i]+D[i]
T['police']=e('clerk')+1.15; T['pros1']=e('police')+1.3; T['pros2']=e('pros1')+1.35; T['pros3']=e('pros2')+.9; T['page']=e('pros3')+.95
T['pros4']=T['page']+6.0; T['pros5']=e('pros4')+1.1; T['lady']=e('pros5')+2.0; T['hang']=e('lady')+.75; T['fall']=T['hang']+.7
T['dial']=T['fall']+6.0; keys=[T['dial']+.55,T['dial']+1.35,T['dial']+2.1]; T['op']=T['dial']+3.7
T['f1']=e('op')+1.5; T['f2']=e('f1')+1.3; T['f3']=e('f2')+1.3; T['end1']=e('f3')+2.0; T['end2']=e('end1')+1.3; end=e('end2')+5.2
rings=[.35,2.75,4.55-.15]; N=int(end*SR); rng=np.random.default_rng(5)
env={}; V={}
for i in D:
    a,_=sf.read(f'voice/{i}.wav'); a=resample_poly(a,2,1); V[i]=a; h=SR//30; r=np.array([np.sqrt((a[k*h:(k+1)*h]**2).mean()) for k in range(len(a)//h)]); r=np.clip(r/np.percentile(r,92),0,1); env[i]=[round(float(x),2) for x in np.convolve(r,[.25,.5,.25],'same')]
json.dump(dict(t=T,d=D,env=env,keys=keys,rings=rings,end=end),open('tl.json','w'))
mus=np.zeros((N+SR*4,2)); sfx=mus.copy(); vo=mus.copy()
def put(b,t,a,g=1,pan=0):
    i=int(t*SR); 
    if i<0:a=a[-i:];i=0
    n=min(len(a),len(b)-i); b[i:i+n,0]+=a[:n]*g*np.sqrt((1-pan)/2)*1.414; b[i:i+n,1]+=a[:n]*g*np.sqrt((1+pan)/2)*1.414
bp=lambda a,lo,hi,o=4:sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),a)
lp=lambda a,f,o=2:sosfilt(butter(o,f,fs=SR,output='sos'),a)
hp=lambda a,f,o=2:sosfilt(butter(o,f,'high',fs=SR,output='sos'),a)
tt=lambda d:np.arange(int(d*SR))/SR
noise=lambda d:rng.normal(size=int(d*SR))
C={}
def pluck(f,d=1.2,br=.5,damp=.996):
    k=(round(f,2),d,br,damp)
    if k in C:return C[k]
    n=int(d*SR);p=int(SR/f);b=rng.uniform(-1,1,p); b=lp(np.tile(b,3),800+br*7000)[-p:]; o=np.zeros(n); 
    for s in range(0,n,p):
        m=min(p,n-s);o[s:s+m]=b[:m]; b=damp*(.5*b+.5*np.roll(b,1))
    o*=np.exp(-tt(d)*1.6)[:n]; o[-400:]*=np.linspace(1,0,400); C[k]=o/np.abs(o).max(); return C[k]
mid=lambda m:440*2**((m-69)/12)
def thud(g=1,f=55): a=tt(.7); return g*(np.sin(2*np.pi*(f*a+18*(1-np.exp(-a*22))/22*4))*np.exp(-a*7)+.5*lp(noise(.7),400)*np.exp(-a*13))
def wood(f=900): a=tt(.09); return np.sin(2*np.pi*f*a)*np.exp(-a*70)+.3*np.sin(2*np.pi*f*2.7*a)*np.exp(-a*120)
def whoosh(d=.5,lo=300,hi=2500): n=noise(d); w=np.hanning(len(n))**1.5; return bp(n,lo,hi,2)*w
def ring(d=1.1): a=tt(d+.5); h=np.where(a<d,1,np.exp(-(a-d)*9)); m=.55+.45*np.sign(np.sin(2*np.pi*22*a)); m=lp(np.where(a<d,m,.6),200); return h*m*sum(g*np.sin(2*np.pi*f*a) for f,g in((1244,.5),(1571,.45),(2489,.18),(3140,.12)))
# --- voices
room_ir=noise(.35)*np.exp(-tt(.35)*16); room_ir[0]=0; room_ir/=np.sqrt((room_ir**2).sum())
hall=noise(1.6)*np.exp(-tt(1.6)*4); hall=lp(hall,4500); hall/=np.sqrt((hall**2).sum())
for i in D:
    a=V[i]
    if i in('clerk','police','pros1','pros2','pros4','pros5'): lo=190 if i[:4]=='pros' else 300; b=np.tanh(bp(a,lo,3900,2)*1.7)*.55; b=b+.006*bp(noise(len(b)/SR),400,3000)[:len(b)]; put(vo,T[i],b,1.35 if i[:4]=='pros' else 1.1,.12)
    elif i=='pros3': put(vo,T[i],a,1.05,.05); put(vo,T[i],fftconvolve(a,room_ir)*.3,.8,-.2)
    elif i=='op': b=bp(a,220,5200,2); put(vo,T[i],b,.95,.15)
    else: put(vo,T[i],hp(a,90),.9,-.05); put(vo,T[i],fftconvolve(a,hall)*.1,1,.1)
# --- sound effects
for r in rings: put(sfx,r,ring(min(1.1,T['pick']-r)),.20,.1)
s1='第一幕：電話響了。她會接。'
for k in range(1,15):
    t=.5+k/9; put(sfx,t,wood(1500+rng.uniform(-150,150)),.30); put(sfx,t,hp(noise(.025),2500)*np.exp(-tt(.025)*140),.22)
put(sfx,T['pick']-.12,wood(420),.5); put(sfx,T['pick']-.05,hp(noise(.05),1500)*np.exp(-tt(.05)*80),.25)
for t in (T['police']-.75,T['pros1']-.8): put(sfx,t,whoosh(.5),.5,.3); put(sfx,t+.5,wood(600),.35,.3)
steps=[T['clerk']+3.6,T['pros1']+.2,T['pros2']+.1,T['pros3']+.2]
for k,t in enumerate(steps): put(sfx,t-.02,whoosh(.35,200,1500),.45,.5); put(sfx,t+.18,wood(330),.6,.5); put(sfx,t+.2,pluck(mid(45-k),1.2,.8),.4,.5)
s=T['pros2']-.55
put(sfx,s,whoosh(.45),.5)
for k in(.5,1.0,2.6,3.5): 
    a=tt(.16); put(sfx,s+k,np.sin(2*np.pi*(880+500*(a>.07))*a)*np.exp(-a*18),.16,-.3)
put(sfx,s+1.4,whoosh(.4,500,4000),.4,.3); put(sfx,s+2.93,thud(1,70),.8,.3)
put(sfx,T['pros3']-.4,whoosh(.4),.4)
p=T['page']-.35; put(sfx,p,whoosh(.7,900,6000),.35)
for a0,txt in((1.1,3),(2.1,5),(3.4,6)):
    for k in range(1,txt+1): put(sfx,p+a0+k/8,wood(1350+rng.uniform(-120,120)),.32); put(sfx,p+a0+k/8,hp(noise(.025),2500)*np.exp(-tt(.025)*140),.22)
for k in range(int((T['lady']-T['pros4']+.6)/1.0)): put(sfx,T['pros4']-.4+k,wood(2100 if k%2 else 1800),.10,-.4)   # a clock in the silence
put(sfx,T['hang'],wood(380),.9); put(sfx,T['hang']+.015,thud(.5,110),.6); put(sfx,T['hang']+.05,pluck(mid(69),1.4,.9),.10)
F=T['fall']
put(sfx,F+.3,wood(240),.4); put(sfx,F+.75,thud(.6,90),.55,-.1); put(sfx,F+1.25,thud(.9,60),.7,-.4); put(sfx,F+1.3,bp(noise(.5),2500,8000)*np.exp(-tt(.5)*9),.16,-.4)
put(sfx,F+1.45,pluck(mid(38),1.6,.9),.4,.4); put(sfx,F+1.95,thud(.8,75),.6,.4)
a=tt(1.0); cr=bp(noise(1.0),120,900)*(np.sin(2*np.pi*(6+16*a)*a)>.2)*a**1.4; put(sfx,F+1.95,cr,.55)     # creak as the wall starts to go
put(sfx,F+2.62,thud(1.4,38),1.0); put(sfx,F+2.62,fftconvolve(thud(1,45),hall)*.25,1); put(sfx,F+2.62,lp(noise(1.6),1800)*np.exp(-tt(1.6)*2.6),.22); put(sfx,F+2.85,thud(.5,60),.5)
put(sfx,F+4.5,wood(500),.7,.05); put(sfx,F+4.68,wood(430),.45,.05); put(sfx,F+4.8,wood(470),.25,.05)
for k,(lo,hi) in zip(keys,((697,1209),(770,1477),(770,1336))): a=tt(.22); put(sfx,k,(np.sin(2*np.pi*lo*a)+np.sin(2*np.pi*hi*a))*np.minimum(1,np.minimum(a*200,(.22-a)*200)),.16); put(sfx,k,wood(300),.35)
put(sfx,T['op']-1.05,ring(.55)*.0,.0)
for t in(T['f1']-.5,T['f2']-.45,T['f3']-.45): put(sfx,t,whoosh(.35,700,5000),.35); put(sfx,t+.3,wood(520),.4)
put(sfx,T['end1']-.6,whoosh(1.2,150,1400),.7); put(sfx,T['end1']+.45,thud(.6,55),.5); put(sfx,T['end2']-.1,thud(1,60),.6)
# --- music: sneaking pizzicato, then the same tune in major
def sneaky(t0,t1,bpm,lay=1,g=1):
    b=60/bpm; bass=[45,52,44,52,43,52,42,52,41,48,40,47,45,52,40,40]; tune=[None,69,72,71,None,68,71,69,None,67,70,69,None,66,69,68,None,65,69,68,None,64,68,67,None,60,64,63,None,59,56,52]
    i=0;t=t0
    while t<t1:
        put(mus,t,pluck(mid(bass[i%16]),.9,.25),.55*g,-.15)
        if lay>0:
            for h in(0,1):
                m=tune[(i*2+h)%32]
                if m and(lay>1 or i//8%2==0 or h): put(mus,t+h*b/2+.008*rng.normal(),pluck(mid(m),.7,.7),.30*g,.3)
        if lay>1: put(mus,t+b/2,wood(1000),.10*g,.4); put(mus,t,wood(760),.08*g,.4)
        if lay>2:
            for h in range(4): put(mus,t+h*b/4,wood(1700 if h%2 else 1500),.09*g,-.4)
        i+=1;t+=b
    return t
sneaky(T['pick']+.5,T['pros1']-.7,112,1); sneaky(T['pros1']-.5,T['pros2']-.6,112,2); sneaky(T['pros2']-.5,T['pros3']-.45,150,3,1.05); sneaky(T['pros3']-.4,T['page']-.5,112,2,.9)
def pad(t,ns,d,g=.05):
    a=tt(d); w=np.minimum(1,np.minimum(a/1.2,(d-a)/1.5)); x=sum(np.sin(2*np.pi*mid(n)*a*(1+c)+k)*(1+.25*np.sin(2*np.pi*4.5*a+k)*.4) +.3*np.sin(4*np.pi*mid(n)*a*(1+c)) for k,n in enumerate(ns) for c in(-.0015,.0015)); put(mus,t,lp(x*w,2600),g,-.2); put(mus,t+.012,lp(x*w,2200),g,.25)
t0=T['op']-.9; b=60/92; prog=[(41,[65,69,72]),(48,[64,67,72]),(50,[65,69,74]),(46,[65,70,74]),(41,[65,69,72]),(43,[65,70,74]),(48,[64,67,72]),(41,[65,69,72])]
mel=[77,76,72,74,None,72,69,72, 74,72,70,69,None,67,69,70, 72,None,77,76,74,72,74,76, 77,None,76,74,72,None,70,69]
i=0;t=t0
while t<T['end2']+.2:
    r,ch=prog[(i//4)%8]
    if i%4==0: pad(t,ch,4*b+1.4)
    put(mus,t,pluck(mid(r if i%2==0 else r+7),1.2,.3),.5,-.15)
    for h in(0,1): put(mus,t+h*b/2,pluck(mid(ch[(i*2+h)%3]),1.0,.55),.17,-.35)
    m=mel[i%32]
    if m: put(mus,t,pluck(mid(m),1.6,.8),.34,.25); put(mus,t+.01,pluck(mid(m+12),1.2,.9),.08,.3)
    i+=1;t+=b
E2=T['end2']+.35
for k,n in enumerate([41,53,60,65,69,72,77,81]): put(mus,E2+k*.07,pluck(mid(n),3.6,.7,.9985),.42,-.4+.1*k)
pad(E2,[53,60,65,69],4.6,.07)
for k,n in enumerate([84,81,84,89]): put(mus,E2+1.6+k*.22,pluck(mid(n),1.8,.95,.998),.16,.3)
wet=np.stack([fftconvolve(mus[:,c],hall)[:len(mus)] for c in(0,1)],1); mus=mus*.85+wet*.12
v=np.abs(vo).max(1); v=sosfilt(butter(1,3,fs=SR,output='sos'),v); duck=1/(1+26*np.clip(v,0,.4))
sfx+=np.stack([lp(rng.normal(size=len(sfx)),500)*.006 for _ in(0,1)],1)   # quiet air in the theatre
mix=(mus*duck[:,None]*.75+sfx*.9+vo*1.0)[:N]; k=int(.9*SR); mix[-k:]*=np.linspace(1,0,k)[:,None]**1.5; mix=np.tanh(mix*.9)
print('peak',np.abs(mix).max(),'len',N/SR); sf.write('mix.wav',mix.astype('float32'),SR); print({k:round(x,1) for k,x in T.items()})
