'use strict';
// "The Show Can't Go On" – every picture is drawn by this code. World = 1920x1080 stage.
const W=1920,H=1080,TAU=Math.PI*2;
let SHK=1; let g; // current 2d context
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,t)=>a+(b-a)*t;
const seg=(t,a,b)=>clamp((t-a)/(b-a)), ease=t=>t*t*(3-2*t), out=t=>1-(1-t)**3, inn=t=>t*t*t;
const back=t=>{const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
const bounce=t=>{if(t<.6)return (t/.6)**2;if(t<.85){const u=(t-.725)/.125;return 1-.09*(1-u*u)}const u=(t-.925)/.075;return 1-.025*(1-u*u)};
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const C={red:'#a8322a',deep:'#6f1d1f',ink:'#2b2530',cream:'#f6ead2',paper:'#fbf4e4',card:'#c99b62',cardD:'#a87b46',teal:'#2f6b6a',wall:'#7fa39a',wallD:'#6d9289',wood:'#7b4a2c',woodD:'#5b341f',gold:'#e8b04a',skin:'#f0c39c',skinD:'#dda57c',grey:'#d9d6d3',greyD:'#b8b3b2',plum:'#7a3b5a',night:'#22314f'};
const ZH='"WenKai"',EN='"NotoTC"';
function S(fn,fill,sh=1){g.save();if(sh){g.shadowColor='rgba(20,10,20,.38)';g.shadowBlur=16*sh*SHK;g.shadowOffsetX=5*sh*SHK;g.shadowOffsetY=9*sh*SHK}g.fillStyle=fill;g.beginPath();fn();g.fill();g.restore()}
function St(fn,col,w,cap='round'){g.save();g.strokeStyle=col;g.lineWidth=w;g.lineCap=cap;g.lineJoin='round';g.beginPath();fn();g.stroke();g.restore()}
const rr=(x,y,w,h,r)=>g.roundRect(x,y,w,h,r), el=(x,y,a,b,r=0)=>g.ellipse(x,y,a,b,r,0,TAU);
const poly=p=>{g.moveTo(...p[0]);for(let i=1;i<p.length;i++)g.lineTo(...p[i]);g.closePath()};
function T(s,x,y,size,col,o={}){g.save();g.font=`${o.w||700} ${size}px ${o.f||ZH}`;g.textAlign=o.a||'center';g.textBaseline=o.b||'middle';if(o.ls)g.letterSpacing=o.ls+'px';if(o.o){g.strokeStyle=o.o;g.lineWidth=o.ow||10;g.lineJoin='round';g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y);g.restore()}
const at=(x,y,fn,r=0,sx=1,sy=sx)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!==1||sy!==1)g.scale(sx,sy);fn();g.restore()};

