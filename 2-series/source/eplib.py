import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=48000; rng=np.random.default_rng(5)
bp=lambda a,lo,hi,o=4:sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),a)
lp=lambda a,f,o=2:sosfilt(butter(o,f,fs=SR,output='sos'),a)
hp=lambda a,f,o=2:sosfilt(butter(o,f,'high',fs=SR,output='sos'),a)
tt=lambda d:np.arange(int(d*SR))/SR
noise=lambda d:rng.normal(size=int(d*SR))
mid=lambda m:440*2**((m-69)/12)
def put(b,t,a,g=1,pan=0):
    i=int(t*SR)
    if i<0:a=a[-i:];i=0
    n=min(len(a),len(b)-i)
    if n>0: b[i:i+n,0]+=a[:n]*g*np.sqrt((1-pan)/2)*1.414; b[i:i+n,1]+=a[:n]*g*np.sqrt((1+pan)/2)*1.414
C={}
def pluck(f,d=1.2,br=.5,damp=.996):
    k=(round(f,2),d,br,damp)
    if k in C:return C[k]
    n=int(d*SR);p=int(SR/f);b=rng.uniform(-1,1,p); b=lp(np.tile(b,3),800+br*7000)[-p:]; o=np.zeros(n)
    for s in range(0,n,p):
        m=min(p,n-s);o[s:s+m]=b[:m]; b=damp*(.5*b+.5*np.roll(b,1))
    o*=np.exp(-tt(d)*1.6)[:n]; o[-400:]*=np.linspace(1,0,400); C[k]=o/np.abs(o).max(); return C[k]
def thud(g=1,f=55): a=tt(.7); return g*(np.sin(2*np.pi*(f*a+18*(1-np.exp(-a*22))/22*4))*np.exp(-a*7)+.5*lp(noise(.7),400)*np.exp(-a*13))
def wood(f=900): a=tt(.09); return np.sin(2*np.pi*f*a)*np.exp(-a*70)+.3*np.sin(2*np.pi*f*2.7*a)*np.exp(-a*120)
def whoosh(d=.5,lo=300,hi=2500): n=noise(d); w=np.hanning(len(n))**1.5; return bp(n,lo,hi,2)*w
def ring(d=1.1): a=tt(d+.5); h=np.where(a<d,1,np.exp(-(a-d)*9)); m=.55+.45*np.sign(np.sin(2*np.pi*22*a)); m=lp(np.where(a<d,m,.6),200); return h*m*sum(g*np.sin(2*np.pi*f*a) for f,g in((1244,.5),(1571,.45),(2489,.18),(3140,.12)))
room_ir=noise(.35)*np.exp(-tt(.35)*16); room_ir[0]=0; room_ir/=np.sqrt((room_ir**2).sum())
hall=noise(1.6)*np.exp(-tt(1.6)*4); hall=lp(hall,4500); hall/=np.sqrt((hall**2).sum())
def ding(): a=tt(.16); return np.sin(2*np.pi*(880+500*(a>.07))*a)*np.exp(-a*18)
def pad(b,t,ns,d,g=.05):
    a=tt(d); w=np.minimum(1,np.minimum(a/min(1.2,d/3),(d-a)/min(1.5,d/3))); x=sum(np.sin(2*np.pi*mid(n)*a*(1+c)+k)+.3*np.sin(4*np.pi*mid(n)*a*(1+c)) for k,n in enumerate(ns) for c in(-.0015,.0015)); put(b,t,lp(x*w,2600),g,-.2); put(b,t+.012,lp(x*w,2200),g,.25)
