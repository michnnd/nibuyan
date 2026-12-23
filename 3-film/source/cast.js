'use strict';
// people, masks and sets for the series
let person;const PEOPLE={
 uncle1:{skin:'#eab98f',sk2:'#cf976b',hair:'#b9b4b2',style:'bald',shirt:'#5d7f8c',shirt2:'#cfdfe2',collar:'polo',glasses:0,brow:'#8d8785',old:1},
 uncle10:{skin:'#e2ad82',sk2:'#c48c62',hair:'#dedad7',style:'cap',shirt:'#6e7d4f',shirt2:'#55613c',collar:'vest',glasses:1,brow:'#b9b4b2',old:1,cap:'#8b5a3a'},
 office_man:{skin:'#efc29a',sk2:'#d7a177',hair:'#2a2426',style:'short',shirt:'#e9eef2',shirt2:'#c9d3da',collar:'tie',tie:'#a8322a',glasses:1,brow:'#2a2426'},
 student_boy:{skin:'#edbd92',sk2:'#d29b70',hair:'#3a2b26',style:'mop',shirt:'#e0a13c',shirt2:'#b97d24',collar:'hood',brow:'#3a2b26'},
 office_w4:{skin:'#f5cfae',sk2:'#e0ab85',hair:'#4a2f28',style:'bob',shirt:'#3f7f78',shirt2:'#2f625d',collar:'blouse',brow:'#4a2f28',lip:'#c4574e'},
 office_w6:{skin:'#f1c6a2',sk2:'#dba27c',hair:'#231d22',style:'pony',shirt:'#c86b7a',shirt2:'#a45060',collar:'blouse',glasses:1,brow:'#231d22',lip:'#c4574e'},
 student_girl:{skin:'#f6d2b3',sk2:'#e3b08b',hair:'#5a3a2c',style:'long',shirt:'#8fb7d9',shirt2:'#6d97bb',collar:'hood',brow:'#5a3a2c',lip:'#d2685f'},
 vendor:{skin:'#e9b78d',sk2:'#cf9468',hair:'#3a3032',style:'scarf',shirt:'#e7dcc0',shirt2:'#c5402f',collar:'apron',brow:'#3a3032',lip:'#b94f45',old:.5},
 mother:{skin:'#f0c39c',sk2:'#d9a27a',hair:'#4b3431',style:'perm',shirt:'#d98a4e',shirt2:'#b56c34',collar:'apron2',brow:'#4b3431',lip:'#c4574e',old:.4}};