/* ---------- people ---------- */
function granny(o={}){ // origin: between the shoulders; about 430 tall sitting
  const {look=[0,0],blink=0,brow=0,mouth=0,smile=0,phone=1,tilt=0,sign=0}=o;
  // body
  S(()=>{g.moveTo(-70,20);g.bezierCurveTo(-150,30,-178,120,-184,330);g.lineTo(184,330);g.bezierCurveTo(178,120,150,30,70,20);g.closePath()},C.plum);
  g.save();g.beginPath();g.moveTo(-70,20);g.bezierCurveTo(-150,30,-178,120,-184,330);g.lineTo(184,330);g.bezierCurveTo(178,120,150,30,70,20);g.closePath();g.clip();
  for(let i=0;i<26;i++){const x=-170+rnd(i)*340,y=50+rnd(i+50)*280,c=i%3?'#f2c9b0':C.gold;for(let k=0;k<5;k++)S(()=>el(x+9*Math.cos(k*TAU/5),y+9*Math.sin(k*TAU/5),6,6),c,0);S(()=>el(x,y,4,4),C.deep,0)}
  g.restore();
  St(()=>{g.moveTo(0,48);g.lineTo(0,330)},'#5d2a44',5);for(let i=0;i<3;i++)S(()=>el(12,100+i*75,8,8),C.cream,.3);
  S(()=>poly([[-44,16],[0,62],[44,16],[30,2],[-30,2]]),C.cream,.4);
  S(()=>rr(-28,-34,56,62,20),C.skinD,0);
  at(0,-30,()=>{ // head
    S(()=>el(58,-168,54,50),C.greyD);St(()=>{g.moveTo(30,-190);g.quadraticCurveTo(60,-150,92,-160)},C.grey,5);St(()=>{g.moveTo(22,-196);g.lineTo(104,-212)},C.red,8);S(()=>el(106,-212,10,10),C.gold,.4);
    S(()=>el(0,-88,116,112),C.greyD);
    S(()=>el(-104,-62,20,28),C.skinD,.4);S(()=>el(104,-62,20,28),C.skinD,.4);S(()=>el(-107,-34,6,6),'#6fb08a',.3);S(()=>el(107,-34,6,6),'#6fb08a',.3);
    S(()=>{g.moveTo(-100,-86);g.bezierCurveTo(-104,10,-52,44,0,44);g.bezierCurveTo(52,44,104,10,100,-86);g.bezierCurveTo(80,-150,-80,-150,-100,-86)},C.skin,.4);
    S(()=>{g.moveTo(-106,-72);g.bezierCurveTo(-120,-190,-30,-206,20,-194);g.bezierCurveTo(100,-186,122,-120,106,-72);g.bezierCurveTo(92,-120,50,-146,-14,-140);g.bezierCurveTo(-60,-136,-92,-112,-106,-72)},C.grey,.5);
    St(()=>{g.moveTo(-80,-128);g.quadraticCurveTo(-30,-176,40,-170);g.moveTo(-60,-120);g.quadraticCurveTo(0,-160,70,-146)},C.greyD,4);
    S(()=>el(-62,-14,22,14),'rgba(214,96,84,.33)',0);S(()=>el(62,-14,22,14),'rgba(214,96,84,.33)',0);
    for(const s of[-1,1]){const x=44*s;
      S(()=>el(x,-52,35,33),'rgba(255,255,255,.55)',0);
      if(blink>.5)St(()=>{g.moveTo(x-15,-50);g.quadraticCurveTo(x,-42,x+15,-50)},C.ink,6);
      else{S(()=>el(x,-52,17,19*(1-blink*.6)),'#fff',0);S(()=>el(x+look[0]*8,-52+look[1]*8,9.5,10.5),C.ink,0);S(()=>el(x+look[0]*8+3,-56+look[1]*8,3,3),'#fff',0)}
      St(()=>el(x,-52,35,33),'#8a3b2c',6);
      St(()=>{g.moveTo(x-22,-100-brow*(s>0?-7:7)*s*s-brow*4);g.quadraticCurveTo(x,-112-brow*8,x+22,-100+brow*(s>0?7:-7)-brow*4)},'#a29c9b',8);
      St(()=>{g.moveTo(x+s*40,-28);g.lineTo(x+s*50,-22)},C.skinD,3)}
    St(()=>{g.moveTo(-10,-54);g.quadraticCurveTo(0,-60,10,-54)},'#8a3b2c',6);
    St(()=>{g.moveTo(-6,-26);g.quadraticCurveTo(2,-14,10,-20)},C.skinD,5);
    if(mouth>.12)S(()=>el(0,14,16+mouth*4,4+mouth*15),'#7d2a2a',0);
    else St(()=>{g.moveTo(-22,12-smile*4);g.quadraticCurveTo(0,12+smile*16-(smile<0?-4:0),22,12-smile*4)},'#8d3d36',6);
    St(()=>{g.moveTo(-36,2);g.quadraticCurveTo(-42,12,-36,22);g.moveTo(36,2);g.quadraticCurveTo(42,12,36,22)},C.skinD,3);
  },tilt);
  if(phone>0){ // arm holding the handset at her right-hand side of the picture
    const k=1-phone,hx=lerp(112,170,k),hy=lerp(-66,230,k);
    St(()=>{g.moveTo(140,110);g.quadraticCurveTo(lerp(232,215,k),lerp(120,220,k),hx+16,hy+58)},'#6a3150',62);
    at(hx+10,hy,()=>{S(()=>rr(-20,-74,42,150,20),C.ink);S(()=>rr(-34,-78,40,44,14),C.ink,.3);S(()=>rr(-34,34,40,44,14),C.ink,.3);
      S(()=>el(12,30,34,30),C.skin,.6);for(let i=0;i<4;i++)S(()=>rr(-22,4+i*15,38,14,7),i%2?C.skin:'#edbd94',.25)},lerp(.12,.9,k))}
}
function mask(kind,m=0,s=1){ // a card cut-out on a stick; the jaw drops with the voice
  g.save();g.scale(s,s);
  S(()=>rr(-9,60,18,330,6),'#b98a55');
  const jaw=m*26, face={clerk:'#f3cda9',police:'#dba67d',pros:'#e8bf9b'}[kind];
  const edge=()=>{g.moveTo(-128,-60);g.bezierCurveTo(-140,-190,140,-190,128,-60);g.bezierCurveTo(130,70,70,132,0,132);g.bezierCurveTo(-70,132,-130,70,-128,-60)};
  S(edge,'#fffaf0');
  S(()=>{g.moveTo(-98,20);g.lineTo(98,20);g.lineTo(90,60);g.bezierCurveTo(76,100,40,116,0,116);g.bezierCurveTo(-40,116,-76,100,-90,60);g.closePath()},{clerk:'#d9ab86',police:'#b98560',pros:'#c99c78'}[kind],0);
  // jaw piece
  g.save();g.translate(0,jaw);S(()=>{g.moveTo(-92,42);g.bezierCurveTo(-76,104,-40,118,0,118);g.bezierCurveTo(40,118,76,104,92,42);g.closePath()},face,.5);St(()=>{g.moveTo(-34,52);g.lineTo(34,52)},'#8c3a34',9);g.restore();
  if(jaw>2)S(()=>rr(-36,40,72,jaw+10,6),'#5b1f22',0);
  S(()=>{g.moveTo(-104,-60);g.bezierCurveTo(-110,-150,110,-150,104,-60);g.lineTo(96,42);g.lineTo(-96,42);g.closePath()},face,.35);
  for(const x of[-42,42]){S(()=>el(x,-32,20,14),'#fff',0);S(()=>el(x+3,-31,9,10),C.ink,0)}
  St(()=>{g.moveTo(-2,-22);g.lineTo(-10,8);g.lineTo(4,10)},'rgba(120,60,40,.55)',5);
  if(kind==='clerk'){S(()=>{g.moveTo(-118,40);g.bezierCurveTo(-150,-170,-50,-176,0,-172);g.bezierCurveTo(60,-176,150,-170,118,40);g.lineTo(92,40);g.bezierCurveTo(104,-60,60,-96,10,-100);g.bezierCurveTo(-40,-84,-96,-70,-94,40);g.closePath()},'#3a2a2a',.5);
    St(()=>{g.moveTo(-62,-58);g.quadraticCurveTo(-42,-68,-22,-58);g.moveTo(22,-58);g.quadraticCurveTo(42,-68,62,-58)},'#3a2a2a',6);
    St(()=>{g.moveTo(112,-20);g.quadraticCurveTo(120,60,44,44)},C.ink,6);S(()=>el(42,44,10,8),C.ink,0);S(()=>rr(-30,66,60,0,0),'#fff',0)}
  if(kind==='police'){S(()=>{g.moveTo(-120,-72);g.bezierCurveTo(-150,-176,-60,-190,0,-190);g.bezierCurveTo(60,-190,150,-176,120,-72);g.closePath()},'#20345c',.6);S(()=>{g.moveTo(-112,-82);g.quadraticCurveTo(0,-116,112,-82);g.quadraticCurveTo(0,-46,-112,-82)},'#14213c',.5);
    S(()=>{for(let i=0;i<10;i++){const r=i%2?11:25,a=-Math.PI/2+i*Math.PI/5;g[i?'lineTo':'moveTo'](r*Math.cos(a),-136+r*Math.sin(a))}g.closePath()},C.gold,.3);
    St(()=>{g.moveTo(-68,-54);g.lineTo(-20,-46);g.moveTo(20,-46);g.lineTo(68,-54)},'#2a1c18',11);St(()=>{g.moveTo(-28,30);g.quadraticCurveTo(0,20,28,30)},'#2a1c18',10)}
  if(kind==='pros'){S(()=>{g.moveTo(-112,-40);g.bezierCurveTo(-138,-170,-40,-186,10,-176);g.bezierCurveTo(90,-180,136,-130,112,-40);g.bezierCurveTo(98,-100,60,-112,-20,-108);g.bezierCurveTo(-76,-104,-96,-84,-112,-40)},'#54504f',.5);
    St(()=>{rr(-72,-54,60,44,8);rr(12,-54,60,44,8);g.moveTo(-12,-36);g.lineTo(12,-36)},C.ink,7);St(()=>{g.moveTo(-70,-70);g.lineTo(-18,-64);g.moveTo(18,-64);g.lineTo(70,-70)},'#3c3837',9)}
  g.restore()}
