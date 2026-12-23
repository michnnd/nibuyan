'use strict';
let TL,E_,GR=[];
const q12=t=>Math.floor(t*12)/12;
const env=(id,t)=>{const v=TL.v[id];if(!v)return 0;const i=Math.floor((t-v.t)*30);return i>=0&&i<v.env.length?v.env[i]:0};
const cam=(x,y,z,r=0)=>{g.translate(W/2,H/2);g.rotate(r);g.scale(z,z);g.translate(-x,-y)};
const vign=(k=.42)=>{const gr=g.createRadialGradient(W/2,H/2,420,W/2,H/2,1180);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,`rgba(8,4,12,${k})`);g.fillStyle=gr;g.fillRect(0,0,W,H)};
const spot=(x,y,r,a,c='255,226,170')=>{g.save();g.globalCompositeOperation='screen';const gr=g.createRadialGradient(x,y,10,x,y,r);gr.addColorStop(0,`rgba(${c},${a})`);gr.addColorStop(1,`rgba(${c},0)`);g.fillStyle=gr;g.fillRect(-600,-500,W+1200,H+1000);g.restore()};
const shake=(t,s,p)=>{const u=t-s;return u>0&&u<.5?p*(1-u*2)*Math.sin(u*70):0};
const drop=(t,s,px,py,dir,fn)=>{const u=t-s;if(u<=0)return fn();if(u>1.6)return;g.save();g.translate(px,py+900*u*u);g.rotate(dir*u*1.5);g.translate(-px,-py);fn();g.restore()};
const VIC={1:'uncle1',2:'office_man',3:'student_boy',4:'office_w4',5:'student_girl',6:'office_w6',7:'vendor',8:'mother',9:'student_boy',10:'uncle10'};
const SETK={1:'living2',2:'office',3:'dorm',4:'living',5:'bus_stop',6:'office',7:'stall',8:'kitchen',9:'dorm',10:'living2'};
const CALL=[1,3,8,10];const HUE=['#8d2a26','#2f6b6a','#7a4a1f','#3a4a8a','#8a3f5a','#5a3f86','#6b5a2a','#1f4f6a','#8a4a20','#4d5a2a','#3b3140'];
const MO={happy:{smile:.95,brow:.35,ang:0},neutral:{smile:.25,brow:0,ang:0},surprised:{smile:.1,brow:1.3,ang:-.2},worried:{smile:-.5,brow:.3,ang:-1.1},firm:{smile:.05,brow:-.2,ang:.8},sad:{smile:-.8,brow:.1,ang:-1.2}};
// the man without a mask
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
const clap=(a)=>{S(()=>rr(-90,-44,180,120,8),C.ink);T('卡！',0,22,70,C.cream);at(-90,-44,()=>{S(()=>rr(0,-34,180,30,5),C.cream);for(let i=0;i<5;i++)S(()=>poly([[10+i*36,-34],[28+i*36,-34],[18+i*36,-4],[0+i*36,-4]]),C.ink,0)},-a)};
// where are we? the timeline is a list of items; the state is everything that already happened
function state(t){const s={i:0,phase:'pre',mask:null,mt:-9,step:null,cutT:1e9,fallT:1e9};const I=TL.items;for(let i=0;i<I.length;i++){const b=I[i];if(t<b.t0)break;s.i=i;if(b.k==='say'&&b.who==='mask'&&s.mask!==b.mask){s.prev=s.mask;s.mask=b.mask;s.mt=b.t0-.35}if(b.step)s.step={...b.step,t:b.t0+.1};if(b.k==='cut'){s.phase='cut';s.cutT=b.t0}if(b.k==='fall'){s.phase='fall';s.fallT=b.t0}}
  const n=I[s.i+1];if(n&&n.k==='say'&&n.who==='mask'&&n.mask!==s.mask&&t>n.t0-.35){s.prev=s.mask;s.mask=n.mask;s.mt=n.t0-.35}return s}