person=function(p,o={}){
  const {look=[0,0],blink=0,brow=0,ang=0,mouth=0,smile=0,phone=0,hold=0,tilt=0}=o;
  if(p.style==='long')S(()=>{g.moveTo(-112,-120);g.bezierCurveTo(-150,60,-130,150,-96,170);g.lineTo(96,170);g.bezierCurveTo(130,150,150,60,112,-120);g.closePath()},p.hair,.5);
  if(p.style==='pony')S(()=>{g.moveTo(60,-170);g.bezierCurveTo(190,-190,190,-20,140,70);g.bezierCurveTo(140,-20,120,-80,60,-110);g.closePath()},p.hair,.5);
  const body=()=>{g.moveTo(-66,18);g.bezierCurveTo(-146,28,-172,110,-178,330);g.lineTo(178,330);g.bezierCurveTo(172,110,146,28,66,18);g.closePath()};
  S(body,p.shirt);g.save();g.beginPath();body();g.clip();
  if(p.collar==='polo'){for(let i=0;i<5;i++)S(()=>g.rect(-180,70+i*58,360,20),p.shirt2,0)}
  if(p.collar==='vest'){S(()=>g.rect(-52,0,104,340),'#efe6d2',0);for(let i=0;i<4;i++)St(()=>{g.moveTo(-52,60+i*70);g.lineTo(52,60+i*70)},'#d8c8a4',5);S(()=>rr(-150,170,74,64,6),p.shirt2,.3);S(()=>rr(76,170,74,64,6),p.shirt2,.3)}
  if(p.collar==='tie'){St(()=>{g.moveTo(0,40);g.lineTo(0,330)},p.shirt2,4)}
  if(p.collar==='hood'){S(()=>rr(-90,190,180,110,24),p.shirt2,.3)}
  if(p.collar==='apron'){S(()=>rr(-100,96,200,260,16),p.shirt2,.4);St(()=>{g.moveTo(-90,100);g.lineTo(-44,18);g.moveTo(90,100);g.lineTo(44,18)},p.shirt2,16);T('豆花',0,170,58,C.cream)}
  if(p.collar==='apron2'){S(()=>rr(-104,90,208,260,20),'#f3ead6',.4);St(()=>{g.moveTo(-92,96);g.lineTo(-44,18);g.moveTo(92,96);g.lineTo(44,18)},'#f3ead6',15);for(let i=0;i<9;i++)S(()=>el(-70+(i%3)*70,130+Math.floor(i/3)*66,9,9),'#e2a24a',0)}
  g.restore();
  if(p.collar==='polo'||p.collar==='vest'||p.collar==='blouse')S(()=>poly([[-46,14],[0,70],[46,14],[30,0],[-30,0]]),p.collar==='blouse'?'#fff7ea':p.shirt2,.4);
  if(p.collar==='tie'){S(()=>poly([[-46,14],[0,58],[46,14],[30,0],[-30,0]]),'#fff',.4);S(()=>poly([[-13,46],[13,46],[20,190],[0,216],[-20,190]]),p.tie,.4)}
  if(p.collar==='hood'){S(()=>{g.moveTo(-84,26);g.quadraticCurveTo(0,104,84,26);g.quadraticCurveTo(0,60,-84,26)},p.shirt2,.4);St(()=>{g.moveTo(-26,64);g.lineTo(-28,130);g.moveTo(26,64);g.lineTo(28,120)},'#fff3dd',6)}
  S(()=>rr(-27,-34,54,62,20),p.sk2,0);
  at(0,-30,()=>{
    if(p.style==='perm')for(let i=0;i<13;i++){const a=Math.PI*.86+i*Math.PI*1.28/12;S(()=>el(112*Math.cos(a),-84+104*Math.sin(a),42,42),p.hair,.3)}
    else if(p.style==='bald')for(const s of[-1,1])S(()=>el(s*98,-74,26,50),p.hair,.3);
    else if(p.style!=='cap')S(()=>el(0,-88,113,p.style==='bob'?112:106),p.hair);
    if(p.style==='bob')for(const s of[-1,1])S(()=>rr(s*92-34,-100,68,136,30),p.hair,.3);
    for(const s of[-1,1])S(()=>el(s*102,-60,19,27),p.sk2,.4);
    S(()=>{g.moveTo(-98,-86);g.bezierCurveTo(-102,8,-52,42,0,42);g.bezierCurveTo(52,42,102,8,98,-86);g.bezierCurveTo(84,-172,-84,-172,-98,-86)},p.skin,.4);
    const hp={short:()=>{g.moveTo(-106,-70);g.bezierCurveTo(-122,-190,-40,-204,14,-196);g.bezierCurveTo(96,-196,124,-140,106,-70);g.bezierCurveTo(98,-110,84,-126,50,-128);g.bezierCurveTo(0,-122,-40,-146,-62,-134);g.bezierCurveTo(-88,-122,-96,-100,-106,-70)},
     mop:()=>{g.moveTo(-108,-60);g.bezierCurveTo(-134,-190,-40,-214,20,-202);g.bezierCurveTo(110,-196,130,-130,108,-60);g.lineTo(92,-98);g.lineTo(70,-86);g.lineTo(52,-114);g.lineTo(20,-90);g.lineTo(-4,-118);g.lineTo(-38,-90);g.lineTo(-60,-114);g.lineTo(-84,-82);g.closePath()},
     bob:()=>{g.moveTo(-110,-40);g.bezierCurveTo(-126,-180,-50,-204,0,-200);g.bezierCurveTo(60,-204,126,-176,110,-40);g.bezierCurveTo(104,-90,84,-112,40,-112);g.lineTo(-60,-112);g.bezierCurveTo(-90,-108,-104,-90,-110,-40)},
     pony:()=>{g.moveTo(-106,-64);g.bezierCurveTo(-120,-190,-30,-204,20,-198);g.bezierCurveTo(100,-190,120,-130,106,-64);g.bezierCurveTo(90,-120,40,-150,-20,-150);g.bezierCurveTo(-60,-140,-92,-110,-106,-64)},
     long:()=>{g.moveTo(-110,-30);g.bezierCurveTo(-128,-186,-50,-206,0,-202);g.bezierCurveTo(60,-206,128,-180,110,-30);g.bezierCurveTo(100,-104,60,-140,6,-166);g.bezierCurveTo(-50,-140,-98,-104,-110,-30)},
     perm:()=>{for(let i=0;i<7;i++){const a=Math.PI*1.12+i*Math.PI*.76/6;g.moveTo(92*Math.cos(a)+34,-84+84*Math.sin(a));el(92*Math.cos(a),-84+84*Math.sin(a),34,32)}}}[p.style==='bun'?'pony':p.style];
    if(hp)S(hp,p.hair,.45);
    if(p.style==='scarf'){S(()=>{g.moveTo(-108,-84);g.bezierCurveTo(-116,-196,-40,-206,0,-204);g.bezierCurveTo(50,-206,116,-190,108,-84);g.bezierCurveTo(70,-126,-70,-126,-108,-84)},'#c5402f',.5);for(let i=0;i<8;i++)S(()=>el(-80+i*23,-150+18*Math.abs(i-3.5)/2+(i%2)*20-10,6,6),C.cream,0);S(()=>poly([[96,-120],[150,-150],[140,-100],[160,-76],[100,-96]]),'#a8322a',.4)}
    if(p.style==='cap'){for(const s of[-1,1])S(()=>el(s*96,-74,22,40),p.hair,.2);S(()=>{g.moveTo(-106,-96);g.bezierCurveTo(-114,-196,-40,-200,0,-200);g.bezierCurveTo(40,-200,114,-196,106,-96);g.closePath()},p.cap,.5);S(()=>{g.moveTo(-104,-104);g.quadraticCurveTo(-20,-128,96,-104);g.quadraticCurveTo(140,-84,60,-84);g.quadraticCurveTo(-40,-96,-104,-104)},'#6e4329',.5)}
    if(p.style==='bald'){St(()=>{g.moveTo(-34,-146);g.quadraticCurveTo(0,-164,30,-150)},'rgba(255,255,255,.5)',7)}
    S(()=>el(-60,-14,20,12),'rgba(214,96,84,.28)',0);S(()=>el(60,-14,20,12),'rgba(214,96,84,.28)',0);
    for(const s of[-1,1]){const x=42*s;
      if(blink>.5)St(()=>{g.moveTo(x-15,-50);g.quadraticCurveTo(x,-42,x+15,-50)},C.ink,6);
      else{S(()=>el(x,-52,17,19),'#fff',0);S(()=>el(x+look[0]*8,-52+look[1]*8,9.5,10.5),C.ink,0);S(()=>el(x+look[0]*8+3,-56+look[1]*8,3,3),'#fff',0)}
      if(p.glasses)St(()=>rr(x-33,-82,66,56,p.old?28:12),p.old?'#5a4a3a':'#2b2530',6);
      St(()=>{const yo=-97-brow*9-ang*5,yi=-97-brow*9+ang*10;g.moveTo(x+s*22,yo);g.quadraticCurveTo(x,(yo+yi)/2-9,x-s*22,yi)},p.brow,p.lip?6:9)}
    if(p.glasses)St(()=>{g.moveTo(-9,-56);g.quadraticCurveTo(0,-61,9,-56)},p.old?'#5a4a3a':'#2b2530',6);
    St(()=>{g.moveTo(-5,-28);g.quadraticCurveTo(2,-16,9,-22)},p.sk2,5);
    if(p.old){St(()=>{g.moveTo(-36,0);g.quadraticCurveTo(-42,10,-36,20);g.moveTo(36,0);g.quadraticCurveTo(42,10,36,20)},p.sk2,3)}
    if(mouth>.12)S(()=>el(0,12,15+mouth*4,4+mouth*14),'#7d2a2a',0);else St(()=>{g.moveTo(-20,10-smile*4);g.quadraticCurveTo(0,10+smile*16-(smile<0?-4:0),20,10-smile*4)},p.lip||'#8d3d36',6);
  },tilt);
  const cell=(r)=>{S(()=>rr(-24,-66,48,122,10),C.ink);S(()=>rr(-19,-58,38,104,5),'#8fc1d6',0);S(()=>el(4,34,32,28),p.skin,.6);for(let i=0;i<4;i++)S(()=>rr(-28,6+i*15,34,14,7),i%2?p.skin:p.sk2,.25)};
  if(phone>0){const k=1-phone,hx=lerp(116,150,k),hy=lerp(-58,250,k);St(()=>{g.moveTo(134,112);g.quadraticCurveTo(230,lerp(124,230,k),hx+14,hy+56)},p.shirt,58);at(hx+8,hy,cell,.14)}
  else if(hold>0){St(()=>{g.moveTo(134,120);g.quadraticCurveTo(200,lerp(382,250,hold),96,lerp(372,238,hold))},p.shirt,58);at(84,lerp(330,196,hold),cell,-.16)}
}
const FACE={teacher:['#e9bd97','#5b5250'],courier:['#dba67d','#2a2426'],service:['#f3cda9','#6b3f2f'],lover:['#efc39c','#3b2a22'],relative:['#f0c49e','#2a2426'],boss_lady:['#f2cba8','#7b2f3b'],seller:['#e6b48a','#c98f3a'],landlord:['#e2ad82','#8d8785'],lawyer:['#efc7a4','#231d22'],recruiter:['#f4cfae','#b5653a'],police:['#dba67d','#2a2426'],prosecutor:['#efc7a4','#231d22'],health:['#f3cda9','#6b3f2f']};
function mask2(kind,m=0,s=1){
  const [face,hair]=FACE[kind],jaw=m*26,dk='rgba(90,40,20,.28)';g.save();g.scale(s,s);S(()=>rr(-9,60,18,330,6),'#b98a55');
  S(()=>{g.moveTo(-128,-60);g.bezierCurveTo(-140,-196,140,-196,128,-60);g.bezierCurveTo(130,70,70,132,0,132);g.bezierCurveTo(-70,132,-130,70,-128,-60)},'#fffaf0');
  const back_=()=>{g.moveTo(-98,20);g.lineTo(98,20);g.lineTo(90,60);g.bezierCurveTo(76,100,40,116,0,116);g.bezierCurveTo(-40,116,-76,100,-90,60);g.closePath()};S(back_,face,0);S(back_,dk,0);
  g.save();g.translate(0,jaw);S(()=>{g.moveTo(-92,42);g.bezierCurveTo(-76,104,-40,118,0,118);g.bezierCurveTo(40,118,76,104,92,42);g.closePath()},face,.5);St(()=>{g.moveTo(-32,52);g.quadraticCurveTo(0,58,32,52)},['service','boss_lady','recruiter'].includes(kind)?'#c03e46':'#8c3a34',9);g.restore();
  if(jaw>2)S(()=>rr(-34,40,68,jaw+10,6),'#5b1f22',0);
  S(()=>{g.moveTo(-104,-60);g.bezierCurveTo(-110,-150,110,-150,104,-60);g.lineTo(96,42);g.lineTo(-96,42);g.closePath()},face,.35);
  const smileEye=['lover','recruiter','teacher'].includes(kind);
  for(const x of[-42,42]){if(smileEye&&kind!=='teacher')St(()=>{g.moveTo(x-20,-26);g.quadraticCurveTo(x,-46,x+20,-26)},C.ink,8);else{S(()=>el(x,-32,20,14),'#fff',0);S(()=>el(x+3,-31,9,10),C.ink,0)}}
  St(()=>{g.moveTo(-2,-22);g.lineTo(-10,8);g.lineTo(4,10)},'rgba(120,60,40,.5)',5);
  const bw=(y1,y2,w=8)=>St(()=>{g.moveTo(-66,y1);g.lineTo(-20,y2);g.moveTo(20,y2);g.lineTo(66,y1)},hair,w);
  const cap=(c,c2,t)=>{S(()=>{g.moveTo(-122,-72);g.bezierCurveTo(-150,-176,-60,-192,0,-192);g.bezierCurveTo(60,-192,150,-176,122,-72);g.closePath()},c,.6);S(()=>{g.moveTo(-114,-82);g.quadraticCurveTo(0,-112,114,-82);g.quadraticCurveTo(0,-50,-114,-82)},c2,.5);T(t,0,-134,40,'#fff')};
  const shortH=(part=0)=>S(()=>{g.moveTo(-112,-36);g.bezierCurveTo(-140,-172,-40,-190,10,-182);g.bezierCurveTo(92,-186,138,-130,112,-36);g.bezierCurveTo(98,-96,70,-112,part?30:-20,-112);g.bezierCurveTo(-76,part?-92:-104,-96,-84,-112,-36)},hair,.5);
  if(kind==='teacher'){shortH();bw(-62,-66,9);St(()=>{el(-42,-32,32,28);g.moveTo(74,-32);el(42,-32,32,28);g.moveTo(-10,-34);g.lineTo(10,-34)},C.gold,6);St(()=>{g.moveTo(-30,28);g.quadraticCurveTo(0,14,30,28)},hair,12)}
  if(kind==='police'){cap('#23395d','#16253d','隊長');bw(-52,-62,11);St(()=>{g.moveTo(-26,30);g.quadraticCurveTo(0,22,26,30)},hair,9)}
  if(kind==='prosecutor'){cap('#2b2530','#1a161d','檢察官');bw(-66,-56,9);St(()=>{rr(-72,-54,60,44,6);rr(12,-54,60,44,6);g.moveTo(-12,-36);g.lineTo(12,-36)},'#7b8794',6)}
  if(kind==='health'){cap('#f4f1ea','#d9d4c6','');at(0,-138,()=>{S(()=>rr(-8,-24,16,48,2),C.red,0);S(()=>rr(-24,-8,48,16,2),C.red,0)});bw(-58,-64,6)}
  if(kind==='courier'){cap('#4f8a4a','#35632f','宅配');bw(-54,-60)}
  if(kind==='service'){S(()=>{g.moveTo(-118,44);g.bezierCurveTo(-150,-176,-50,-184,0,-180);g.bezierCurveTo(60,-184,150,-170,118,44);g.lineTo(94,44);g.bezierCurveTo(104,-60,40,-112,-30,-104);g.bezierCurveTo(-90,-84,-98,-40,-94,44);g.closePath()},hair,.5);bw(-58,-64,6);St(()=>{g.moveTo(112,-20);g.quadraticCurveTo(120,60,44,44)},C.ink,6);S(()=>el(42,44,10,8),C.ink,0)}
  if(kind==='lover'){shortH(1);bw(-66,-62);S(()=>{g.moveTo(-116,-86);g.bezierCurveTo(-100,-206,100,-206,116,-86);g.quadraticCurveTo(0,-122,-116,-86)},'#fff',.5);S(()=>g.rect(-112,-104,224,16),'#20345c',0);at(0,-142,()=>{St(()=>{g.moveTo(0,-20);g.lineTo(0,22);g.moveTo(-18,6);g.quadraticCurveTo(0,34,18,6);g.moveTo(-10,-8);g.lineTo(10,-8)},'#20345c',6)})}
  if(kind==='relative'){S(()=>{g.moveTo(-114,-30);g.bezierCurveTo(-142,-184,-40,-196,10,-188);g.bezierCurveTo(98,-190,142,-130,114,-30);g.lineTo(90,-84);g.lineTo(60,-70);g.lineTo(40,-104);g.lineTo(0,-76);g.lineTo(-30,-108);g.lineTo(-64,-72);g.lineTo(-88,-92);g.closePath()},hair,.5);bw(-56,-62)}
  if(kind==='boss_lady'){for(let i=0;i<11;i++){const a=Math.PI*.9+i*Math.PI*1.2/10;S(()=>el(108*Math.cos(a),-60+104*Math.sin(a),40,40),hair,.3)}S(()=>{g.moveTo(-104,-60);g.bezierCurveTo(-80,-130,80,-130,104,-60);g.quadraticCurveTo(0,-128,-104,-60)},hair,.2);bw(-60,-70,6);for(const s of[-1,1]){S(()=>el(s*110,26,12,12),C.gold,.3);St(()=>{g.moveTo(s*62,-40);g.lineTo(s*74,-50)},C.ink,6)}}
  if(kind==='seller'){shortH(1);S(()=>{g.moveTo(-122,-70);g.bezierCurveTo(-136,-190,136,-190,122,-70);g.quadraticCurveTo(0,-100,-122,-70)},'#7a4f8f',.5);S(()=>rr(-126,-92,252,30,12),'#5f3b72',.4);bw(-54,-54);S(()=>el(0,30,5,3),hair,0)}
  if(kind==='landlord'){for(const s of[-1,1])S(()=>el(s*106,-40,22,46),hair,.3);bw(-60,-64,12);S(()=>{g.moveTo(-44,34);g.quadraticCurveTo(-20,10,0,24);g.quadraticCurveTo(20,10,44,34);g.quadraticCurveTo(0,28,-44,34)},hair,.3);S(()=>rr(-74,-54,62,40,16),'#2b2530',.4);S(()=>rr(12,-54,62,40,16),'#2b2530',.4);St(()=>{g.moveTo(-12,-40);g.lineTo(12,-40)},'#2b2530',7)}
  if(kind==='lawyer'){shortH();bw(-66,-58);St(()=>{rr(-72,-54,60,44,6);rr(12,-54,60,44,6);g.moveTo(-12,-36);g.lineTo(12,-36)},'#7b8794',6)}
  if(kind==='recruiter'){S(()=>{g.moveTo(-120,60);g.bezierCurveTo(-154,-180,-50,-188,0,-184);g.bezierCurveTo(60,-188,154,-176,120,60);g.lineTo(96,50);g.bezierCurveTo(108,-50,70,-104,6,-134);g.bezierCurveTo(-60,-104,-104,-60,-96,50);g.closePath()},hair,.5);bw(-60,-66,6);S(()=>poly([[-86,-150],[-50,-172],[-54,-136],[-20,-160],[-26,-120],[-60,-130]]),'#e2637a',.3)}
  g.restore()}