function robe(kind){ // shoulders glued under the mask inside the paper disc
  const c={clerk:'#e9eef0',police:'#2b4a7f',pros:'#1d1a20'}[kind];
  S(()=>{g.moveTo(-60,120);g.bezierCurveTo(-190,140,-220,200,-230,330);g.lineTo(230,330);g.bezierCurveTo(220,200,190,140,60,120);g.closePath()},c,.6);
  if(kind==='pros'){S(()=>poly([[-60,120],[-20,120],[-6,330],[-70,330]]),'#6b4a9a',.2);S(()=>poly([[60,120],[20,120],[6,330],[70,330]]),'#6b4a9a',.2)}
  if(kind==='police'){S(()=>poly([[-14,130],[14,130],[22,300],[0,330],[-22,300]]),'#14213c',.2);S(()=>rr(92,190,54,18,4),C.gold,.2)}
  if(kind==='clerk'){St(()=>{g.moveTo(-50,124);g.lineTo(0,260);g.lineTo(50,124)},'#3d9b7c',9);S(()=>rr(-36,250,72,90,8),'#fff',.3)}}
function man(o={}){ // the one man behind every voice
  const {kind='pros',m=0,maskUp=1,shock=0,binder=1}=o;
  S(()=>{g.moveTo(-60,30);g.bezierCurveTo(-170,46,-196,150,-200,430);g.lineTo(200,430);g.bezierCurveTo(196,150,170,46,60,30);g.closePath()},'#2c2a33');
  T('STAFF',0,170,40,'#77727f',{f:EN,ls:6});
  S(()=>rr(-30,-24,60,70,18),'#c98f66',0);
  S(()=>{g.moveTo(-88,-110);g.bezierCurveTo(-92,-20,-46,10,0,10);g.bezierCurveTo(46,10,92,-20,88,-110);g.bezierCurveTo(70,-180,-70,-180,-88,-110)},'#d9a076',.5);
  S(()=>{for(let i=0;i<=12;i++){const a=Math.PI+i*Math.PI/12,r=i%2?104:122;g[i?'lineTo':'moveTo'](r*Math.cos(a),-104+r*.86*Math.sin(a))}g.quadraticCurveTo(60,-138,0,-132);g.quadraticCurveTo(-60,-138,-104,-104)},'#241c1e',.5);
  for(const x of[-34,34]){S(()=>el(x,-84,15+shock*5,12+shock*9),'#fff',0);S(()=>el(x+(shock?0:-7),-83+(shock?0:5),6.5,7),C.ink,0)}
  St(()=>{g.moveTo(-54,-112-shock*14);g.lineTo(-18,-106-shock*20);g.moveTo(18,-106-shock*20);g.lineTo(54,-112-shock*14)},'#241c1e',8);
  if(shock)S(()=>el(0,-30,13,17),'#5b1f22',0);else S(()=>el(-2,-34,15,3+m*15),'#5b1f22',0);
  for(let i=0;i<14;i++)S(()=>el(-46+rnd(i)*92,-22+rnd(i+9)*24,1.6,1.6),'rgba(40,25,20,.6)',0);
  St(()=>g.arc(0,-96,98,Math.PI*1.08,Math.PI*1.92),'#111',9);S(()=>rr(-112,-116,24,54,10),'#111',.3);S(()=>rr(88,-116,24,54,10),'#111',.3);St(()=>{g.moveTo(-98,-64);g.quadraticCurveTo(-90,-10,-34,-16)},'#111',5);
  if(binder)at(-150,210,()=>{S(()=>poly([[-120,-90],[0,-76],[0,96],[-120,80]]),C.paper);S(()=>poly([[120,-90],[0,-76],[0,96],[120,80]]),'#f1e6cc');for(let i=0;i<7;i++){St(()=>{g.moveTo(-104,-62+i*20);g.lineTo(-18-rnd(i)*24,-52+i*20)},'#6b6470',4);St(()=>{g.moveTo(18,-52+i*20);g.lineTo(104-rnd(i+20)*30,-62+i*20)},i===2?C.red:'#6b6470',i===2?7:4)}S(()=>el(-70,92,26,20),'#d9a076',.4)},-.08);
  // arm + mask
  if(maskUp<.5&&shock)for(const s of[-1,1]){const u=clamp((.5-maskUp)*4);St(()=>{g.moveTo(s*150,120);g.quadraticCurveTo(s*232,150,s*lerp(215,205,u),lerp(260,-20,u))},'#35323d',54);at(s*lerp(215,205,u),lerp(270,-52,u),()=>{for(let i=0;i<4;i++)S(()=>rr(-30+i*15,-62,13,48,6),'#d9a076',.2);S(()=>rr(-32,-28,64,54,20),'#d9a076',.4)},s*.12)}
  if(maskUp>0)at(lerp(120,175,maskUp),lerp(260,20,maskUp),()=>{mask(kind,m,.82);if(maskUp<.6&&shock)return;St(()=>{g.moveTo(40,250);g.lineTo(6,236)},'#2c2a33',50);S(()=>el(0,226,34,28),'#d9a076',.5);for(let i=0;i<4;i++)S(()=>rr(-26,206+i*13,46,13,6),'#cf946a',.2)},lerp(.9,.06,maskUp));
}