const CAMS=(b,ph)=>{if(b.k==='fall')return[960,540,1];if(b.k==='cut')return[960,540,1.04];if(b.who==='mask')return[1020,480,1.2];if(b.who==='victim')return ph==='pre'?[790,535,1.5]:[800,540,1.36];if(b.who==='granny')return ph==='fall'?[1130,560,1.24]:[1150,560,1.28];if(b.who==='staff')return[960,540,1.3];return[960,540,1.1]};
function walls(t,s,F){const st=SETS[E_.setk],mode=E_.n%4,u=t-F-.95,w=st.wall,px=st.px;if(u<=0)w();
  else if(mode===1){const k=bounce(clamp(u/.95));if(k<1){g.save();g.translate(960,805);g.scale(1+k*.12,Math.max(.012,Math.cos(k*Math.PI/2)));g.translate(-960,-805);w();g.restore()}}
  else if(mode===2){for(const d of[-1,1]){const k=inn(clamp(u/1.2));if(k<1){g.save();g.translate(960+d*620,805);g.rotate(d*k*1.65);g.translate(-960-d*620,-805);g.beginPath();g.rect(d<0?-200:960,-200,1160,1100);g.clip();w();g.restore()}}}
  else if(mode===3){const k=u<.5?-.05*Math.sin(u*Math.PI/.5):inn(clamp((u-.5)/.8));if(k<1){g.save();g.translate(0,-k*1150);St(()=>{g.moveTo(520,-1400);g.lineTo(520,112);g.moveTo(1400,-1400);g.lineTo(1400,112)},'#e9dcc0',5);w();g.restore()}}
  else{const k=clamp(u/1.25),x=k*k*2100;if(k<1){g.save();g.translate(x,0);g.rotate(-.05*Math.sin(k*20)*(1-k));w();g.restore()}}
  st.props.forEach((f,i)=>drop(t,F+.12+i*.4,px[i][0],px[i][1],i?.7:-1,f))}
function stage(t,s,b){const q=q12(t),v=PEOPLE[E_.vk],F=s.fallT,cut=s.cutT,ph=s.phase,M=b.who==='victim'?MO[b.mood]:s.vm,blink=(q%3.3<.09||Math.abs(q%5.1-2)<.05)?1:0;
  backdropBlack();planks();const f=t-F;if(ph==='fall'&&f>1.6)spot(960,400,760,.34*seg(f,1.6,2.1));
  // he waits behind the wall
  const early=TL.early; // episode ten: he walks out himself
  const eo=early?ease(seg(t,early-.1,early+.7)):0;
  const sf=ease(seg(f,2.05,2.55));if(ph==='fall'&&!early&&f>.9)at(975,lerp(323,410,sf),()=>{legs();staff({shock:f>1.5&&f<TL.shockEnd-F?1:0,hands:f>1.7&&f<TL.shockEnd-F?ease(seg(f,1.7,2)):0,mood:b.who==='staff'?b.mood:s.sm,m:env(b.id,t)*(b.who==='staff'),mk:s.mask,look:b.who==='victim'?[-1,.1]:b.who==='granny'?[1,.1]:[0,0],binder:1,blink:blink&&f>3,phone:b.who==='staff'&&b.phone})},.006*Math.sin(q*1.7),lerp(.86,.9,sf));
  walls(t,s,F);
  // hanging mask disc, hoisted away on "cut"
  if(s.mask||s.phase!=='pre'){const y=ph==='pre'?lerp(-420,404,back(seg(t,TL.firstMask-.45,TL.firstMask+.05))):lerp(404,-420,inn(seg(t,cut,cut+.5)));const fl=clamp((t-s.mt)/.45)*Math.PI,k=fl<Math.PI/2&&s.prev?s.prev:s.mask;if(y>-400&&s.mask)at(1290,y+5*Math.sin(q*1.7),()=>disc2(k,b.who==='mask'?env(b.id,t):0,s.prev?fl:0,q),.012*Math.sin(q*1.3))}
  if(early&&eo>0)at(lerp(1000,990,eo),lerp(520,410,eo),()=>{legs();staff({mood:b.who==='staff'?b.mood:ph==='fall'&&b.who!=='staff'?'worried':'sad',m:b.who==='staff'?env(b.id,t):0,mk:b.phone?0:s.mask,look:[-.8,.1],binder:!(ph==='fall'),blink,phone:b.who==='staff'&&b.phone,shock:0})},0,.9*(.96+.04*eo));
  // victim
  const mo=b.who==='victim'?env(b.id,t):0,call=E_.call&&ph==='pre'&&!(b.nophone),lk=b.who==='mask'?(call?[.8,-.1]:[.5,.8]):b.who==='granny'?[1,0]:b.who==='staff'?[1,-.1]:ph==='pre'&&!call?[.3,.6]:ph==='pre'?[.5,.2]:[1,0];
  const P=()=>person(v,{...M,look:lk,blink,mouth:mo,phone:call?1:b.vphone?1:0,hold:call?0:['office','dorm','stall','kitchen'].includes(E_.setk)?1.75:1,tilt:.03*Math.sin(q*1.4)+(M.ang<-.5?.05:0)});
  const fr=FRONT[E_.setk]||'arm';
  if(fr==='arm'){at(650,560,chair);at(650,578+3*Math.sin(q*2.1),P);at(650,560,chairArms)}else{at(650,578+3*Math.sin(q*2.1),P);fr()}
  // Granny Lin enters
  if(ph!=='pre'){const u=seg(t,cut,cut+.42),k=back(u),md=E_.n%3,gx=1345+(md===0?(1-k)*760:0),gy=505+(md===1?(1-k)*800:md===2?-(1-k)*980:0);if(md===2&&t<cut+1.1){const a=1-seg(t,cut+.75,cut+1.1);g.save();g.globalAlpha=a;St(()=>{g.moveTo(gx-90,-600);g.lineTo(gx-90,gy);g.moveTo(gx+90,-600);g.lineTo(gx+90,gy)},'#e9dcc0',4);g.restore()}
    const gm=b.who==='granny'?MO[b.mood]:ph==='fall'?MO.neutral:MO.firm;at(gx,gy+3*Math.sin(q*1.9),()=>{gBase();granny({phone:0,blink,smile:gm.smile,brow:gm.ang>0?-.45:gm.brow*.4,mouth:b.who==='granny'?env(b.id,t)*1.1:0,look:b.who==='staff'?[-1,-.1]:b.who==='granny'&&ph==='fall'?[-.8,-.1]:[-.9,.1],tilt:.02*Math.sin(q*1.6)});
      const cl=t-cut,ca=cl<.3?.6:cl<.42?.6*(1-(cl-.3)/.12):0;if(t<s.clapEnd)at(-150,230,()=>clap(ca),-.12)},0,.9)}
  if(ph==='fall'&&f>1.5&&f<3.4){const a=1-seg(f,1.9,3.4);for(let i=0;i<34;i++){const u=f-1.6,sp=60+rnd(i)*240;if(u>0)S(()=>el(340+rnd(i+7)*1240,800-u*sp*.7+u*u*30,16+u*46*rnd(i+3),12+u*34*rnd(i+3)),`rgba(214,190,160,${.17*a})`,0)}}
  curtains(E_.curt)}