const LABEL={teacher:['投顧老師','#a07a2a','#efe2c0'],courier:['物流','#35632f','#d5e8cf'],service:['客服中心','#2f6b6a','#cfe6e2'],lover:['遠洋','#20345c','#bfdcec'],relative:['兒子？','#8a5533','#f0dcc2'],boss_lady:['人事部','#7b2f3b','#f0d3d3'],seller:['讓票','#5f3b72','#e1d3ea'],landlord:['房東','#6b5a3a','#e8dfc8'],lawyer:['追款中心','#3a4350','#d6dde4'],recruiter:['兼職','#b04a5e','#f7dce0']};
function disc2(kind,m,flip,t){St(()=>{g.moveTo(-120,-900);g.lineTo(-120,-180);g.moveTo(120,-900);g.lineTo(120,-180)},'#e9dcc0',3);const [lb,c1,c2]=LABEL[kind];g.save();g.scale(Math.max(.02,Math.abs(Math.cos(flip))),1);S(()=>el(0,0,236,236),C.card);S(()=>el(0,0,222,222),c2,0);g.save();g.beginPath();el(0,0,222,222);g.clip();
  S(()=>rr(-150,-194,300,64,8),c1,.4);T(lb,0,-161,42,'#fff');S(()=>{g.moveTo(-60,150);g.bezierCurveTo(-180,170,-210,220,-216,330);g.lineTo(216,330);g.bezierCurveTo(210,220,180,170,60,150);g.closePath()},c1,.6);at(0,58,()=>mask2(kind,m,.74),.02*Math.sin(t*3.1));g.restore();g.restore()}
