'use strict';
const q12=t=>Math.floor(t*12)/12;
function staff(o={}){const {mood='neutral',m=0,mk=0,phone=0,binder=1,shock=0,look=[0,0],hands=0,blink=0}=o,M=MO[mood];
  S(()=>{g.moveTo(-60,30);g.bezierCurveTo(-170,46,-196,150,-200,430);g.lineTo(200,430);g.bezierCurveTo(196,150,170,46,60,30);g.closePath()},'#2c2a33');T('STAFF',0,170,40,'#77727f',{f:EN,ls:6});
  S(()=>rr(-30,-24,60,70,18),'#c98f66',0);S(()=>{g.moveTo(-88,-110);g.bezierCurveTo(-92,-20,-46,10,0,10);g.bezierCurveTo(46,10,92,-20,88,-110);g.bezierCurveTo(70,-180,-70,-180,-88,-110)},'#d9a076',.5);
  S(()=>{for(let i=0;i<=12;i++){const a=Math.PI+i*Math.PI/12,r=i%2?104:122;g[i?'lineTo':'moveTo'](r*Math.cos(a),-104+r*.86*Math.sin(a))}g.quadraticCurveTo(60,-138,0,-132);g.quadraticCurveTo(-60,-138,-104,-104)},'#241c1e',.5);
  for(const s of[-1,1]){const x=34*s;St(()=>{g.moveTo(x-12,-64);g.quadraticCurveTo(x,-58,x+12,-64)},'rgba(120,70,60,.55)',4);
    if(blink)St(()=>{g.moveTo(x-13,-82);g.quadraticCurveTo(x,-75,x+13,-82)},C.ink,5);else{S(()=>el(x,-84,15+shock*5,13+shock*8),'#fff',0);S(()=>el(x+look[0]*7,-83+look[1]*6,7,7.5),C.ink,0)}
    St(()=>{g.moveTo(x+s*20,-110-M.brow*7-shock*14-M.ang*4);g.lineTo(x-s*16,-108-M.brow*7-shock*18+M.ang*9)},'#241c1e',8)}
  St(()=>{g.moveTo(-3,-66);g.lineTo(-8,-50);g.lineTo(3,-48)},'rgba(110,60,40,.5)',4);
  if(shock)S(()=>el(0,-26,13,16),'#5b1f22',0);else if(m>.12)S(()=>el(0,-29,15,3+m*14),'#5b1f22',0);else St(()=>{g.moveTo(-17,-28-M.smile*3);g.quadraticCurveTo(0,-28+M.smile*13,17,-28-M.smile*3)},'#7a3a30',5);
  for(let i=0;i<14;i++)S(()=>el(-46+rnd(i)*92,-16+rnd(i+9)*20,1.6,1.6),'rgba(40,25,20,.6)',0);
  St(()=>g.arc(0,-96,98,Math.PI*1.08,Math.PI*1.92),'#111',9);S(()=>rr(-112,-116,24,54,10),'#111',.3);S(()=>rr(88,-116,24,54,10),'#111',.3);
  const hand=(x,y,r=0)=>at(x,y,()=>{for(let i=0;i<4;i++)S(()=>rr(-30+i*15,-62,13,48,6),'#d9a076',.2);S(()=>rr(-32,-28,64,54,20),'#d9a076',.4)},r);
  if(hands)for(const s of[-1,1]){St(()=>{g.moveTo(s*150,120);g.quadraticCurveTo(s*232,150,s*205,lerp(260,-20,hands))},'#35323d',54);hand(s*205,lerp(270,-52,hands),s*.12)}
  else{if(binder)at(-150,210,()=>{S(()=>poly([[-120,-90],[0,-76],[0,96],[-120,80]]),C.paper);S(()=>poly([[120,-90],[0,-76],[0,96],[120,80]]),'#f1e6cc');for(let i=0;i<7;i++){St(()=>{g.moveTo(-104,-62+i*20);g.lineTo(-18-rnd(i)*24,-52+i*20)},'#6b6470',4);St(()=>{g.moveTo(18,-52+i*20);g.lineTo(104-rnd(i+20)*30,-62+i*20)},i===2?C.red:'#6b6470',i===2?7:4)}S(()=>el(-70,92,26,20),'#d9a076',.4)},-.08);
    if(phone){St(()=>{g.moveTo(150,130);g.quadraticCurveTo(236,120,136,-14)},'#35323d',54);at(118,-70,()=>{S(()=>rr(-24,-70,48,124,10),'#e9edf0');S(()=>rr(-18,-62,36,106,5),'#8fc1d6',0);S(()=>el(4,34,32,28),'#d9a076',.6);for(let i=0;i<4;i++)S(()=>rr(-28,6+i*15,34,14,7),i%2?'#d9a076':'#cf946a',.25)},.14)}
    else if(mk){at(178,250,()=>{mask2(mk,0,.72)},.35);St(()=>{g.moveTo(150,130);g.quadraticCurveTo(226,240,158,344)},'#35323d',52);S(()=>el(150,352,32,27),'#d9a076',.5)}}}
const legs=()=>{S(()=>rr(-120,350,110,210,10),'#1d1b22');S(()=>rr(10,350,110,210,10),'#1d1b22')};
const gBase=()=>{S(()=>{g.moveTo(-170,310);g.lineTo(170,310);g.lineTo(196,430);g.lineTo(-196,430);g.closePath()},'#3d3350');for(const s of[-1,1])S(()=>rr(s*70-46,424,92,34,16),'#8a3b2c',.6)};