/* ---------- set pieces (each is a flat that can wobble or fall) ---------- */
function planks(y0=800){const gr=g.createLinearGradient(0,y0,0,H);gr.addColorStop(0,'#6a4029');gr.addColorStop(1,'#3f2418');g.fillStyle=gr;g.fillRect(-400,y0,W+800,H-y0+300);
  for(let i=-14;i<=14;i++)St(()=>{g.moveTo(W/2+i*110,y0);g.lineTo(W/2+i*230,H+100)},'rgba(25,10,5,.42)',4);St(()=>{g.moveTo(-400,y0);g.lineTo(W+400,y0)},'rgba(20,8,4,.7)',7)}
function backdropBlack(){const gr=g.createRadialGradient(960,420,80,960,480,1150);gr.addColorStop(0,'#3a2c38');gr.addColorStop(1,'#120d14');g.fillStyle=gr;g.fillRect(-400,-300,W+800,H+600)}
function wallFlat(){ // 340..1580 x 120..800
  S(()=>rr(330,110,1260,695,6),C.cardD,1.4);S(()=>rr(342,122,1236,683,2),C.wall,0);
  g.save();g.beginPath();g.rect(342,122,1236,683);g.clip();
  for(let x=342;x<1580;x+=62)S(()=>g.rect(x,122,26,560),C.wallD,0);
  S(()=>g.rect(342,660,1236,150),'#8d5c3a',0);S(()=>g.rect(342,652,1236,16),'#6e4427',.3);for(let x=360;x<1580;x+=104)S(()=>rr(x,684,84,104,6),'#9b6845',.3);
  g.restore();
}
function windowFlat(moonY=0,tag=0){ // 400..690
  S(()=>rr(404,186,292,330,8),'#e8dcc0');S(()=>rr(424,206,252,290,3),'#a9d6e6',0);
  g.save();g.beginPath();g.rect(424,206,252,290);g.clip();
  for(const [x,y,s] of[[470,262,1],[640,330,.8],[520,226,.6]])at(x,y,()=>{for(const [u,v,r] of[[-26,6,18],[0,-6,26],[28,5,19]])S(()=>el(u,v,r,r*.8),'#fff',.15)},0,s);
  St(()=>{g.moveTo(610,150);g.lineTo(610,240+moonY)},'#7a6a4a',2.5);at(610,272+moonY,()=>{for(let i=0;i<10;i++)at(0,0,()=>S(()=>poly([[-7,-34],[7,-34],[0,-50]]),'#f0a53a',.2),i*TAU/10);S(()=>el(0,0,32,32),'#f7c64f',.6)});
  for(let i=0;i<8;i++){const h=60+rnd(i+3)*70;S(()=>g.rect(420+i*34,496-h,30,h),i%2?'#6f93a6':'#83a6b6',.4);for(let k=0;k<h/22-1;k++)if(rnd(i*9+k)>.3)S(()=>g.rect(426+i*34+(k%2)*12,504-h+k*20,7,9),'#cfe3ea',0)}
  at(520,496,()=>{S(()=>g.rect(-14,-40,28,40),'#3f6f7f',.6);for(let i=0;i<7;i++)S(()=>poly([[-15,-40-i*20],[15,-40-i*20],[21,-60-i*20],[-21,-60-i*20]]),'#3f6f7f',.3);S(()=>poly([[-9,-180],[9,-180],[3,-206],[-3,-206]]),'#3f6f7f',0);St(()=>{g.moveTo(0,-206);g.lineTo(0,-232)},'#3f6f7f',4);S(()=>el(0,-232,3,3),'#c5402f',0)});
  g.restore();
  St(()=>{g.moveTo(550,206);g.lineTo(550,496);g.moveTo(424,350);g.lineTo(676,350)},'#e8dcc0',11);
  if(tag>0)at(690,206,()=>{St(()=>{g.moveTo(0,-14);g.lineTo(8,30)},'#e8dcc0',3);S(()=>rr(-44,30,104,58,6),C.paper);T('道具',8,60,36,C.red)},.1*Math.sin(tag*3)+.05)}
