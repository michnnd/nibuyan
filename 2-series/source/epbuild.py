import sys,json,os; from eplib import *
S=json.load(open('series.json')); FX=json.load(open('epfix.json'))
CH={1:"Welcome! All ninety-nine of us are winning. We're only waiting for you.",2:"Ding-dong! Your parcel's address is incomplete. Fix it today or it goes back.",4:"Hi Yi-chun! Like and follow for cash. Fifty a task, paid on the spot.",5:"Two seats together, up front, face value. I have to work that night.",6:"Good eye, Ms Pei-shan. Listed only yesterday, and everyone wants it.",7:"A-lan, it's been three months. Saying good morning to you is my favourite part of the day.",8:"Mum, it's me. My phone got soaked. This is my new number, delete the old one.",9:"Hi A-Zhe. To save tax, our company rents accounts. 30,000 a month for each.",10:"Hello, Uncle Shui. I'm a lawyer at the Recovery Centre. You'll get it all back."}
PHONE={(8,'staff',0),(10,'staff',1)}
def build(n):
    E=S[n-1]; I=[]; stp=0; pend=None; last=[b['mask'] for b in E['beats'] if b.get('mask')]; cm={}
    t=3.45; I.append(dict(k='title',t0=0,t1=t)); D=json.load(open(f'ep/v{n}/dur.json')); V={}; sc=0; cur=None; fallen=False
    def voice(i,b,t0):
        a,_=sf.read(f'ep/v{n}/{i}.wav'); a=resample_poly(a,2,1); h=SR//30; r=np.array([np.sqrt((a[k*h:(k+1)*h]**2).mean()) for k in range(len(a)//h)]); r=np.clip(r/np.percentile(r,92),0,1)
        V[i]=dict(t=t0,env=[round(float(x),2) for x in np.convolve(r,[.25,.5,.25],'same')],a=a); b.update(id=i,v0=t0,v1=t0+D[i]); return t0+D[i]
    nxt=lambda j:next((x['mask'] for x in E['beats'][j:] if x.get('mask')),last[-1])
    prev=None
    for j,b in enumerate(E['beats']):
        k=b['k']; i=f'b{j}'
        if k=='step': stp+=1; pend=dict(n=stp,zh=b['zh'],en=b['en']); continue
        x=dict(k=k,t0=t,zh=b.get('zh'),en=b.get('en'),mood=b.get('mood','neutral'),who=b.get('who'))
        if pend: x['step']=pend; pend=None
        if k=='chat': x.update(title=b['title'],msgs=b['msgs'],zh=b['voice'],en=CH[n],mask=nxt(j),vmood='happy' if n in(4,5,6,7) else 'surprised'); e=voice(i,x,t+.45); x['t1']=max(e+.45,t+4.6); 
        elif k=='backstage': x.update(phone=b['zh'].startswith('老闆'),mood='sad' if n>5 else 'worried'); e=voice(i,x,t+.4); x['t1']=e+.5
        elif k=='cut': x['t1']=t+.42
        elif k=='fall': x['t1']=t+(3.0 if n!=10 else 2.7); fallen=True
        else:
            if b['who']=='mask': x['mask']=b['mask']; cur=b['mask']
            if b['who']=='staff':
                x['phone']=((n,'staff',sc) in PHONE) ; sc+=1
                if not fallen and n==9: x['k']='backstage'; x['phone']=False
            if n==8 and b['who']=='victim' and b['zh'].startswith('喂'): x['vphone']=True
            lead=.32 if prev and prev['k'] in('say','cut') else .5
            if prev and prev['k']=='cut': lead=.12
            e=voice(i,x,t+lead); x['t1']=e+(.18 if b['mood'] not in('sad',) else .4)
        t=x['t1']; I.append(x); prev=x
    x=dict(k='rule',t0=t,zh=E['rule']); e=voice('rule',x,t+.55); t=x['t1']=e+1.35; I.append(x)
    x=dict(k='hook',t0=t,zh=E['hook']); e=voice('hook',x,t+1.0); t=x['t1']=max(e+1.5,t+(5.2 if n<10 else 7.5)); I.append(x)
    if t<62: 
        I[-1]['t1']+=62-t; t=62
    end=t
    json.dump(dict(items=I,end=end,ep={k:E[k] for k in('n','title','title_en','rule','rule_en','hook','hook_en')},v={i:dict(t=v['t'],env=v['env']) for i,v in V.items()}),open(f'ep/tl{n}.json','w'),ensure_ascii=False)
    N=int(end*SR); mus=np.zeros((N+SR*4,2)); sfx=mus.copy(); vo=mus.copy()
    # voices
    for x in I:
        if 'id' not in x: continue
        a=V[x['id']]['a']; t0=x['v0']; w=x.get('who')
        if x['k']=='chat' or w=='mask': b=np.tanh(bp(a,190,4200,2)*1.6)*.55; put(vo,t0,b+.004*bp(noise(len(b)/SR+.01),400,3000)[:len(b)],1.35,.14)
        elif x['k']=='backstage': put(vo,t0,a,1.0,0); put(vo,t0,fftconvolve(a,room_ir)*.3,.8,-.2)
        else: p={'victim':-.18,'granny':.18}.get(w,0); put(vo,t0,hp(a,80),.95,p); put(vo,t0,fftconvolve(a,hall)*.09,1,-p)
    # effects
    put(sfx,.1,whoosh(.5,300,2500),.5); put(sfx,.55,thud(.7,70),.6); put(sfx,.93,thud(1,60),.55); put(sfx,.93,wood(300),.5); put(sfx,2.9,whoosh(.6,150,1500),.6)
    seen=None; ct=next(x['t0'] for x in I if x['k']=='cut'); ft=next(x['t0'] for x in I if x['k']=='fall'); rt=next(x['t0'] for x in I if x['k']=='rule')
    for x in I:
        if x.get('step'): s=x['t0']+.1; put(sfx,s,whoosh(.35,200,1500),.45,-.5); put(sfx,s+.3,wood(330),.6,-.5); put(sfx,s+.32,pluck(mid(45),1.2,.8),.35,-.5)
        if x['k']=='chat':
            put(sfx,x['t0'],whoosh(.4,500,4000),.45); d=x['t1']-x['t0']
            for i in range(len(x['msgs'])): put(sfx,x['t0']+.4+i*min(1.15,d/(len(x['msgs'])+.6)),ding(),.17,.2)
        if x['k']=='backstage': put(sfx,x['t0'],wood(260),.6); put(sfx,x['t0']+.05,lp(noise(x['t1']-x['t0']),220)*.05,1)
        if x.get('mask') and x['k']=='say' and x['mask']!=seen: put(sfx,x['t0']-.35,whoosh(.45),.5,.3); put(sfx,x['t0']+.1,wood(600),.4,.3); seen=x['mask']
    put(sfx,ct,whoosh(.35,300,3000),.6,.3); put(sfx,ct+.33,wood(1100),1.1); put(sfx,ct+.335,hp(noise(.06),1800)*np.exp(-tt(.06)*70),.6); put(sfx,ct+.34,thud(.6,95),.6)
    F=ft; put(sfx,F+.1,wood(240),.5); put(sfx,F+.55,thud(.7,80),.6,-.2); put(sfx,F+.95,thud(.8,70),.6,-.4); a=tt(1.0); cr=bp(noise(1.0),120,900)*(np.sin(2*np.pi*(6+16*a)*a)>.2)*a**1.4; put(sfx,F+.75,cr,.55)
    md=n%4
    if md in(1,2): put(sfx,F+1.62,thud(1.4,38),1); put(sfx,F+1.62,fftconvolve(thud(1,45),hall)*.25,1); put(sfx,F+1.62,lp(noise(1.6),1800)*np.exp(-tt(1.6)*2.6),.22)
    else: put(sfx,F+1.0,whoosh(1.2,120,1300),1.0); put(sfx,F+1.7,wood(420),.6); put(sfx,F+1.82,wood(520),.4)
    put(sfx,rt+.05,whoosh(.35,700,5000),.35); put(sfx,rt+.4,wood(520),.5)
    hk=I[-1]['t0']; put(sfx,hk,whoosh(.9,150,1400),.7); put(sfx,hk+.7,thud(.6,55),.5)
    # music: each episode has its own key, speed and tune; after the fall it turns warm
    key=[0,2,-1,3,5,-2,1,-3,-1,0][n-1]; bpm=[116,126,108,122,132,112,96,92,104,88][n-1]; lay=[2,2,1,2,3,1,1,1,2,1][n-1]
    BA=[[45,52,44,52,43,52,42,52,41,48,40,47,45,52,40,40],[45,45,52,45,41,41,48,41,38,38,45,38,40,47,44,40],[45,57,48,57,44,56,47,56,43,55,46,55,41,53,40,52]][n%3]
    TU=[[None,69,72,71,None,68,71,69,None,67,70,69,None,66,69,68,None,65,69,68,None,64,68,67,None,60,64,63,None,59,56,52],[69,None,69,71,72,None,71,69,65,None,65,67,69,None,67,65,62,None,65,69,74,None,72,71,71,None,68,None,64,None,68,71],[None,76,None,75,None,76,72,None,None,75,None,74,None,75,71,None,None,74,None,73,None,74,70,None,69,None,65,None,68,None,64,None]][(n//3)%3]
    def sneaky(t0,t1,lay,g=1):
        b=60/bpm; i=0; t=t0
        while t<t1-.05:
            put(mus,t,pluck(mid(BA[i%16]+key),.9,.25),.55*g,-.15)
            for h in(0,1):
                m=TU[(i*2+h)%32]
                if m and(lay>1 or i//8%2==0 or h): put(mus,t+h*b/2+.008*rng.normal(),pluck(mid(m+key),.7,.7),.30*g,.3)
            if lay>1: put(mus,t+b/2,wood(1000),.10*g,.4); put(mus,t,wood(760),.08*g,.4)
            if lay>2:
                for h in range(4): put(mus,t+h*b/4,wood(1700 if h%2 else 1500),.08*g,-.4)
            i+=1;t+=b
    def warm(t0,t1,g=1):
        b=60/92; prog=[(41,[65,69,72]),(48,[64,67,72]),(50,[65,69,74]),(46,[65,70,74]),(41,[65,69,72]),(43,[65,70,74]),(48,[64,67,72]),(41,[65,69,72])]; mel=[77,76,72,74,None,72,69,72,74,72,70,69,None,67,69,70,72,None,77,76,74,72,74,76,77,None,76,74,72,None,70,69]; i=0;t=t0
        while t<t1:
            r,ch=prog[(i//4)%8]
            if i%4==0: pad(mus,t,[c+key for c in ch],min(4*b+1.4,t1-t+2),.05*g)
            put(mus,t,pluck(mid((r if i%2==0 else r+7)+key),1.2,.3),.5*g,-.15)
            for h in(0,1): put(mus,t+h*b/2,pluck(mid(ch[(i*2+h)%3]+key),1.0,.55),.17*g,-.35)
            m=mel[(i+n)%32]
            if m: put(mus,t,pluck(mid(m+key),1.6,.8),.34*g,.25)
            i+=1;t+=b
        return r
    for k,m in enumerate([45,57,60,64]): put(mus,.93+k*.02,pluck(mid(m+key),2.2,.7,.998),.4)
    pre=[x for x in I if x['t1']<=ct+.01 and x['k']!='title']; s=None
    for x in pre:
        if x['k']=='backstage' and n>=8: pad(mus,x['t0'],[57+key,60+key,64+key],x['t1']-x['t0']+.6,.05); s=None if s is None else (sneaky(s,x['t0'],lay),None)[1]
        elif s is None: s=x['t0']
    if s is not None: sneaky(s,ct+.1,lay)
    # after CUT: silence, a few low plucks under Granny, then the fall, then warmth (or a quiet pad when he speaks his heart)
    b=60/76; t=ct+1.3; i=0
    while t<ft-.1: put(mus,t,pluck(mid([45,52,50,52][i%4]+key),1.2,.3),.32,-.1); t+=b; i+=1
    post=[x for x in I if x['t0']>=ft+.1 and x['t1']<=rt+.01]; s=ft+2.3
    for x in post:
        if x['k']=='backstage' or (x.get('who')=='staff' and x.get('mood')=='sad'):
            if s is not None and x['t0']-s>1: warm(s,x['t0']-.2,.8)
            pad(mus,x['t0']-.2,[53+key,57+key,60+key,64+key],x['t1']-x['t0']+1.2,.055); put(mus,x['t0']+.3,pluck(mid(77+key),2,.8,.998),.18); put(mus,x['t0']+1.3,pluck(mid(76+key),2,.8,.998),.18); put(mus,x['t0']+2.3,pluck(mid(72+key),2.4,.8,.998),.2); s=x['t1']
    warm(s,I[-1]['v1']+.3)
    e2=I[-1]['v1']+.5
    for k,m in enumerate([41,53,60,65,69,72,77]): put(mus,e2+k*.07,pluck(mid(m+key),3.0,.7,.9985),.4,-.4+.1*k)
    wet=np.stack([fftconvolve(mus[:,c],hall)[:len(mus)] for c in(0,1)],1); mus=mus*.85+wet*.12
    v=np.abs(vo).max(1); v=sosfilt(butter(1,3,fs=SR,output='sos'),v); duck=1/(1+26*np.clip(v,0,.4)); sfx+=np.stack([lp(rng.normal(size=len(sfx)),500)*.006 for _ in(0,1)],1)
    mix=(mus*duck[:,None]*.75+sfx*.9+vo)[:N]; k=int(.8*SR); mix[-k:]*=np.linspace(1,0,k)[:,None]**1.5; mix=np.tanh(mix*.9); sf.write(f'ep/mix{n}.wav',mix.astype('float32'),SR); print(n,E['title'],round(end,1),'s'); return end
if __name__=='__main__': print('total',round(sum(build(int(n)) for n in (sys.argv[1:] or range(1,11))),1))