function chatView(t,b){const u=t-b.t0,q=q12(t),d=b.t1-b.t0,v=PEOPLE[E_.vk];const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,HUE[E_.n]);gr.addColorStop(1,'#1d141c');g.fillStyle=gr;g.fillRect(0,0,W,H);for(let i=0;i<18;i++)at(W/2+260,H/2,()=>S(()=>poly([[0,0],[1700,-100],[1700,100]]),'rgba(255,220,170,.055)',0),i*TAU/18+t*.1);
  const pk=b.mask,sw=q*.9;at(1590+40*Math.sin(sw),560+24*Math.cos(sw*1.3),()=>mask2(pk,env(b.id,t),1.22),.16+.05*Math.sin(q*2)); // the mask peeks out from behind the phone
  at(1190,lerp(1500,520,back(seg(u,0,.45))),()=>{S(()=>rr(-300,-470,600,960,58),C.ink,2);S(()=>rr(-276,-446,552,912,40),'#b9cbd9',0);S(()=>g.roundRect(-276,-446,552,100,[40,40,0,0]),'#2b3a4e',0);T(b.title,0,-394,42,'#fff');
    let y=-318;b.msgs.forEach((m,i)=>{const k=back(seg(u,.35+i*Math.min(1.15,d/(b.msgs.length+.6)),.65+i*Math.min(1.15,d/(b.msgs.length+.6))));const me=m[0]==='me',w=Math.min(420,m[1].length*44+48),x=me?256-w:-176;if(k>.01){at(me?256:-176,y+44,()=>{S(()=>rr(me?-w:0,-44,w,88,24),me?'#9ade7a':'#fff',.5);T(m[1],me?-w/2:w/2,1,42,C.ink)},0,k);if(!me)at(-226,y+44,()=>{S(()=>el(0,0,38,38),LABEL[pk][2],.3);g.save();g.beginPath();el(0,0,38,38);g.clip();mask2(pk,0,.26);g.restore()},0,k)}y+=134});
    if(E_.n===1)for(let i=0;i<4;i++){const k=back(seg(u,3+i*.35,3.25+i*.35));at(-176+i*112,110,()=>{S(()=>el(40,20,44,44),'#fff',.4);T('讚',40,21,44,C.red)},0,Math.max(.01,k))}},-.035);
  at(480,640,()=>person(v,{...MO[b.vmood||'surprised'],look:[.8,.5],hold:1,blink:q%3<.1?1:0,tilt:.03}),0,1.35)}