/* ---- sets: back flat + props that drop + front piece ---- */
const flat=(c,c2,fn)=>{S(()=>rr(330,110,1260,695,6),C.cardD,1.4);S(()=>rr(342,122,1236,683,2),c,0);g.save();g.beginPath();g.rect(342,122,1236,683);g.clip();fn&&fn();g.restore()};
const frame_=(x,y,w,h,c,fn)=>{S(()=>rr(x,y,w,h,5),c);g.save();g.beginPath();g.rect(x+12,y+12,w-24,h-24);g.clip();fn();g.restore()};
const SETS={
 living:{wall:()=>wallFlat(),props:[()=>calendar(),()=>windowFlat(0,0)],px:[[860,200],[550,350]]},
 living2:{wall:()=>flat('#c9a46a',0,()=>{for(let y=0;y<9;y++)for(let x=0;x<16;x++)S(()=>el(370+x*80+(y%2)*40,150+y*64,9,14),'#b98f52',0);S(()=>g.rect(342,660,1236,150),'#7b4a2c',0);S(()=>g.rect(342,652,1236,14),'#5b341f',.3)}),
  props:[()=>frame_(790,190,170,130,'#5b341f',()=>{S(()=>g.rect(790,190,170,130),'#a9d6e6',0);S(()=>poly([[790,320],[850,230],[900,320]]),'#5f8f6a',0);S(()=>poly([[860,320],[920,250],[970,320]]),'#4a7a58',0)}),()=>{S(()=>rr(410,210,260,170,10),'#3a3436');S(()=>rr(424,224,232,142,6),'#7fb0b8',0);S(()=>rr(500,380,80,20,4),'#3a3436',.4);T('新聞',540,296,58,'#eaf3f2')}],px:[[875,200],[540,300]]},
 office:{wall:()=>flat('#b9c7cf',0,()=>{for(let i=0;i<4;i++)S(()=>g.rect(342+i*310,122,4,560),'#a3b3bd',0);S(()=>g.rect(342,690,1236,120),'#8d9aa3',0)}),
  props:[()=>{S(()=>rr(800,190,150,190,4),'#f4efe2');for(let i=0;i<6;i++)S(()=>rr(816+(i%2)*62,206+Math.floor(i/2)*56,52,44,2),['#f2c75c','#8fc1d6','#e58f7b','#a9cf97','#f2c75c','#d7a6cf'][i],.2)},()=>{S(()=>rr(400,190,320,290,6),'#dfe8ec');for(let r=0;r<9;r++)S(()=>g.rect(414,206+r*30,292,18),r%2?'#a9d6e6':'#c2e2ee',0);St(()=>{g.moveTo(700,190);g.lineTo(700,430)},'#8d9aa3',4)}],px:[[875,190],[560,300]]},
 dorm:{wall:()=>flat('#e3cfa6',0,()=>{S(()=>g.rect(342,690,1236,120),'#a5835a',0);for(let i=0;i<20;i++)S(()=>g.rect(342+i*64,122,2,568),'#d5bd8d',0)}),
  props:[()=>at(870,280,()=>{S(()=>rr(-70,-90,140,180,3),'#3a4a7a');S(()=>el(0,-20,40,40),'#e8b04a',0);T('ROCK',0,56,30,'#fff',{f:EN,w:800})},.05),()=>{S(()=>rr(400,200,300,24,4),'#8a5533');S(()=>rr(400,330,300,24,4),'#8a5533');for(let i=0;i<9;i++)S(()=>g.rect(412+i*30,130+rnd(i)*20,24,70-rnd(i)*20),['#a8322a','#2f6b6a','#e8b04a','#5f3b72','#6b8a4a'][i%5],.3);for(let i=0;i<6;i++)S(()=>g.rect(520+i*28,268+rnd(i+9)*14,22,62-rnd(i+9)*14),['#3a4a7a','#c86b7a','#cfa44a','#2f6b6a'][i%4],.3);S(()=>el(450,300,26,30),'#6fb08a',.4)}],px:[[870,190],[550,250]]},
 kitchen:{wall:()=>flat('#f0e2c4',0,()=>{for(let r=0;r<10;r++)for(let c=0;c<20;c++)S(()=>rr(346+c*64,126+r*58,60,54,3),(r*3+c)%7?'#f6ebd3':'#e6cf9f',0);S(()=>g.rect(342,690,1236,120),'#b5804f',0)}),
  props:[()=>{S(()=>rr(790,180,190,24,4),'#8a5533');for(let i=0;i<4;i++){St(()=>{g.moveTo(812+i*48,204);g.lineTo(812+i*48,226)},'#6b6470',4);S(()=>el(812+i*48,252,18,26),['#a8322a','#6b6470','#c98f3a','#2f6b6a'][i],.4)}},()=>{S(()=>rr(400,180,310,190,6),'#c98850');for(const x of[410,562])S(()=>rr(x,190,140,170,4),'#d99b63',.4);S(()=>el(540,276,6,6),'#6b3a1c',.2);S(()=>el(576,276,6,6),'#6b3a1c',.2)}],px:[[880,180],[550,270]]},
 stall:{wall:()=>flat('#2a3560',0,()=>{for(let i=0;i<40;i++)S(()=>el(342+rnd(i)*1236,122+rnd(i+60)*260,2.5,2.5),'#fff3cf',0);for(let i=0;i<9;i++){const h=170+rnd(i+4)*170;S(()=>g.rect(342+i*140,805-h,134,h),i%2?'#1d2648':'#233057',.4);for(let k=0;k<10;k++)if(rnd(i*7+k)>.45)S(()=>g.rect(360+i*140+(k%4)*28,825-h+Math.floor(k/4)*36,15,18),'#f1c667',0)}}),
  props:[()=>{for(let i=0;i<2;i++)at(815+i*105,150,()=>{St(()=>{g.moveTo(0,-40);g.lineTo(0,20)},'#e9dcc0',3);S(()=>el(0,56,34,38),'#d8402f');S(()=>rr(-16,14,32,10,3),C.gold,.2);S(()=>rr(-16,88,32,10,3),C.gold,.2);T('豆花'[i],0,56,36,'#ffe9b8')})},()=>{S(()=>rr(390,190,330,120,8),'#c5402f');T('阿蘭豆花',555,252,64,'#fff3d2')}],px:[[870,130],[555,200]]},
 bus_stop:{wall:()=>flat('#9fd0dd',0,()=>{for(const [x,y,s] of[[480,200,1.2],[1130,180,1],[1420,260,1.3]])at(x,y,()=>{for(const [u,v,r] of[[-30,6,20],[0,-8,30],[32,6,22]])S(()=>el(u,v,r,r*.8),'#fff',.1)},0,s);for(let i=0;i<9;i++){const h=150+rnd(i+14)*200;S(()=>g.rect(342+i*140,740-h,132,h),i%2?'#7aa6b5':'#8ab4c1',.3);for(let k=0;k<12;k++)S(()=>g.rect(356+i*140+(k%4)*29,756-h+Math.floor(k/4)*36,18,20),'#cfe6ee',0)}S(()=>g.rect(342,730,1236,80),'#7d8288',0)}),
  props:[()=>{S(()=>g.rect(874,300,14,506),'#5b646b');S(()=>el(881,250,64,64),'#2f6b6a');S(()=>el(881,250,52,52),'#fff',0);T('公車',881,250,42,'#2f6b6a')},()=>{S(()=>rr(400,190,330,30,6),'#3f6f7f');S(()=>g.rect(412,220,14,580),'#3f6f7f');S(()=>g.rect(704,220,14,580),'#3f6f7f');S(()=>rr(450,250,220,150,4),'#fbf4e4',.6);T('演唱會',560,300,48,'#a8322a');T('完售',560,358,44,'#5f3b72')}],px:[[881,200],[565,200]]}};
