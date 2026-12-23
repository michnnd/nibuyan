import sys,json,os,hashlib; from lib import *; from voices import V
from concurrent.futures import ProcessPoolExecutor
def vf(b):
    v,sp,st=V[b['who']]; sp*={'sad':.92,'worried':.97,'happy':1.03,'surprised':1.03}.get(b.get('mood'),1)
    return 'v/'+hashlib.md5(f"{b['who']}|{b['zh']}|{round(sp,3)}|{st}".encode()).hexdigest()[:12]+'.wav'
CARD={0:7.0}
def timeline(n):
    c=json.load(open(f'script/ch{n:02d}.json')); I=[]; t=0; VV={}; SC=[]
    def card():
        nonlocal t
        d=CARD.get(n,4.3); I.append(dict(k='chapter',t0=t,t1=t+d,sc=max(0,len(SC)-1))); t+=d
    if n: card()
    for si,s in enumerate(c['scenes']):
        SC.append(dict(set=s['set'],light=s.get('light','day'),music=s.get('music','none'),cast=s.get('cast',{}),t0=t)); first=True; prev=None; onphone=any(b.get('phone') for b in s['beats']) or any(b['k']=='split' for b in s['beats'])
        for b in s['beats']:
            k=b['k']; x={q:v for q,v in b.items() if q!='sc'}; x.update(t0=t,sc=si); d=None
            if b.get('zh') and b.get('who'):
                a,_=sf.read(vf(b)); a=resample_poly(a,2,1); dur=len(a)/SR; i=f'c{len(I)}'; same=prev and prev.get('who')==b['who']
                lead=.22 if same else .34
                if first: lead=1.15
                if k in('insert','chat'): lead=.75
                if prev and prev['k'] in('beat','fall'): lead=.2
                v0=t+lead; h=SR//30; r=np.array([np.sqrt((a[q*h:(q+1)*h]**2).mean()) for q in range(max(1,len(a)//h))]); r=np.clip(r/max(1e-6,np.percentile(r,92)),0,1)
                VV[i]=dict(t=v0,env=[round(float(z),2) for z in np.convolve(r,[.25,.5,.25],'same')],a=a,who=b['who'],off=b.get('off'),mask=b.get('mask'),phone=onphone,k=k,set=s['set'])
                x.update(id=i,v0=v0,v1=v0+dur); d=lead+dur+{'sad':.5,'worried':.3}.get(b.get('mood'),.24)
                if k=='insert': d=max(d+.5,2.2+.75*len(b.get('lines',[])))
                if k=='chat': d=max(d+.5,1.8+1.1*len(b['msgs']))
            elif k in('enter','exit','move'): d=1.5+(.9 if first else 0)
            elif k=='beat': d=float(b.get('d',1.5))+(.8 if first else 0)
            elif k=='insert': d=max(3.8,2.0+.95*len(b.get('lines',[])))+(1.6 if '掌聲' in ''.join(b.get('lines',[])) else 0)
            elif k=='chat': d=1.8+1.25*len(b['msgs'])
            elif k=='split': d=.7
            elif k=='unsplit': d=.5
            elif k=='cut': d=1.25
            elif k=='fall': d=3.6
            else: raise SystemExit(f'{n}: unknown beat {k}')
            t+=d; x['t1']=t; I.append(x); first=False; prev=x
    if not n: card()
    if n==10:
        if I[-1]['k']=='beat' and I[-2]['k']=='insert': I[-2]['t1']=I[-1]['t1']; I.pop()
        CR=json.load(open('credits.json')); H_=sum(z*1.75 for _,z,_ in CR); d=max(76,(H_+1150)/62); I.append(dict(k='credits',t0=t,t1=t+d,sc=len(SC)-1,lines=CR,speed=round((H_+1150)/(d-3),2))); t+=d
    return c,I,SC,VV,round(t*30)/30