function calendar(){S(()=>rr(800,196,116,150,5),'#fff');S(()=>g.rect(800,196,116,34),C.red,0);T('12月',858,214,24,'#fff');T('23',858,292,82,C.red,{f:EN,w:800});S(()=>el(858,192,6,6),C.ink,.3)}
function clock(h=2,m=20){S(()=>el(1440,560,56,56),C.wood);S(()=>el(1440,560,46,46),C.paper,0);for(let i=0;i<12;i++)at(1440,560,()=>S(()=>g.rect(-2,-43,4,8),C.ink,0),i*TAU/12);
  at(1440,560,()=>St(()=>{g.moveTo(0,6);g.lineTo(0,-24)},C.ink,7),(h+m/60)*TAU/12);at(1440,560,()=>St(()=>{g.moveTo(0,8);g.lineTo(0,-36)},C.red,5),m*TAU/60)}
function chair(){S(()=>{g.moveTo(-215,30);g.bezierCurveTo(-225,-150,-110,-190,0,-190);g.bezierCurveTo(110,-190,225,-150,215,30);g.lineTo(215,330);g.lineTo(-215,330);g.closePath()},'#b6763f');
  g.save();g.globalAlpha=.55;for(let i=-4;i<=4;i++)St(()=>{g.moveTo(i*46,-180+Math.abs(i)*12);g.lineTo(i*46,320)},'#8f5627',6);g.restore()}