function backView(t,b){const u=t-b.t0,q=q12(t);cam(960,550,lerp(1.16,1.05,ease(seg(u,0,3))));g.fillStyle='#1b1620';g.fillRect(-400,-300,W+800,H+600);for(let r=0;r<11;r++)for(let c=0;c<16;c++)S(()=>rr(-120+c*150+(r%2)*75,-60+r*80,142,72,4),['#2c2430','#2a222e','#302734'][(r*7+c*3)%3],0);planks(860);
  spot(560,500,560,E_.n>6?.28:.42);S(()=>rr(-200,40,760,850,4),'#b98c58',2);for(const x of[-60,180,420])S(()=>g.rect(x,40,34,850),'#8e6538',.5);for(const y of[140,460,780])S(()=>g.rect(-200,y,760,34),'#8e6538',.5);S(()=>poly([[200,170],[232,170],[470,770],[438,770]]),'#8e6538',.5);S(()=>poly([[520,600],[720,892],[688,892],[520,650]]),'#7a552e',.7);
  T('後台',290,310,92,'rgba(80,48,24,.75)');at(300,610,()=>{S(()=>rr(-120,-90,240,190,4),C.paper,.7);T('已演場次',0,-54,38,C.ink);for(let i=0;i<E_.n;i++){const c=Math.floor(i/5),k=i%5,x=-84+c*96+k*15;St(()=>{if(k<4){g.moveTo(x,-14);g.lineTo(x,60)}else{g.moveTo(x-66,54);g.lineTo(x+4,-8)}},C.red,6)}},.03);
  St(()=>{g.moveTo(1330,140);g.lineTo(1890,140)},'#8e6538',22);const K=Object.keys(FACE);for(let i=0;i<3;i++)at(1420+i*190,320,()=>mask2(K[(E_.n+i*3+1)%10],0,.6),.05*Math.sin(q*1.1+i));
  S(()=>rr(1380,700,330,190,6),'#7a552e');S(()=>rr(1394,714,302,162,4),'#8e6538',0);T('道具',1545,800,60,'rgba(60,34,16,.7)');at(1480,700,()=>{S(()=>poly([[-46,-80],[46,-80],[34,0],[-34,0]]),'#f3ead6',.5);S(()=>poly([[-43,-58],[43,-58],[38,-26],[-38,-26]]),C.red,0);T('泡麵',0,-41,28,'#fff')});
  at(960,470,()=>staff({mood:b.mood,m:env(b.id,t),phone:b.phone,mk:0,binder:1,look:b.phone?[.4,.3]:[-.7,.6],blink:q%2.9<.12?1:0}),.012*Math.sin(q*2),1.02)}
