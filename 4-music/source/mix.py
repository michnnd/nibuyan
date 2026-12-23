"""Pick best phrase takes, mix, master. Usage: mix.py"""
import os,sys,json,glob,subprocess,numpy as np,soundfile as sf,scipy.signal as ss,librosa,pyloudnorm
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,R+'/scripts'); from songdata import build,T
B,NN,L,S=build(); SR=48000; pick=json.load(open(R+'/work/pick.json')); n=int((T(len(B)*4)+2.8)*SR)
db=lambda x:10**(x/20)
def sos(k,f,o=2): return ss.butter(o,np.array(f)/(SR/2),k,output='sos')
def F(y,k,f,o=2): return ss.sosfilt(sos(k,f,o),y,axis=0)
def shelf(y,f,g): return y+(db(g)-1)*F(y,'high',f,1)
def bell(y,lo,hi,g): return y+(db(g)-1)*F(y,'band',[lo,hi],1)
def comp(y,th,ra,at=.006,re=.12,mk=0):
    m=abs(y).max(axis=1) if y.ndim>1 else abs(y); k=48; e=m[:len(m)//k*k].reshape(-1,k).max(1); g=np.zeros(len(e)); s=0; a,r=np.exp(-k/SR/at),np.exp(-k/SR/re)
    for i,x in enumerate(e): s=a*s+(1-a)*x if x>s else r*s+(1-r)*x; g[i]=s
    G=np.minimum(0,(th-20*np.log10(g+1e-9))*(1-1/ra)); G=np.interp(np.arange(len(y)),np.arange(len(G))*k,G); return y*(db(G+mk)[:,None] if y.ndim>1 else db(G+mk))
def lay(files,norm=True):
    o=np.zeros(n)
    for f in files:
        y,s=sf.read(f); t0=json.load(open(f[:-4]+'.json'))['t0']; y=librosa.resample(y,orig_sr=s,target_sr=SR); k=int(.02*SR); y[:k]*=np.linspace(0,1,k); y[-k:]*=np.linspace(1,0,k)
        if norm: 
            r=np.sqrt(np.mean(y[abs(y)>.02]**2)); y*=.12/r
        i=int(t0*SR); a=max(0,-i); y=y[a:]; i=max(i,0); y=y[:n-i]; o[i:i+len(y)]+=y
    for q in NN:                                   # tiny gap before 五 so that 六五 (liu-wu) is heard as two digits
        if q['ch']=='五': a=int((T(q['b'])-.10)*SR); w=int(.035*SR); m_=int(.05*SR); o[a:a+2*w+m_]*=np.concatenate([np.linspace(1,.02,w),np.full(m_,.02),np.linspace(.02,1,w)])
    return o
lead=lay([f'{R}/takes/{t}_{g:02d}.wav' for g,t in pick]); harm=lay(sorted(glob.glob(R+'/takes/harm_*.wav'))); male=lay(sorted(glob.glob(R+'/takes/male_*.wav')))
def vox(y,g):
    y=F(y,'high',110,2); y=bell(y,220,420,-2); y=comp(y,-24,3.2,mk=5); y=bell(y,2500,5000,2.5); air=F(np.tanh(F(y,'band',[4000,9000])*8)/8,'high',9000,2); return shelf(y,8000,2)*db(g)+air*db(g-6)
lead=vox(lead,0); harm=vox(harm,-9); male=vox(male,-9)
rng=np.random.default_rng(1)
def ir(t60,pre,hc): 
    m=int(t60*1.3*SR); h=rng.normal(size=(m,2))*np.exp(-6.9*np.arange(m)/SR/t60)[:,None]; h=F(F(h,'low',hc,1),'high',250,1); h/=np.sqrt((h**2).sum(0)); return np.vstack([np.zeros((int(pre*SR),2)),h])
hall,room=ir(1.5,.028,5500),ir(.55,.008,7000)
rv=lambda y,h: ss.fftconvolve(y,h,axes=0)[:n]
st=lambda y,p: np.stack([y*np.cos((p+1)*np.pi/4),y*np.sin((p+1)*np.pi/4)],1)*2**.5
V=st(lead,0); dl=int(60/108*.6*SR); H=st(harm,-.45)+np.roll(st(harm,.5),int(.014*SR),0)*.8; M=st(male,.35)+np.roll(st(male,-.4),int(.017*SR),0)*.7
VB=V+H+M; VB=VB+rv(VB,hall)*.16+rv(VB,room)*.10+F(np.roll(V,dl,0),'low',2500,1)*.05
# target loudness (dB rms while playing) and pan, hall send
PR=dict(bass=(-27.5,0,.02),drums=(-27.5,0,.12),pizz=(-27.5,-.3,.25),gtr=(-29.5,.38,.12),acc=(-30,.3,.2),str=(-31,0,.35),trem=(-31,-.1,.35),cla=(-26.5,-.35,.28),glk=(-34,.45,.35),pno=(-28,.1,.25))
band=np.zeros((n,2))
for k,(g,p,s) in PR.items():
    y,_=sf.read(f'{R}/work/stems/{k}.wav'); y=y[:n]; y=np.vstack([y,np.zeros((n-len(y),2))]); a=abs(y).max(1)>1e-3; y=y*db(g)/np.sqrt((y[a]**2).mean()); q=[np.cos((p+1)*np.pi/4)*2**.5,np.sin((p+1)*np.pi/4)*2**.5]; y=y*q
    if k=='bass': y=bell(F(y,'high',42,2),90,220,2.5); y=comp(y,-22,3)
    else: y=F(y,'high',90 if k!='drums' else 45,1)
    if k in('drums','pizz'): y=shelf(y,4500,4)
    band+=y+rv(y,hall)*s
# duck band mids slightly under the voice
e=np.sqrt(ss.oaconvolve(lead**2,np.ones(4800)/4800,mode='same').clip(0)); d=db(-2.2*np.clip(e/.08,0,1))[:,None]; mid=F(band,'band',[300,4500],1); band=band-mid+mid*d
VG=db(float(os.environ.get('VG','4'))); mix=band+VB*VG*.72
r=lambda y: 20*np.log10(np.sqrt((y[e>.03]**2).mean())); print('voice/band dB while singing %.1f'%(r(VB*VG*.72)-r(band)))
mix=shelf(bell(mix,250,500,-1.5),6000,2.5); mix=comp(mix,-14,1.6,.02,.2); mt=pyloudnorm.Meter(SR)
t=np.arange(n)/SR; mix*=np.clip((n/SR-t)/.6,0,1)[:,None]
g=0
def lim(y,c=db(-1.6)):
    u=ss.resample_poly(y,4,1,axis=0); p=abs(u).max(1)[:len(y)*4].reshape(-1,4).max(1); la=240; from_=__import__('scipy.ndimage',fromlist=['x']); q=np.minimum(1,c/np.maximum(from_.maximum_filter1d(p,2*la+1),1e-9)); q=from_.uniform_filter1d(from_.minimum_filter1d(q,la),la); return y*q[:,None]
for _ in range(5):
    y=lim(mix*db(g)); l=mt.integrated_loudness(y); g+=-14-l
    if abs(l+14)<.05: break
sf.write(R+'/final.wav',y,SR,subtype='PCM_24'); sf.write(R+'/work/vocal_only.wav',(lead*.5).astype('f4'),SR); sf.write(R+'/work/band_only.wav',(band*db(g)*.7).clip(-1,1).astype('f4'),SR)
subprocess.run(['ffmpeg','-v','error','-y','-i',R+'/final.wav','-b:a','320k','-ar','48000','-metadata','title=這齣戲，我不演',R+'/final.mp3']); print('lufs %.2f gain %.1f len %.2f'%(l,g,n/SR))