function chairArms(){for(const s of[-1,1]){S(()=>rr(s*215-34,150,68,40,18),'#c88850');S(()=>rr(s*215-20,184,40,176,8),'#a5672f')}S(()=>rr(-215,312,430,52,12),'#a5672f')}
function table(o={}){ // small table at the right of the chair, origin = top centre
  S(()=>rr(-80,24,22,170,5),C.woodD);S(()=>rr(60,24,22,170,5),C.woodD);S(()=>rr(-130,0,262,30,10),'#8a5533');
  if(!o.bare){at(-60,0,()=>{S(()=>rr(-26,-52,52,52,10),'#5d9b8f',.5);St(()=>g.arc(26,-28,14,-1.4,1.4),'#5d9b8f',7);St(()=>{const w=(o.t||0)*2;g.moveTo(-6,-60);g.quadraticCurveTo(-16+4*Math.sin(w),-78,-4,-94);g.moveTo(8,-62);g.quadraticCurveTo(18+4*Math.sin(w+1),-80,6,-98)},'rgba(255,255,255,.45)',5)})}
  at(48,0,()=>{S(()=>{g.moveTo(-58,0);g.lineTo(-44,-44);g.lineTo(44,-44);g.lineTo(58,0);g.closePath()},'#c5402f');for(let r=0;r<3;r++)for(let c=0;c<3;c++)S(()=>rr(-22+c*16,-38+r*12,12,9,3),C.cream,.1);if(o.handset){const j=o.ring?6*Math.sin(o.t*95):0;at(j,-62,()=>{S(()=>rr(-74,-16,148,26,13),'#a83022');S(()=>rr(-78,-16,42,40,12),'#a83022',.3);S(()=>rr(36,-16,42,40,12),'#a83022',.3)},j*.01)}})}