function capt(zh,en){const gr=g.createLinearGradient(0,850,0,H);gr.addColorStop(0,'rgba(10,6,12,0)');gr.addColorStop(1,'rgba(10,6,12,.8)');g.fillStyle=gr;g.fillRect(0,850,W,230);T(zh,W/2,958,56,'#fff',{o:'rgba(18,10,20,.92)',ow:12});T(en,W/2,1024,32,'#ffe9b8',{f:EN,w:600,o:'rgba(18,10,20,.92)',ow:9})}
const fit=(s,z,max,f=ZH,w=700)=>{g.save();g.font=`${w} ${z}px ${f}`;const m=g.measureText(s).width;g.restore();return m>max?z*max/m:z};
function frame(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.fillStyle='#0d090e';g.fillRect(0,0,W,H);const I=TL.items,s=state(t),b=I[s.i],q=q12(t);
  // carry moods over from the last time each person spoke
  s.vm=MO.neutral;s.sm='worried';for(let i=0;i<=s.i;i++){if(I[i].who==='victim')s.vm=MO[I[i].mood];if(I[i].who==='staff')s.sm=I[i].mood}s.clapEnd=s.cutT+((I.find((x,i)=>i>I.findIndex(y=>y.k==='cut')&&x.who==='granny')||{t1:0}).t1-s.cutT);
  E_.curt=1;g.save();
  if(b.k==='title'){const u=t-b.t0;backdropBlack();planks();spot(960,460,820,.4);curtains(.12+.88*inn(seg(u,b.t1-b.t0-.55,b.t1-b.t0+.1)));const a=1-inn(seg(u,b.t1-b.t0-.5,b.t1-b.t0-.05));
    at(960,lerp(1700,520,out(seg(u,.05,.6)))+(1-a)*1100,()=>{S(()=>rr(-318,-400,660,820,6),'#d9c39a',1.6);S(()=>rr(-330,-410,660,820,6),C.paper,1.4);S(()=>g.rect(-330,-410,54,820),C.red,0);for(let i=0;i<9;i++)S(()=>el(-303,-360+i*90,7,7),C.cream,0);
      T('詐騙劇本',28,-282,104,C.ink);T('THE SCAM SCRIPTS',28,-206,30,'#8a7f86',{f:EN,w:700,ls:4});St(()=>{g.moveTo(-220,-168);g.lineTo(280,-168)},C.red,4);
      const z=fit(E_.title,116,520);T(E_.title,28,-82,z,C.red);T(E_.title_en,28,2,fit(E_.title_en,42,520,EN,700),C.ink,{f:EN,w:700});at(20,236,()=>mask2(E_.k0,.25*Math.abs(Math.sin(q*3)),.86),.04*Math.sin(q*2));
      const st=seg(u,.75,.95);if(st>0)at(232,320,()=>{g.globalAlpha=.9;St(()=>el(0,0,82,82),C.red,9);T('第'+'一二三四五六七八九十'[E_.n-1]+'本',0,0,46,C.red)},-.2,lerp(2.2,1,out(st)))},-.02+shake(t,b.t0+.93,.01))}
  else if(b.k==='chat')chatView(t,b);
  else if(b.k==='backstage')backView(t,b);
  else if(b.k==='rule'){const u=t-b.t0;backdropBlack();planks();spot(960,420,900,.42);cam(960,540,lerp(1,1.03,seg(u,0,5)));at(960,430+2*Math.sin(q*2),()=>granny({phone:0,blink:q%3<.1?1:0,look:[0,0],smile:.35,brow:-.2,mouth:env(b.id,t),tilt:.02*Math.sin(q*1.6)}),0,1.22);
    const p=back(seg(u,.1,.5));at(960,790,()=>{S(()=>rr(-640,-170,1280,340,8),C.card,1.6);S(()=>rr(-622,-152,1244,304,4),C.paper,0);g.save();g.scale(1,Math.max(.03,p));T(E_.rule,0,-34,fit(E_.rule,82,1130),C.red);T(E_.rule_en,0,72,fit(E_.rule_en,40,1130,EN,600),'#6a5e66',{f:EN,w:600});g.restore();for(const h of[-1,1]){S(()=>el(h*646,20,38,46),C.skin);for(let i=0;i<4;i++)S(()=>rr(h*646-(h>0?46:0),-18+i*20,46,18,9),i%2?C.skin:'#edbd94',.3)}},.008*Math.sin(q*2.4));curtains(1)}
  else if(b.k==='hook'){const u=t-b.t0,c=ease(seg(u,0,.7));backdropBlack();planks();spot(960,420,900,.42*(1-c));curtains(1-c);const f=seg(u,.6,1);g.globalAlpha=f;const last=E_.n===10;
    if(last){const [a1,a2]=['劇本還會再來。','你不演，戲就演不下去。'];T(a1,W/2,400,92,'#fff3d2',{o:'rgba(60,10,12,.9)',ow:14});g.globalAlpha=seg(u,2,2.4);T(a2,W/2,530,118,C.gold,{o:'rgba(60,10,12,.95)',ow:18})}
    else at(960,470,()=>{T(E_.hook,0,-10,fit(E_.hook,86,1500),'#fff3d2',{o:'rgba(60,10,12,.9)',ow:14})});
    T(E_.hook_en,W/2,last?640:570,fit(E_.hook_en,42,1500,EN,600),C.paper,{f:EN,w:600,o:'rgba(60,10,12,.8)',ow:9});g.globalAlpha=seg(u,1.4,1.9);
    T(last?'被騙或有疑問，請打 165 反詐騙專線':'有疑問，打 165 反詐騙專線',W/2,last?750:700,46,'#ffe2a0',{o:'rgba(50,8,10,.8)',ow:9});
    T(`《詐騙劇本》 ${E_.n}/10　${last?'全劇終':'待續'}　故事、繪圖程式、配樂：Claude（Anthropic）　語音：Kokoro TTS　字型：霞鶩文楷、Noto Sans TC`,W/2,836,26,C.paper,{f:EN,w:500,o:'rgba(50,8,10,.8)',ow:7});T('本劇為虛構，人物與情節均為創作',W/2,882,24,'#e2cfae',{f:EN,w:500,o:'rgba(50,8,10,.8)',ow:7});g.globalAlpha=1}
  else{ // on stage
    const pb=I[Math.max(0,s.i-1)],on=x=>x&&['say','cut','fall'].includes(x.k),c1=CAMS(b,s.phase),same=on(pb),pph=s.phase==='cut'&&b.k==='cut'?'pre':s.phase==='fall'&&b.k==='fall'?'cut':s.phase,c0=same?CAMS(pb,pph):c1,k=ease(seg(t,b.t0-.05,b.t0+(b.k==='cut'?.18:.6))),z=1+.03*seg(t,b.t0,b.t1),F=s.fallT;
    const j=shake(t,s.cutT+.42,9)+shake(t,F+1.75,14);cam(lerp(c0[0],c1[0],k)+j,lerp(c0[1],c1[1],k)+j*.7,lerp(c0[2],c1[2],k)*z,.0025*Math.sin(t*.7));stage(t,s,b)}
  g.restore();
  // CUT! stamp
  const cu=t-s.cutT;if(cu>.3&&cu<1.15){const a=1-seg(cu,.95,1.15),p=out(seg(cu,.3,.46));g.save();g.globalAlpha=a;if(cu<.4){g.fillStyle='rgba(255,244,214,.55)';g.fillRect(0,0,W,H)}at(760,430,()=>{T('卡！',0,0,430,C.gold,{o:'#6f1d1f',ow:44});T('CUT!',10,270,96,'#fff',{f:EN,w:900,o:'#6f1d1f',ow:22})},-.09,lerp(1.9,1,p));g.restore()}
  if(s.step&&s.phase==='pre'&&['say','chat'].includes(b.k)){const n=I.find((x,i)=>i>s.i&&x.k==='cut'),u=t-s.step.t,go=n?1-seg(t,n.t0-.35,n.t0):1;at(b.k==='chat'?250:255,206,()=>stepCard(s.step.n,s.step.zh,s.step.en,Math.min(seg(u,0,.55),go),q),0,s.step.en.length>7?1.12:1.05)}
  vign();if(b.zh&&b.k!=='rule'&&b.k!=='hook'&&t<b.v1+.25)capt(b.zh,b.en);
  if(t<.3){g.fillStyle=`rgba(5,3,6,${1-t/.3})`;g.fillRect(0,0,W,H)}if(t>TL.end-.6){g.fillStyle=`rgba(5,3,6,${seg(t,TL.end-.6,TL.end-.05)})`;g.fillRect(0,0,W,H)}
  g.save();g.globalCompositeOperation='overlay';g.globalAlpha=.2;g.drawImage(GR[0],0,0,W,H);g.restore()}
