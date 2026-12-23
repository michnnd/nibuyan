'use strict';
// keeps the parts of a set that never move as ready pictures (same look, less work)
const CC={},CS=1.6,ON={v:1};
function layer(fn,R,s){const c=document.createElement('canvas');c.width=R[2]*s;c.height=R[3]*s;const o=g,k=SHK;g=c.getContext('2d');g.scale(s,s);g.translate(-R[0],-R[1]);SHK=s/1.3;fn();g=o;SHK=k;return c}
function still(fn,R){const q=QT,v=VM,sig=[[1.23,0],[7.91,.8]].map(([a,b])=>{QT=a;VM=b;const c=layer(fn,R,.25);const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0;for(let i=0;i<d.length;i++)h=(h*31+d[i])|0;return h});QT=q;VM=v;return sig[0]===sig[1]}
function kept(name,fn,R){return function(){if(!ON.v)return fn();const k=name+DAY;let c=CC[k];if(c===undefined)c=CC[k]=still(fn,R)?layer(fn,R,CS):null;if(c)g.drawImage(c,R[0],R[1],R[2],R[3]);else fn()}}
const RW=[-520,-420,2960,1920],RS=[240,20,1440,980];
for(const n in SETS){const s=SETS[n];if(s.wall)s.wall=kept('w:'+n,s.wall,RS);if(s.props)s.props=s.props.map((f,i)=>kept('p'+i+':'+n,f,RS))}
for(const k in FULL)FULL[k]=kept('full:'+k,FULL[k],RW);
hallFront=kept('hallFront',hallFront,RW);
{const p0=planks,p1=kept('planks',()=>p0(800),RW);planks=y=>y===undefined||y===800?p1():p0(y);const c0=curtains,c1=kept('curt',()=>c0(1),RW);curtains=o=>o===undefined||o===1?c1():c0(o)}