function curtains(open=1){ // open 1 = drawn to the sides
  for(const s of[0,1]){g.save();if(s){g.translate(W,0);g.scale(-1,1)}const w=lerp(985,235,open);for(let i=7;i>=0;i--){const x=w*(i+1)/8;S(()=>{g.moveTo(-420,-300);g.lineTo(x,-300);g.bezierCurveTo(x+14,200,x-12,600,x+(open*26*(i/7)),905);g.lineTo(-420,915);g.closePath()},i%2?'#8f2722':'#b0352c',.7)}g.restore()}
  S(()=>{g.moveTo(-420,-300);g.lineTo(W+420,-300);g.lineTo(W+420,50);for(let i=0;i<14;i++){const x1=W+420-(i+1)*197,x0=x1+197;g.quadraticCurveTo((x0+x1)/2,128,x1,50)}g.closePath()},'#7c1f1e');
  for(let i=0;i<14;i++){const x=W+420-i*197-98;S(()=>el(x,94,9,14),C.gold,.4)}
}
function stepCard(n,zh,en,drop,sway=0,str=1){ // hangs from two strings
  const y=lerp(-260,0,back(clamp(drop)));at(0,y,()=>{if(str)St(()=>{g.moveTo(-90,-600);g.lineTo(-90,-60);g.moveTo(90,-600);g.lineTo(90,-60)},'#e9dcc0',3);S(()=>rr(-150,-66,300,150,10),C.paper);St(()=>rr(-138,-54,276,126,6),C.red,4);
    S(()=>el(-96,2,34,34),C.red,.2);T(String(n),-96,4,42,'#fff',{f:EN,w:800});T(zh,42,-10,66,C.ink);T(en,42,48,26,C.red,{f:EN,w:800,ls:3})},.03*Math.sin(sway*2.2))}
function disc(kind,m,flip=1,o={}){ // paper disc with the caller's puppet
  St(()=>{g.moveTo(-120,-900);g.lineTo(-120,-180);g.moveTo(120,-900);g.lineTo(120,-180)},'#e9dcc0',3);
  g.save();g.scale(Math.max(.02,Math.abs(Math.cos(flip))),1);
  S(()=>el(0,0,236,236),C.card);S(()=>el(0,0,222,222),{clerk:'#cfe6dc',police:'#c3d2e6',pros:'#e2cfa8'}[kind],0);
  g.save();g.beginPath();el(0,0,222,222);g.clip();
  if(kind==='clerk'){S(()=>rr(-150,-190,300,64,8),'#3d9b7c',.4);T('健保署',0,-157,42,'#fff')}
  if(kind==='police'){S(()=>rr(-150,-190,300,64,8),'#20345c',.4);T('偵查隊',0,-157,42,'#fff')}
  if(kind==='pros'){for(const x of[-190,-120,120,190])S(()=>g.rect(x-14,-130,28,400),'#c9b083',.4);S(()=>poly([[-215,-120],[215,-120],[0,-215]]),'#c9b083',.4);T('地檢署',0,-146,40,'#5a3d20')}
  at(0,58,()=>{robe(kind);mask(kind,m,.92)},.02*Math.sin((o.t||0)*3.1),.8);g.restore();g.restore()}
const cord=(x0,y0,x1,y1,t)=>St(()=>{const n=90;for(let i=0;i<=n;i++){const u=i/n,x=lerp(x0,x1,u),y=lerp(y0,y1,u)+110*Math.sin(Math.PI*u)+4*Math.sin(t*2+u*6),a=u*TAU*26;const px=x+9*Math.cos(a),py=y+11*Math.sin(a);i?g.lineTo(px,py):g.moveTo(px,py)}},'#c5402f',5);
function scriptPage(lines,w=760,h=560,o={}){S(()=>rr(-w/2,-h/2,w,h,4),C.paper,1.5);St(()=>{g.moveTo(-w/2+64,-h/2);g.lineTo(-w/2+64,h/2)},'rgba(190,60,50,.4)',3);for(let i=0;i<3;i++)S(()=>el(-w/2+32,-h/2+90+i*(h-180)/2,13,13),'#3a2a2a',0);
  lines.forEach((l,i)=>{const [txt,size,col,y,a]=l;if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);T(txt,-w/2+110,-h/2+y,size,col,{a:'left',f:l[5]||ZH});g.restore()})}
if(typeof module!=='undefined')module.exports={};
