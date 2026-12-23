'use strict';
let TL,GR=[];const A={}; // TL.t: start times, TL.d: durations, TL.env[id]: loudness at 30 fps
const env=(id,t)=>{const e=TL.env[id],i=Math.floor((t-TL.t[id])*30);return e&&i>=0&&i<e.length?e[i]:0};
const cam=(x,y,z,r=0)=>{g.translate(W/2,H/2);g.rotate(r);g.scale(z,z);g.translate(-x,-y)};
const SUB=[['clerk',0,.5,'林女士您好，這裡是健保署。','Ms Lin, this is the National Health Insurance office.'],['clerk',.5,1.06,'您的健保卡遭人冒用，我幫您轉接警察局。','Your health card has been misused. I\'ll put you through to the police.'],
['police',0,.33,'我是偵查隊王隊長。','Captain Wang, investigation squad.'],['police',.33,1.06,'妳的帳戶涉及洗錢案，檢察官要跟妳說話。','Your account is part of a money-laundering case. The prosecutor will speak to you.'],
['pros1',0,.3,'偵查不公開。','This investigation is confidential.'],['pros1',.3,1.06,'這件事不能跟任何人講，包括妳的家人。','You must not tell anyone. Not even your family.'],
['pros2',0,1.04,'今天三點以前，把存款領出來，交給監管科的專員。','Before three today, withdraw your savings and hand them to our officer.'],
['pros3',0,1.06,'行員問，就說要裝潢。電話不要掛。','If the bank asks, say it\'s for renovation. Don\'t hang up.'],
['pros4',0,1.4,'林女士？','Ms Lin?'],['pros5',0,1.3,'妳還在聽嗎？','Are you still there?'],['lady',0,1.3,'這一段，我不演。','This part, I won\'t play.'],['op',0,1.15,'165反詐騙專線，您好。','165 anti-fraud line, hello.']];
function subs(t){for(const [id,a,b,zh,en] of SUB){const s=TL.t[id],d=TL.d[id];if(t>=s+a*d&&t<s+b*d){const gr=g.createLinearGradient(0,850,0,H);gr.addColorStop(0,'rgba(10,6,12,0)');gr.addColorStop(1,'rgba(10,6,12,.78)');g.fillStyle=gr;g.fillRect(0,850,W,230);
  T(zh,W/2,958,58,'#fff',{o:'rgba(18,10,20,.92)',ow:12});T(en,W/2,1024,32,'#ffe9b8',{f:EN,w:600,o:'rgba(18,10,20,.92)',ow:9});return}}}