THEME=[69,72,76,74,72,71,69,64, 65,69,72,71,69,67,64,None]
def cue(kind,D,key,seed):
    m=np.zeros((int((D+3)*SR),2)); r=np.random.default_rng(seed); P=lambda t,n,d,b,g,p,da=.997:put(m,t,pluck(mid(n+key),d,b,da),g,p)
    if kind in('sneaky','comic'):
        b=60/((112 if kind=='sneaky' else 132)+int(r.integers(-5,6))); BA=[[45,52,44,52,43,52,42,52,41,48,40,47,45,52,40,40],[45,45,52,45,41,41,48,41,38,38,45,38,40,47,44,40],[45,57,48,57,44,56,47,56,43,55,46,55,41,53,40,52]][int(r.integers(3))]
        TU=[[None,69,72,71,None,68,71,69,None,67,70,69,None,66,69,68,None,65,69,68,None,64,68,67,None,60,64,63,None,59,56,52],[69,None,69,71,72,None,71,69,65,None,65,67,69,None,67,65,62,None,65,69,74,None,72,71,71,None,68,None,64,None,68,71],[None,76,None,75,None,76,72,None,None,75,None,74,None,75,71,None,None,74,None,73,None,74,70,None,69,None,65,None,68,None,64,None]][int(r.integers(3))]; i=0;t=.2
        while t<D-.2:
            bar=i//16; P(t,BA[i%16],.9,.25,.5,-.15)
            if bar%4!=3:
                for h in(0,1):
                    q=TU[(i*2+h)%32]
                    if q and (bar%2==0 or h): P(t+h*b/2,q+(12 if bar%4==2 and kind=='comic' else 0),.7,.7,.27,.3)
            if kind=='comic' or bar%4 in(1,2): put(m,t+b/2,wood(1000),.09,.4); put(m,t,wood(760),.07,.4)
            i+=1;t+=b
    if kind in('warm','hope'):
        b=60/(88 if kind=='warm' else 100); prog=[(41,[65,69,72]),(48,[64,67,72]),(50,[65,69,74]),(46,[65,70,74]),(41,[65,69,72]),(43,[65,70,74]),(48,[64,67,72]),(41,[65,69,72])]; mel=[77,76,72,74,None,72,69,72,74,72,70,69,None,67,69,70,72,None,77,76,74,72,74,76,77,None,76,74,72,None,70,69]; o=int(r.integers(4))*8; i=0;t=.2
        while t<D-.2:
            root,ch=prog[(i//4)%8]; bar=i//32
            if i%4==0: pad(m,t,ch,min(4*b+1.4,D-t+2),.045 if kind=='warm' else .055)
            P(t,root if i%2==0 else root+7,1.2,.3,.45,-.15)
            for h in(0,1): P(t+h*b/2,ch[(i*2+h)%3]+(12 if kind=='hope' and h else 0),1.0,.55,.16,-.35)
            q=mel[(i+o)%32] if bar%3!=1 else (THEME[(i//2)%16]+8 if i%2==0 and THEME[(i//2)%16] else None)
            if q and bar%3!=2: P(t,q,1.6,.8,.30,.25)
            i+=1;t+=b
    if kind=='sad':
        b=60/58; prog=[(45,[57,60,64]),(41,[57,60,65]),(48,[55,60,64]),(43,[55,59,62]),(38,[57,62,65]),(45,[57,60,64]),(40,[56,59,64]),(45,[57,60,64])]; i=0;t=.3
        while t<D-.5:
            root,ch=prog[(i//4)%8]
            if i%4==0: pad(m,t,[root+12]+ch,min(4*b+1.8,D-t+2),.05); P(t,root,2.4,.3,.4,-.1,.9985)
            q=THEME[i%16]
            if q and i%32<24: P(t+.01*r.normal(),q,2.4,.7,.26,.2,.9985)
            if i%4==2: P(t+b/2,ch[int(r.integers(3))]+12,1.8,.6,.12,-.3,.998)
            i+=1;t+=b
    if kind=='tense':
        b=60/104; i=0;t=.1; O=[45,45,46,45,45,45,44,45]
        while t<D-.2:
            if i%16==0: pad(m,t,[33,45,46+(i//16)%2*5],min(16*b+1.5,D-t+2),.06)
            P(t,O[i%8]-12,.5,.2,.42,-.1); P(t+b/2,O[i%8],.35,.3,.17,.15); put(m,t,wood(1800),.05,.5); put(m,t+b/2,wood(1500),.03,-.5)
            if i%8==0 and i%32>7: P(t,[69,68,65,64][(i//8)%4],2.2,.6,.22,.35,.998)
            if i%32==31: put(m,t,thud(.8,42),.5)
            i+=1;t+=b
    m=m[:int((D+2)*SR)]; f=int(min(1.8,D/3)*SR); e=int(D*SR); m[e-f:e]*=np.linspace(1,0,f)[:,None]; m[e:]=0; g=int(.3*SR); m[:g]*=np.linspace(0,1,g)[:,None]; return m
def build(n):
    c,I,SC,VV,end=timeline(n); key=[0,2,-1,3,-2,5,1,-3,-1,2,0][n]
    json.dump(dict(ch=dict(n=n,title=c['title'],title_en=c['title_en']),scenes=[{**s} for s in SC],items=I,end=end,bare=next((x['t0']+.75 for x in I if x['k']=='cut'),0) if n==9 else 0,v={i:dict(t=v['t'],env=v['env']) for i,v in VV.items()}),open(f'tl/{n}.json','w'),ensure_ascii=False)
    N=int(end*SR); mus=np.zeros((N+SR*6,2)); sfx=mus.copy(); vo=mus.copy()
    for v in VV.values():
        a=v['a']; w=v['who']; t0=v['t']
        far=v['off'] and (w=='director' or w=='machine' or (v['phone'] and v['k']!='insert') )
        if w=='machine': k=int(.006*SR); q=a.copy(); q[k:]+=.45*a[:-k]; a=q*.8
        if far: b=np.tanh(bp(a,230,3900,2)*1.7)*.52; put(vo,t0,b,1.25,.12)
        elif v['off']: put(vo,t0,hp(a,70),1.0,0); put(vo,t0,fftconvolve(a,room_ir)*.06,1,.1)
        else:
            if v['mask']: a=np.tanh(bp(a,160,5200,2)*1.3)*.75
            put(vo,t0,hp(a,80),.95,0); put(vo,t0,fftconvolve(a,hall if v['set'] in('stage','auditorium','backstage') else room_ir)*(.13 if v['set'] in('stage','auditorium') else .05),1,-.1)
    for x in I:
        t=x['t0']; k=x['k']; d=x['t1']-t
        if k=='chapter':
            put(sfx,t+.1,whoosh(.5,300,2500),.5); put(sfx,t+.55,thud(.8,60),.7); put(sfx,x['t1']-.6,whoosh(.6,150,1500),.5)
            for j,q in enumerate([45,57,60,64,69,72,76] if n==0 else [45,57,60,64]): put(mus,t+.6+j*(.16 if n==0 else .02),pluck(mid(q+key),3.0,.7,.9985),.45)
            if n==0:
                for j in range(4): put(sfx,t+.9+j*.22,wood(420-j*30),.6)
                put(sfx,t+2,thud(1.2,45),.9)
        elif k in('enter','exit','move'):
            for j in range(4): put(sfx,t+.12+j*.27,wood(170+15*(j%2)),.32,(-.4 if x.get('from')=='left' or x.get('to')=='left' else .4)); 
            if x.get('from') in('above','below'): put(sfx,t,whoosh(.5),.4)
        elif k=='insert':
            put(sfx,t,whoosh(.4,500,4500),.4); ty=x.get('type')
            if ty=='phone' and '來電' in x.get('title','') and '未接' not in x.get('title',''):
                a=tt(.42); r_=np.sin(2*np.pi*(660+110*(np.sin(2*np.pi*18*a)>0))*a)*np.minimum(1,(.42-a)*20)
                for j in range(3): put(sfx,t+.4+j*.62,r_,.10,.2)
            if ty=='bell':
                a=tt(3.2); q=sum(g*np.sin(2*np.pi*f*a)*np.exp(-a*z) for f,g,z in((523,.6,1.1),(1047,.35,1.6),(1262,.3,2.0),(1580,.2,2.6),(2100,.12,3.4)))
                put(sfx,t+.45,q,.24); put(sfx,t+1.25,q*.95,.24); put(sfx,t+2.05,wood(330),.9); put(sfx,t+2.05,lp(q,700)*np.exp(-a*9),.25)
                if any('掌聲' in l for l in x.get('lines',[])):
                    z=np.zeros(int(2.6*SR)); r_=np.random.default_rng(5)
                    for _ in range(420):
                        j=int(r_.random()*2.35*SR); cl=bp(noise(.02),900,4200)*np.exp(-tt(.02)*260); z[j:j+len(cl)]+=cl*r_.random()
                    put(sfx,t+2.7,bp(z,500,3600)*np.minimum(1,np.minimum(tt(2.6)*4,(2.6-tt(2.6))*2)),.30)
            if ty in('umbrella',): put(sfx,t,lp(noise(d),2600)*np.minimum(1,np.minimum(tt(d)*2,(d-tt(d))*2)),.10)
            if ty=='bucket' and '乾的' not in x.get('lines',[]):
                for j in range(int(d/1.25)): q=tt(.2); put(sfx,t+.62+j*1.25,np.sin(2*np.pi*(900+900*q)*q)*np.exp(-q*26),.35)
            if ty in('paper','script','passbook'):
                for j in range(len(x.get('lines',[]))): put(sfx,t+.5+j*.6,bp(noise(.09),1500,6000)*np.hanning(int(.09*SR)),.12)
        elif k=='chat':
            put(sfx,t,whoosh(.4,500,4000),.4)
            for j in range(len(x['msgs'])): put(sfx,t+.4+j*min(1.15,(d-.8)/(len(x['msgs'])+.4)),ding(),.15,.2)
        elif k=='cut': put(sfx,t,whoosh(.35,300,3000),.6); put(sfx,t+.33,wood(1100),1.1); put(sfx,t+.34,thud(.6,95),.6)
        elif k=='fall':
            put(sfx,t+.1,wood(240),.5); put(sfx,t+.55,thud(.7,80),.6,-.2); put(sfx,t+.95,thud(.8,70),.6,-.4); a=tt(1.0); put(sfx,t+.75,bp(noise(1.0),120,900)*(np.sin(2*np.pi*(6+16*a)*a)>.2)*a**1.4,.55); put(sfx,t+1.62,thud(1.4,38),1); put(sfx,t+1.62,fftconvolve(thud(1,45),hall)*.25,1); put(sfx,t+1.62,lp(noise(1.6),1800)*np.exp(-tt(1.6)*2.6),.22)
        elif k in('split','unsplit'): put(sfx,t,whoosh(.4,600,5000),.45)
    for i,s in enumerate(SC):
        e=SC[i+1]['t0'] if i+1<len(SC) else (I[-1]['t0'] if I[-1]['k'] in('chapter','credits') else end)
        if s['t0']>0.1: put(sfx,s['t0'],whoosh(.7,150,1200),.4); put(sfx,s['t0']+.55,thud(.7,75),.45); put(sfx,s['t0']+.58,wood(260),.3)
        amb={'street':420,'tailor':300,'booths':180,'control':120}.get(s['set'],240); a=noise(e-s['t0']); put(sfx,s['t0'],lp(a,amb)*np.minimum(1,np.minimum(tt(e-s['t0'])[:len(a)],(e-s['t0']-tt(e-s['t0'])[:len(a)]))),.035)
        if s['music']!='none' and e-s['t0']>3:
            q=cue(s['music'],e-s['t0']+.2,key,n*100+i); j=int(s['t0']*SR); L=min(len(q),len(mus)-j); mus[j:j+L]+=q[:L]
        # where people fall silent, the music may step back too
    if I[-1]['k']=='credits':
        x=I[-1]; q=cue('hope',x['t1']-x['t0'],key,77); j=int(x['t0']*SR); mus[j:j+len(q)]+=q[:len(mus)-j]
    wet=np.stack([fftconvolve(mus[:,ch],hall)[:len(mus)] for ch in(0,1)],1); mus=mus*.85+wet*.12
    v=np.abs(vo).max(1); v=sosfilt(butter(1,3,fs=SR,output='sos'),v); duck=1/(1+24*np.clip(v,0,.4))
    mix=(mus*duck[:,None]*.72+sfx*.85+vo)[:N]; k=int(.7*SR); mix[-k:]*=np.linspace(1,0,k)[:,None]**1.5; mix=np.tanh(mix*.9); sf.write(f'tl/mix{n}.wav',mix.astype('float32'),SR); return n,c['title'],round(end,1),len(VV)
if __name__=='__main__':
    os.makedirs('tl',exist_ok=True); ns=[int(a) for a in sys.argv[1:]]
    with ProcessPoolExecutor(1,max_tasks_per_child=1) as ex:
        T=0
        for r in ex.map(build,ns): print(*r,flush=True); T+=r[2]
        print('total',round(T,1))