async function boot(tl){TL=tl;E_=tl.ep;E_.vk=VIC[E_.n];E_.setk=SETK[E_.n];E_.call=CALL.includes(E_.n);const I=tl.items;E_.k0=I.filter(b=>b.mask).pop().mask;TL.firstMask=(I.find(b=>b.k==='say'&&b.who==='mask')||{t0:1e9}).t0;const ci=I.findIndex(b=>b.k==='cut'),fi=I.findIndex(b=>b.k==='fall'),se=I.findIndex((b,i)=>i>ci&&i<fi&&b.who==='staff');TL.early=se>0?I[se].t0:0;TL.shockEnd=I[fi].t1-.1;
  await Promise.all(['64px "WenKai"','700 64px "NotoTC"'].map(f=>document.fonts.load(f,'她演165')));const c=document.getElementById('c');g=c.getContext('2d');const n=document.createElement('canvas');n.width=960;n.height=540;const x=n.getContext('2d'),d=x.createImageData(960,540);let s=1;for(let i=0;i<d.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const v=128+((s>>16)%64-32)+(Math.sin((i/4%960)*.9)+Math.sin((i/3840|0)*.35))*4;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);GR=[n]}
window.shot=(t,q=.93)=>{frame(t);return document.getElementById('c').toDataURL('image/jpeg',q)};