const FRONT={living:'arm',living2:'arm',office:()=>{S(()=>rr(330,700,640,36,8),'#c9a77a');S(()=>rr(360,736,580,190,4),'#b08c5d');S(()=>rr(800,590,150,104,8),'#3a4350');S(()=>rr(862,694,26,12,2),'#3a4350',.3);S(()=>rr(420,664,52,40,8),'#5d9b8f',.5)},
 dorm:()=>{S(()=>rr(330,700,640,34,8),'#d7b27a');S(()=>rr(350,734,600,190,4),'#b98f58');S(()=>rr(720,760,200,64,6),'#cfa66c',.4);S(()=>rr(720,838,200,64,6),'#cfa66c',.4);for(const y of[792,870])S(()=>el(820,y,9,9),'#7b4a2c',.3);S(()=>rr(390,664,150,36,4),'#2f6b6a',.5);S(()=>rr(400,640,130,26,4),'#e8b04a',.5);at(880,700,()=>{S(()=>rr(-34,-14,68,14,6),C.ink,.4);St(()=>{g.moveTo(0,-10);g.lineTo(24,-96);g.lineTo(-30,-130)},C.ink,8);S(()=>poly([[-66,-136],[-10,-156],[-14,-112],[-56,-100]]),'#c5402f',.5)})},
 kitchen:()=>{S(()=>rr(330,700,640,36,8),'#efe6d2');S(()=>rr(350,736,600,190,4),'#a5672f');for(const x of[380,660])S(()=>rr(x,760,260,140,4),'#b6763f',.4);at(860,700,()=>{S(()=>rr(-62,-84,124,84,16),'#6f9f78');S(()=>rr(-68,-94,136,18,8),'#dfe5e0',.3);S(()=>el(0,-100,12,8),C.ink,.2);S(()=>rr(-16,-34,32,16,4),'#dfe5e0',0)});at(440,700,()=>{S(()=>rr(-60,-18,120,18,4),'#c98850',.4);for(let i=0;i<4;i++)S(()=>el(-36+i*24,-26,16,14),'#d8663a',.3)})},
 stall:()=>{S(()=>rr(320,690,680,40,6),'#e7dcc0');S(()=>rr(340,730,640,190,4),'#a8322a');T('古早味',660,826,84,'#ffe2a0');at(900,690,()=>{S(()=>rr(-60,-70,120,70,20),'#8d9aa3');S(()=>rr(-66,-82,132,18,8),'#b8c4cb',.3)});for(let i=0;i<3;i++)at(400+i*70,690,()=>S(()=>{g.moveTo(-30,-30);g.lineTo(30,-30);g.lineTo(18,0);g.lineTo(-18,0);g.closePath()},'#fff',.5));for(const x of[430,890])S(()=>el(x,930,46,46),C.ink)},
 bus_stop:()=>{S(()=>rr(340,800,620,34,8),'#a5672f');S(()=>rr(360,834,580,86,4),'#8a5533');for(let i=0;i<9;i++)S(()=>g.rect(376+i*63,842,46,70),'#94603c',.3);T('候車處',650,878,46,'#f6ead2')}};
if(typeof document==='undefined'&&typeof module!=='undefined')module.exports={};
