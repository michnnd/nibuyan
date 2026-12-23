import os,sys,subprocess,html; R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,R+'/scripts')
from songdata import build,BPM
import re
B,NN,L,S=build(); W,Hh=210,297; X0,X1=14,197; out=[]; pages=[]
NM=['C','C#','D','E♭','E','F','F#','G','A♭','A','B♭','B']
def tr(c,s):
    if s==0: return c
    return re.sub(r'^([A-G][#b]?)|(?<=/)([A-G][#b]?)',lambda m:NM[(dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)[m[0][0]]+m[0].count('#')-m[0].count('b')+s)%12],c)
def tx(x,y,s,sz,a='middle',f='sans',w=400,c='#111'): out.append(f'<text x="{x:.2f}" y="{y:.2f}" font-size="{sz}" text-anchor="{a}" class="{f}" font-weight="{w}" fill="{c}">{html.escape(s)}</text>')
def ln(x1,y1,x2,y2,w=.25,c='#111'): out.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{c}" stroke-width="{w}"/>')
def dot(x,y): out.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r=".45" fill="#111"/>')
DEG={0:'1',2:'2',4:'3',5:'4',7:'5',8:'#5',9:'6',11:'7'}
def deg(w,ch): 
    o=(w-60)//12; p=(w-60)%12; return ('♭6' if p==8 and ch in '不會你' else DEG[p]),o
def bar(i,x,w,y):
    """draw bar i"""
    sec,sh,cs=B[i]; b0=i*4; px=lambda b:x+4.2+(b-b0)*(w-5.4)/4
    for k,c in enumerate(cs): tx(px(b0+k*4/len(cs))-1.3,y-6.6,tr(c,sh),3.3,'start','sans',700,'#8a1c1c')
    ev=[]
    for n in NN:
        a,z=max(n['b'],b0),min(n['b']+n['d'],b0+4)
        if z>a+1e-6: ev.append((a,z,n,a>n['b']))
    ev.sort(key=lambda e:e[0]); t=b0; full=[]
    for a,z,n,c in ev:
        if a>t: full.append((t,a,None,0))
        full.append((a,z,n,c)); t=z
    if t<b0+4: full.append((t,b0+4,None,0))
    ul=[]
    for a,z,n,c in full:
        d=z-a
        if n is None:
            t=a
            while t<z-1e-6:
                s=.5 if (t%1 or z-t<1) else 1; tx(px(t),y,'0',4.6); 
                if s==.5: ul.append(t)
                t+=s
            continue
        g,o=deg(n['w'],n['ch'] if n['ch']!='~' else ''); X=px(a)
        if len(g)>1: tx(X-1.35,y-1.7,'♯' if g[0]=='#' else '♭',3,'end'); g=g[-1]
        tx(X,y,g,4.6,w=500)
        if o>0: dot(X,y-4.3)
        if d==.5: ul.append(a)
        if o<0: dot(X,y+(1.9 if d==.5 else 1.2))
        if d==1.5: dot(X+2,y-1.4)
        if d>=2:
            for q in range(1,int(d)): ln(px(a+q)-1,y-1.6,px(a+q)+1,y-1.6,.35)
        if n['ch']!='~' and not c: tx(X,y+6.6,n['ch'],4.2,'middle','kai')
        if n['cont'] and not c:
            pb=a-(NN[NN.index(n)-1]['d']); xs=px(pb) if pb>=b0 else x-1.2 ; xs=max(xs,x-6); out.append(f'<path d="M{xs:.2f} {y-5.2:.2f} Q{(xs+X)/2:.2f} {y-7:.2f} {X:.2f} {y-5.2:.2f}" fill="none" stroke="#111" stroke-width=".3"/>')
    for t in ul:
        two=(t+.5 in ul and t%1==0); ln(px(t)-1.2,y+.9,px(t+.5 if two else t)+1.2,y+.9,.3) if two or not(t%1 and t-.5 in ul) else None
def header():
    tx(W/2,17,'這齣戲，我不演',9,'middle','kai',700); tx(W/2,23,'I Won’t Play This Part',4,'middle','sans',400,'#555')
    tx(X0,29.5,f'1=C　4/4　♩={BPM}　輕搖擺（八分音符稍帶 swing）',3.6,'start'); tx(X1,29.5,'詞・曲・編曲：原創作品（AI 輔助創作）',3.4,'end')
y=50; header(); page=1
ZH={s['bar']:s for s in S}
def flush():
    global out,page
    tx(W/2,290,f'{page}',3.2,c='#777'); tx(X0,290,'紅字為和弦（實際音高）',2.8,'start','sans',400,'#777')
    pages.append(f'<svg viewBox="0 0 {W} {Hh}">'+''.join(out)+'</svg>'); out=[]; page+=1
for s in S:
    i=s['bar']; e=i+s['bars']
    rows=[]; n=s['bars']
    while i<e: k=4 if (e-i)!=5 else 3; k=min(k,e-i); rows.append((i,k)); i+=k
    for r,(i,k) in enumerate(rows):
        if y>280: flush(); y=22
        w=(X1-X0)/4 if k<=4 else 0
        if r==0:
            out.append(f'<rect x="{X0}" y="{y-15.2:.2f}" width="{len(s["zh"])*3.6+3+len(s["name"])*1.75:.1f}" height="4.9" rx="1" fill="#111"/>'); tx(X0+1.5,y-11.6,s['zh'],3.4,'start','sans',700,'#fff'); tx(X0+2.2+len(s['zh'])*3.5,y-11.6,s['name'],2.9,'start','sans',400,'#ddd')
            if s['name']=='Final Chorus': tx(X0+48,y-11.5,'轉調 1=D',3.8,'start','sans',700,'#8a1c1c')
        tx(X0-1.2,y-4.6,str(i+1),2.3,'end','sans',400,'#888')
        for q in range(k):
            x=X0+q*w; bar(i+q,x,w,y); ln(x+w,y-4.6,x+w,y+1.4,.3)
        if i+k==len(B): ln(X0+k*w-1,y-4.6,X0+k*w-1,y+1.4,.3); ln(X0+k*w+.3,y-4.6,X0+k*w+.3,y+1.4,.9)
        y+=24.7 if r==len(rows)-1 else 20
flush()
F=R+'/../series-work/fonts'
open(R+'/work/score.html','w').write(f'''<meta charset=utf8><style>@font-face{{font-family:K;src:url("file://{F}/LXGWWenKaiTC-Bold.ttf")}}@font-face{{font-family:N;src:url("file://{F}/NotoSansTC.ttf");font-weight:100 900}}
@page{{size:A4;margin:0}}body{{margin:0}}svg{{width:210mm;height:297mm;display:block;page-break-after:always}}svg:last-child{{page-break-after:auto}}.kai{{font-family:K}}.sans{{font-family:N}}</style>'''+''.join(pages))
C='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
subprocess.run([C,'--headless=new','--disable-gpu','--user-data-dir='+R+'/work/chrome','--no-pdf-header-footer','--allow-file-access-from-files','--virtual-time-budget=4000','--print-to-pdf='+R+'/score.pdf','file://'+R.replace(' ','%20')+'/work/score.html'],stderr=subprocess.DEVNULL,timeout=60); print(len(pages),'pages',os.path.getsize(R+'/score.pdf'))