function vign(k=.55){const gr=g.createRadialGradient(W/2,H/2,420,W/2,H/2,1180);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(8,4,12,${k})`);g.fillStyle=gr;g.fillRect(0,0,W,H)}
function spot(x,y,r,a){g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(x,y,10,x,y,r);gr.addColorStop(0,`rgba(255,226,170,${a})`);gr.addColorStop(1,'rgba(255,226,170,0)');g.fillStyle=gr;g.fillRect(-400,-300,W+800,H+600);g.restore()}
// falling helper: piece starts to go at time s
const drop=(t,s,px,py,dir,fn)=>{const u=t-s;if(u<=0)return fn();if(u>1.6)return;g.save();g.translate(px,py+900*u*u);g.rotate(dir*u*1.5);g.translate(-px,-py);fn();g.restore()};
function room(t,o={}){
  const q=Math.floor(t*12)/12,F=TL.t.fall,f=o.falls?t-F:-1,wob=(o.wob||0)*Math.sin(q*9)*.006;
  backdropBlack();planks();
  if(o.falls&&f>2.9)spot(1230,330,620,.5*seg(t,F+2.95,F+3.15));
  if(o.falls){g.save();if(t<F+2.5){g.beginPath();g.rect(-400,-400,W+800,1200);g.clip()}at(1230,345,()=>{S(()=>rr(-120,350,110,210,10),'#1d1b22');S(()=>rr(10,350,110,210,10),'#1d1b22');man({kind:'pros',maskUp:1-ease(seg(t,F+4.0,F+4.5)),shock:f>2.6?1:0,binder:f<4.25})},0,.95);g.restore()}
  // back wall falls away from us
  const wf=o.falls?bounce(seg(t,F+2.0,F+2.95)):0;
  if(wf<1&&!o.wallOff){g.save();g.translate(960,805);g.transform(1,0,wob*6,1,0,0);g.rotate(wob);g.scale(1+wf*.12,Math.max(.012,Math.cos(wf*Math.PI/2)));g.translate(-960,-805);wallFlat();g.restore()}
  const wall=fn=>{g.save();g.translate(960,805);g.transform(1,0,wob*6,1,0,0);g.rotate(wob*1.6);g.translate(-960,-805);fn();g.restore()};
  if(!o.wallOff)drop(t,o.falls?F+.35:1e9,860,200,-1,()=>wall(calendar));
  if(!o.wallOff)drop(t,o.falls?F+.95:1e9,550,350,.7,()=>wall(()=>windowFlat(o.moon||0,o.tag||0)));
  if(o.kind)drop(t,o.falls?F+1.45:1e9,1290,60,.55,()=>at(1290,404+(o.bob?5*Math.sin(q*1.7):0),()=>disc(o.kind,o.m||0,o.flip||0,{t:q}),.012*Math.sin(q*1.3)));
  if(o.gold){at(1290,lerp(-320,392,back(o.gold)),()=>{St(()=>{g.moveTo(-120,-900);g.lineTo(-120,-170);g.moveTo(120,-900);g.lineTo(120,-170)},'#e9dcc0',3);S(()=>el(0,0,226,226),C.gold);S(()=>el(0,0,206,206),'#fff6dd',0);T('165',0,-14,170,C.teal,{f:EN,w:900});T('反詐騙專線',0,98,52,C.ink)},.015*Math.sin(q*1.5))}
  if(o.warm)spot(880,430,900,o.warm);
  at(690,560,chair);
  if(o.g){const G=o.g;at(690,570+3*Math.sin(q*2.1),()=>granny(G),0,1)}
  at(690,560,chairArms);
  at(1010,735,()=>table({handset:o.handset||(o.g&&(o.g.phone??1)<.04),ring:o.ring,t:q}));
  if(o.cord!==0&&o.g&&(o.kind&&(!o.falls||t<F+1.4)||o.gold>.5)){const k=1-(o.g.phone??1);if(k<.5)cord(690+130,600,1160,590,q)}
  if(o.paper)at(1010,722,()=>S(()=>poly([[-96,0],[40,-14],[60,10],[-80,22]]),C.paper,.6));
  if(o.falls&&f>2.9){const a=1-seg(t,F+2.95,F+4.6);for(let i=0;i<40;i++){const u=t-F-2.92,s=60+rnd(i)*240;S(()=>el(340+rnd(i+7)*1240,800-u*s*.7+u*u*30,16+u*46*rnd(i+3),12+u*34*rnd(i+3)),`rgba(214,190,160,${.17*a})`,0)}}
  curtains(o.curt??1);
}
const shake=(t,s,p)=>{const u=t-s;return u>0&&u<.5?p*(1-u*2)*Math.sin(u*70):0};
function frame(t){
  const X=TL.t,D=TL.d,e=id=>X[id]+D[id],q=Math.floor(t*12)/12;g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#0d090e';g.fillRect(0,0,W,H);
  const blink=(q%3.4<.1||Math.abs(q%5.3-2)<.05)?1:0;
  g.save();
  if(t<X.pick-.05){ // black, typewriter, then the phone in a spotlight
    const n1='第一幕：電話響了。',n2='她會接。';const k=Math.floor((t-.5)*9);
    const lit=ease(seg(t,2.6,3.3));
    if(lit>0){g.save();cam(1040,lerp(655,640,seg(t,2.6,6)),lerp(3.0,3.25,seg(t,2.6,6)));g.globalAlpha=lit;backdropBlack();planks();wallFlat();spot(1010,690,420,.35);at(1010,735,()=>table({handset:1,ring:TL.rings.some(r=>q>=r&&q<r+1.1),t:q}));
      const r=ease(seg(t,X.pick-1,X.pick-.25));if(r>0)at(lerp(700,960,r),lerp(860,700,r),()=>{St(()=>{g.moveTo(-190,130);g.lineTo(-20,22)},'#6a3150',62);S(()=>el(24,-6,38,27,-.4),C.skin);for(let i=0;i<4;i++)S(()=>rr(34+i*3,-34+i*13,52,13,7),i%2?C.skin:'#edbd94',.25)});g.restore();g.save();g.globalAlpha=lit*.75;vign(1);g.restore()}
    const y=lerp(H/2,lerp(H/2,170,1),ease(seg(t,2.5,3.2)));
    T(n1.slice(0,Math.max(0,k)),W/2-36*9-20,y,72,'#f6ead2',{a:'left'});if(k>n1.length)T(n2.slice(0,k-n1.length-1),W/2+36*8,y,72,'#ffb59f',{a:'left'});
    if(t<2.7&&q%.5<.3){const m=Math.max(0,k);const x=m<=n1.length?W/2-344+m*72:W/2+288+Math.min(n2.length,m-n1.length-1)*72;S(()=>g.rect(x,y-36,5,72),'#f6ead2',0)}
    g.globalAlpha=seg(t,1.9,2.4);T('ACT ONE.  The phone rings.  She will answer.',W/2,y+82,34,'#d9c9a8',{f:EN,w:500});g.globalAlpha=1;
    if(t<.25){g.fillStyle=`rgba(13,9,14,${1-t*4})`;g.fillRect(0,0,W,H)}
  }
  else if(t<X.pros2-.55){ // the living room; the camera slowly gives the stage away
    const z=lerp(1.46,1,ease(seg(t,X.pick,e('pros1')))),cy=lerp(520,540,seg(t,X.pick,e('pros1')));
    const sw1=X.police-.75,sw2=X.pros1-.8,fl=u=>clamp((t-u)/.5)*Math.PI;
    let kind='clerk',flip=0;if(t>sw1){flip=fl(sw1);kind=flip>Math.PI/2?'police':'clerk'}if(t>sw2){flip=fl(sw2);kind=flip>Math.PI/2?'pros':'police'}
    const m=env('clerk',t)+env('police',t)+env('pros1',t),fear=seg(t,X.clerk+3,e('police'));
    cam(960+shake(t,sw2+.5,5),cy,z,.003*Math.sin(t*.7));
    room(t,{kind,flip,m,bob:1,wob:t>X.police?1.2:0,moon:t>X.pros1?14*Math.sin(q*2.6):0,tag:t>X.pros1+.6?q:0,g:{phone:1,blink,brow:fear,look:[t>X.pros1+3?Math.sin(q*1.1)*.9:.7,-.1],smile:lerp(.6,-.6,fear),tilt:.05+.02*Math.sin(q*1.4)}});
  }
  else if(t<X.pros3-.4){ // the chat, the letter, the clock
    const s=X.pros2-.55,p=k=>back(seg(t,s+k,s+k+.4));const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#8d2a26');gr.addColorStop(1,'#4b1518');g.fillStyle=gr;g.fillRect(0,0,W,H);
    for(let i=0;i<18;i++)at(W/2,H/2,()=>S(()=>poly([[0,0],[1500,-90],[1500,90]]),'rgba(255,190,120,.06)',0),i*TAU/18+t*.12);
    at(690,lerp(1500,500,p(0)),()=>{S(()=>rr(-250,-440,500,900,54),C.ink,2);S(()=>rr(-228,-416,456,852,36),'#a9c3d8',0);S(()=>{g.roundRect(-228,-416,456,96,[36,36,0,0])},'#2b3a4e',0);T('監管科　專員',0,-366,42,'#fff');
      const b=(k,y,w,h,fn)=>{const a=p(k);if(a>0)at(-200,y,()=>{S(()=>rr(0,0,w,h,20),'#fff',.4);fn(w,h)},0,a)};
      b(.5,-296,300,72,()=>T('林女士，請看公文',20,38,34,C.ink,{a:'left'}));
      b(1.0,-204,330,300,()=>{S(()=>g.rect(18,18,294,264),C.paper,.3);T('臺北地檢署監管科',165,52,30,C.ink);for(let i=0;i<6;i++)St(()=>{g.moveTo(40,92+i*28);g.lineTo(290-rnd(i)*90,92+i*28)},'#8d858c',5);St(()=>g.rect(222,190,72,72),C.red,6)});
      b(2.6,116,350,72,()=>T('請勿告訴任何人！',20,38,34,C.red,{a:'left'}));b(3.5,208,352,72,()=>T('三點前完成，快！',20,38,34,C.red,{a:'left'}));},-.05);
    at(1290,lerp(-700,480,p(1.4)),()=>{S(()=>rr(-300,-350,600,700,4),C.paper,1.6);T('臺北地檢署監管科',0,-268,58,C.ink);T('公　文',0,-184,54,C.ink);for(let i=0;i<9;i++)St(()=>{g.moveTo(-230,-110+i*42);g.lineTo(230-(i%3)*60*rnd(i+2),-110+i*42)},'#a49ca2',7);
      const k=seg(t,s+2.7,s+2.95);if(k>0)at(120,170,()=>{g.globalAlpha=Math.min(1,k*2)*.88;St(()=>rr(-120,-120,240,240,10),C.red,14,'butt');T('監管',0,-48,92,C.red);T('之印',0,50,92,C.red)},-.12,lerp(2.4,1,out(k)))},.045+shake(t,s+2.95,.01));
    const cl=seg(t,s+3.2,X.pros3-.6);at(1725,lerp(-300,190,p(3.0)),()=>at(-1440,-560,()=>clock(lerp(1,3,cl)-(lerp(60,180,cl)%60)/60,lerp(60,180,cl)%60)),.05*Math.sin(t*22)*cl,2.3);
  }
  else if(t<X.page-.35){ // behind the set
    const s=X.pros3-.4,e2=X.page-.35;cam(960,lerp(560,540,seg(t,s,e2)),lerp(1.22,1.02,ease(seg(t,s,s+2.4))));
    g.fillStyle='#1b1620';g.fillRect(-400,-300,W+800,H+600);for(let r=0;r<11;r++)for(let c=0;c<16;c++)S(()=>rr(-120+c*150+(r%2)*75,-60+r*80,142,72,4),['#2c2430','#2a222e','#302734'][(r*7+c*3)%3],0);planks(860);
    // rear of the flats at the left, warm light leaking round the edge
    spot(560,500,520,.42);S(()=>rr(-200,40,760,850,4),'#b98c58',2);for(const x of[-60,180,420])S(()=>g.rect(x,40,34,850),'#8e6538',.5);for(const y of[140,460,780])S(()=>g.rect(-200,y,760,34),'#8e6538',.5);S(()=>poly([[200,170],[232,170],[470,770],[438,770]]),'#8e6538',.5);S(()=>poly([[520,600],[720,892],[688,892],[520,650]]),'#7a552e',.7);T('客廳　牆',290,310,80,'rgba(80,48,24,.75)');T('第一、二、三幕',290,400,42,'rgba(80,48,24,.7)');
    // pegs with the two other voices
    St(()=>{g.moveTo(1450,150);g.lineTo(1880,150)},'#8e6538',22);at(1560,330,()=>mask('clerk',0,.72),.05*Math.sin(q*1.1));at(1790,330,()=>mask('police',0,.72),-.04*Math.sin(q*1.3));T('健保署',1560,112,34,C.paper);T('偵查隊',1790,112,34,C.paper);
    St(()=>{g.moveTo(1010,520);g.bezierCurveTo(1230,1010,760,960,560,800)},'#c5402f',6);
    at(960,470,()=>man({kind:'pros',m:env('pros3',t),maskUp:1}),.012*Math.sin(q*2),1.02);
  }
  else if(t<X.pros4-.5){ // the page on her own table
    const s=X.page-.35;g.fillStyle='#4b2c1c';g.fillRect(0,0,W,H);for(let i=0;i<9;i++)St(()=>{g.moveTo(0,60+i*130);g.bezierCurveTo(600,40+i*130+rnd(i)*50,1300,90+i*130-rnd(i)*50,W,60+i*130)},'rgba(30,14,6,.35)',5);spot(960,500,900,.22);
    cam(960,540,lerp(1,1.1,seg(t,s,X.pros4)));
    const l=(k)=>seg(t,s+k,s+k+.25),ty=(s2,k)=>s2.slice(0,Math.max(0,Math.floor((t-s-k)*8)));
    at(960,lerp(1500,520,out(seg(t,s,s+.7))),()=>{scriptPage([['第三幕',76,C.ink,110,1],['ACT THREE',30,'#8a7f86',172,1,EN],[ty('她哭。',1.1),66,C.ink,268,1],['She cries.',30,'#8a7f86',324,l(1.6),EN],[ty('她去銀行。',2.1),66,C.ink,410,1],['She goes to the bank.',30,'#8a7f86',466,l(2.8),EN],[ty('她誰也沒說。',3.4),66,C.red,552,1],['She tells no one.',30,C.red,608,l(4.2),EN]],880,700);
      at(-452,262,()=>{St(()=>{g.moveTo(-420,210);g.lineTo(-130,62)},'#6a3150',150);S(()=>el(-70,34,96,78,.5),C.skin);S(()=>rr(-60,-34,160,58,29),'#f3cba6',.7);S(()=>rr(50,-24,44,38,17),'#f9e2cb',0)},-.22)},-.025);
  }
  else if(t<X.fall-.25){ // her face
    const L=X.lady,hang=X.hang,ph=1-ease(seg(t,hang-.45,hang)),dec=seg(t,e('pros5')+.5,L);
    cam(lerp(735,745,seg(t,X.pros4-.5,L)),lerp(530,545,seg(t,X.pros4,hang)),t<L-.4?lerp(1.95,2.3,ease(seg(t,X.pros4-.5,L-.4))):lerp(1.9,1.8,seg(t,L,hang)));
    const look=t<X.pros4+.2?[.9,.9]:t<X.pros5?[1,-.3]:t<e('pros5')+.6?[.7,.9]:[0,0];
    room(t,{kind:'pros',m:env('pros4',t)+env('pros5',t),paper:1,g:{phone:ph,blink:(q>e('pros5')+.5&&q<e('pros5')+.75)?1:blink*(t<L?1:0),brow:lerp(1,-.35,dec),look,smile:lerp(-.7,.15,dec),mouth:env('lady',t)*1.1,tilt:lerp(.05,0,dec)}});
  }
  else if(t<X.dial-.3){ // everything falls
    const F=X.fall,ph=0;cam(960+shake(t,F+2.8,16)+shake(t,F+1.2,5),540+shake(t,F+2.8,12)+shake(t,F+.75,4),lerp(1,1.06,seg(t,F+3,X.dial)));
    room(t,{kind:'pros',falls:1,g:{phone:ph,blink:(q>F+2.75&&q<F+3)?1:blink,look:t<F+3.2?[.4,-.4]:[1,-.3],smile:t>F+3.6?.7:.1,brow:-.3}});
  }
  else if(t<X.op-.45){ // 1 – 6 – 5
    g.fillStyle='#234e4d';g.fillRect(0,0,W,H);spot(960,500,1000,.25);S(()=>rr(470,-60,980,1220,70),'#c5402f',2);S(()=>rr(560,40,800,190,20),'#20302c',.5);const n=TL.keys.filter(k=>t>=k).length;T('165'.slice(0,n),960,138,150,'#bdf3c4',{f:EN,w:800,ls:40});
    const K=['1','2','3','4','5','6','7','8','9','＊','0','＃'];K.forEach((k,i)=>{const x=700+(i%3)*260,y=350+Math.floor(i/3)*195,hit=TL.keys.findIndex((kt,j)=>'165'[j]===k&&t>=kt&&t<kt+.28)>=0;at(x,y+(hit?9:0),()=>{S(()=>rr(-108,-78,216,156,26),hit?C.gold:C.paper,hit?.3:1);T(k,0,4,92,C.ink,{f:EN,w:800})})});
    const j=clamp(n,0,2),pos={'1':[700,350],'6':[1220,545],'5':[960,545]},a=j?pos['165'[j-1]]:[900,1000],b=pos['165'[j]],pt=j?TL.keys[j-1]+.25:X.dial-.3,u=ease(seg(t,pt,TL.keys[Math.min(2,n)]-.03||pt+.4)),fx=n>2?pos['5'][0]:lerp(a[0],b[0],u),fy=n>2?pos['5'][1]+(t-TL.keys[2]>.3?(t-TL.keys[2]-.3)*500:0):lerp(a[1],b[1],u)-60*Math.sin(Math.PI*u);
    at(fx+26,fy+30,()=>{S(()=>rr(-34,-20,70,330,34),C.skin,1.2);S(()=>rr(-20,-12,42,50,18),'#f8ddc6',0);S(()=>rr(-30,250,190,420,60),C.skin,.6);for(let i=0;i<3;i++)S(()=>rr(34+i*50,215+i*12,58,170,28),i%2?C.skin:'#edbd94',.4)},-.28);
  }
  else if(t<X.f1-.5){ // a real voice answers
    const s=X.op-.45;cam(960,520,lerp(1.32,1.22,seg(t,s,X.f1)));room(t,{falls:0,gold:seg(t,s-.1,s+.7),warm:.34,wallOff:1,g:{phone:1,blink,look:[.6,-.2],smile:.9,brow:-.25,tilt:.04}});
  }
  else if(t<X.end1-.6){ // her own three cards
    const idx=t<X.f2-.45?0:t<X.f3-.45?1:2,st=[X.f1-.5,X.f2-.45,X.f3-.45][idx],p=back(seg(t,st,st+.4)),F=[['檢察官不會打電話','叫你領錢。','Prosecutors never phone you and ask for cash.'],['沒有什麼','「監管帳戶」。','There is no such thing as a "custody account".'],['公文不會','用 LINE 傳給你。','Official letters are never sent by LINE.']][idx];
    cam(960,540,lerp(1,1.03,seg(t,X.f1-.5,X.end1)));backdropBlack();planks();spot(960,420,900,.42);
    at(960,430+2*Math.sin(q*2),()=>granny({phone:0,arm:0,blink,look:[0,0],smile:.35,brow:-.2,mouth:env('f1',t)+env('f2',t)+env('f3',t),tilt:.02*Math.sin(q*1.6)}),0,1.22);
    at(960,790,()=>{S(()=>rr(-560,-170,1120,340,8),C.card,1.6);S(()=>rr(-542,-152,1084,304,4),C.paper,0);g.save();g.scale(1,Math.max(.03,p));T(F[0]+F[1],0,-38,78,idx===1?C.red:C.ink);T(F[2],0,70,40,'#7a6e76',{f:EN,w:600});g.restore();for(const s of[-1,1]){S(()=>el(s*566,20,38,46),C.skin);for(let i=0;i<4;i++)S(()=>rr(s*566-(s>0?46:0),-18+i*20,46,18,9),i%2?C.skin:'#edbd94',.3)}T(String(idx+1),-486,-104,46,C.red,{f:EN,w:800})},.008*Math.sin(q*2.4));curtains(1);
  }
  else{ // curtain
    const s=X.end1-.6,c=ease(seg(t,s,s+1.1));backdropBlack();planks();spot(960,420,900,.42*(1-c));if(c<1)at(960,430,()=>granny({phone:0,look:[0,0],smile:1,brow:-.2}),0,1.22);curtains(1-c);
    const f=seg(t,X.end1,X.end1+.5),h=t>=X.end2-.15;
    if(!h){g.globalAlpha=f;T('你不演，這齣戲就演不下去。',W/2,480,104,'#ffe2a0',{o:'rgba(60,10,12,.85)',ow:14});T('Without you, the show can\'t go on.',W/2,600,48,C.paper,{f:EN,w:600,o:'rgba(60,10,12,.8)',ow:10})}
    else{const p=back(seg(t,X.end2-.15,X.end2+.3));at(W/2,400,()=>{T('掛掉，打',-290,0,150,'#fff3d2',{o:'rgba(60,10,12,.9)',ow:18});T('165',330,-6,300,C.gold,{f:EN,w:900,o:'rgba(60,10,12,.95)',ow:22})},0,Math.max(.01,p));T('Hang up. Call 165.',W/2,600,58,C.paper,{f:EN,w:700,o:'rgba(60,10,12,.8)',ow:10});
      g.globalAlpha=seg(t,e('end2')+.5,e('end2')+1.2);T('《你不演，就演不下去》　The Show Can\'t Go On',W/2,770,40,'#ffe2a0',{o:'rgba(50,8,10,.8)',ow:8});T('故事、繪圖程式、配樂：Claude（Anthropic）　語音：Kokoro TTS　字型：霞鶩文楷、Noto Sans TC',W/2,838,28,C.paper,{f:EN,w:500,o:'rgba(50,8,10,.8)',ow:7});g.globalAlpha=1}
    if(t>TL.end-.8){g.fillStyle=`rgba(5,3,6,${seg(t,TL.end-.8,TL.end-.1)})`;g.fillRect(0,0,W,H)}
  }
  g.restore();
  // step cards in front of the picture
  const steps=[[1,'恐嚇','FEAR',X.clerk+3.6,X.pros1-.9],[2,'保密','SECRECY',X.pros1+.2,X.pros2-.6],[3,'催促','HURRY',X.pros2+.1,X.pros3-.45],[4,'交錢','PAY',X.pros3+.2,X.page-.4]];
  for(const [n,zh,en,a,b] of steps)if(t>a&&t<b){const dr=Math.min(seg(t,a,a+.6),1);at(n===4?1640:n===3?W-230:265,n===3?775:n===4?800:200,()=>n>=3?at(0,0,()=>stepCard(n,zh,en,1,q,0),0,lerp(1.5,1,out(seg(t,a,a+.25)))):stepCard(n,zh,en,dr,q))}
  vign(.42);subs(t);
  g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.2;g.drawImage(GR[0],0,0,W,H);g.restore();
}
async function boot(tl){TL=tl;await Promise.all(['64px "WenKai"','700 64px "NotoTC"'].map(f=>document.fonts.load(f,'她演165')));const c=document.getElementById('c');g=c.getContext('2d');
  for(let k=0;k<4;k++){const n=document.createElement('canvas');n.width=960;n.height=540;const x=n.getContext('2d'),d=x.createImageData(960,540);let s=k*7919+1;for(let i=0;i<d.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const v=128+((s>>16)%64-32)+(Math.sin((i/4%960)*.9+k)+Math.sin((i/3840|0)*.35))*4;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);GR.push(n)}}
window.shot=(t,q=.93)=>{frame(t);return document.getElementById('c').toDataURL('image/jpeg',q)};
