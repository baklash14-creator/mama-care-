// More street life: people walking, chatting and carrying loads, school children, market stalls with sellers who call out,
// and goats, hens and dogs wandering the pavements. Loads after neighbours.js and before gfx.js.
"use strict";
(()=>{
const SHIRT=[0x222222,0xc62828,0x6a1b9a,0x00897b,0xef6c00,0x1565c0,0xfdd835,0xffffff,0x2e7d32,0xd81b60],TROUSERS=[0x24385e,0x333333,0x5d4037,0x1b2a49];
// places where nothing should be put: water, the toll gate and the yellow pads of buildings you can enter
const wet=z=>z>94||z<-376||Math.abs(z+66)<6||Math.abs(z+300)<12||Math.abs(z+242)<14;
const bad=z=>wet(z)||Math.abs(z+266)<8||PLACES.some(p=>Math.abs(p.z-z)<5);
const inMarket=z=>Math.abs(z+176)<14||Math.abs(z+342)<14;
const sideX=right=>right?rnd(21.6,23.8):rnd(-3.2,-.5);
const idle=[],sellers=[],grazers=[];
const zs=(from,to,gap,jit)=>{const out=[];for(let z=from;z>to;z-=gap+rnd(0,jit))out.push(z);return out};

// ---- people on the move ----
function walker(z){const right=Math.random()<.5,e=body(pick(SHIRT),pick(TROUSERS),sideX(right),z,{walk:rnd(8,22),dir:Math.random()<.5?1:-1});
 if(Math.random()<.45){womanly(e.g);if(Math.random()<.2){box(.34,.42,.2,pick([0xe53935,0x1e88e5,0xfdd835,0x43a047]),0,1.5,-.26,e.g);mesh(new THREE.SphereGeometry(.11,10,8),0x6b4330,0,1.82,-.26,e.g)}if(Math.random()<.45){ // a load carried on the head
  mesh(new THREE.CylinderGeometry(.4,.32,.14,14),pick([0xe53935,0x1e88e5,0x9aa3ad,0xfdd835]),0,2.3,0,e.g);
  for(let i=0;i<5;i++)box(.15,.15,.15,pick([0xf57c00,0xfdd835,0x43a047,0xe53935,0xffffff]),rnd(-.2,.2),2.43,rnd(-.2,.2),e.g)}}
 else if(Math.random()<.3)box(.3,.38,.12,pick([0x333333,0x5d4037,0x1565c0]),.28,.75,.05,e.g.userData.arm[1])} // a bag in the hand
for(const z of zs(90,-376,13,9))if(!wet(z))walker(z);

// ---- people talking: two or three, facing each other ----
function chat(z){const right=Math.random()<.5,cx=right?rnd(21.8,22.8):rnd(-2.8,-1.8),n=Math.random()<.5?2:3,a0=rnd(0,6);
 for(let i=0;i<n;i++){const a=a0+i*6.283/n,px=cx+Math.sin(a)*.6,pz=z+Math.cos(a)*.6,e=body(pick(SHIRT),pick(TROUSERS),px,pz,{ry:Math.atan2(cx-px,z-pz)});
  if(Math.random()<.5)womanly(e.g);idle.push({g:e.g,p:rnd(0,6),talk:i===0||Math.random()<.4})}}
for(const z of zs(84,-372,22,14))if(!bad(z))chat(z);

// ---- school children in uniform, walking together ----
function school(z){const right=Math.random()<.5,x=right?rnd(21.4,22.4):rnd(-3,-2),dir=Math.random()<.5?1:-1,r=rnd(8,16),girl=Math.random()<.5;
 for(let i=0;i<3;i++){const e=body(girl?0x1b8f4d:0xffffff,girl?0xffffff:0x1b3f8b,x+i*.75,z,{walk:r,dir});e.g.scale.setScalar(.6+i*.04);if(girl)womanly(e.g)}}
for(const z of zs(70,-370,48,20))if(!wet(z))school(z);

// ---- market stalls with a seller who calls out ----
const FRUIT=[0xf57c00,0xfdd835,0xe53935,0x7cb342,0xffb300],ball=new THREE.SphereGeometry(.1,8,6),pot=new THREE.CylinderGeometry(.3,.35,.7,10),roll=new THREE.CylinderGeometry(.12,.12,.8,10);
const KINDS={
 fruit:{sign:"FRUIT",bg:"#2e7d32",call:"Pawpaw, mango, orange! Come buy fresh fruit!",stock:s=>{
  for(let i=-2;i<=2;i++){box(.42,.18,.42,0x8a6a45,0,.98,i*.46,s);for(let j=0;j<4;j++)mesh(ball,pick(FRUIT),rnd(-.12,.12),1.12,i*.46+rnd(-.12,.12),s)}}},
 fish:{sign:"FRESH FISH",bg:"#0d6b8a",call:"Fresh fish! Fish dey yah, come look!",stock:s=>{
  for(let i=-1;i<=1;i++){box(.7,.06,.55,0xb0bec5,0,.92,i*.8,s);for(let j=0;j<4;j++){const f=box(.28,.06,.09,0x78909c,rnd(-.18,.18),.98,i*.8+rnd(-.18,.18),s);f.rotation.y=rnd(-.6,.6)}}
  mesh(new THREE.CylinderGeometry(.35,.3,.22,12),0x1e88e5,.9,.11,.9,s)}},
 bread:{sign:"HOT BREAD",bg:"#8a4b14",call:"Hot bread! Bread an butter, come buy!",stock:s=>{
  box(.9,.5,1.9,glass,0,1.17,0,s);for(let i=0;i<7;i++)box(.3,.14,.14,0xc68642,rnd(-.2,.2),.98+Math.floor(i/4)*.2,-.7+(i%4)*.46,s)}},
 topup:{sign:"AIRTIME · TOP-UP",bg:"#b3261e",call:"Credit! Top-up here, all networks!",stock:s=>{
  for(let i=0;i<8;i++)box(.04,.16,.11,pick([0xef6c00,0xe53935,0x1565c0,0xfdd835]),.1,.99,-.9+i*.26,s);box(.5,.25,.4,0x222222,-.2,1.02,.6,s)}},
 tailor:{sign:"TAILOR",bg:"#6a1b9a",call:"Tailor! We sew for you, fine fine!",stock:s=>{
  box(.45,.3,.55,0x222222,0,1.05,.5,s);for(let i=0;i<4;i++)mesh(roll,pick([0xe53935,0xfdd835,0x1e88e5,0x43a047,0x8e24aa]),-.15,1.29,-.95+i*.3,s);
  for(let i=0;i<4;i++)box(.05,.9,.4,pick([0xe53935,0xfdd835,0x1e88e5,0x43a047,0x8e24aa]),.7,1.62,-.9+i*.55,s)}},
 pepper:{sign:"PEPPER & ONION",bg:"#c62828",call:"Pepper, onion, tomato! Cheap cheap!",stock:s=>{
  for(let i=0;i<3;i++){mesh(pot,0xb89b72,.5,.35,-.8+i*.8,s);for(let j=0;j<6;j++)mesh(ball,pick([0xd32f2f,0xe53935,0x7b1fa2,0xfdd835]),.5+rnd(-.15,.15),.74,-.8+i*.8+rnd(-.15,.15),s)}}}
};
const KEYS=Object.keys(KINDS);
function tableStall(z,right,key){const k=KINDS[key],x=right?22.5:-2.3,s=new THREE.Group(),c1=pick([0xe53935,0xfdd835,0x1e88e5,0x43a047]);
 s.position.set(x,0,z);if(right)s.rotation.y=Math.PI; // built facing +x (the road), turned round on the right side
 at(z,()=>{scene.add(s)});
 box(1.1,.08,2.4,0x8a5a33,0,.85,0,s);for(const dx of [-.45,.45])for(const dz of [-1.1,1.1])box(.08,.85,.08,0x5d4037,dx,.42,dz,s);
 for(const dz of [-1.2,1.2]){box(.07,2.4,.07,0x555555,-.9,1.2,dz,s);box(.07,2.1,.07,0x555555,.75,1.05,dz,s)}
 for(let i=0;i<6;i++){const st=box(1.9,.05,.5,i%2?0xffffff:c1,-.08,2.28,-1.25+i*.5,s);st.rotation.z=-.16}
 plane(2.2,.5,textTex([k.sign],k.bg,"#fff",512,110),.82,1.98,0,Math.PI/2,s);
 k.stock(s);
 const sx=x+(right?1.2:-1.2),e=body(pick(SHIRT),pick(TROUSERS),sx,z,{ry:right?-Math.PI/2:Math.PI/2});if(Math.random()<.6)womanly(e.g);
 idle.push({g:e.g,p:rnd(0,6),talk:true});sellers.push({x:sx,z,call:k.call,last:-99})}
let n=0;for(const z of zs(86,-372,22,10))if(!bad(z)&&!inMarket(z))tableStall(z,Math.random()<.5,KEYS[n++%KEYS.length]);

// ---- animals that wander the pavements (the ones in world.js cross the road) ----
function grazer(kind,z){animal(kind,z);const a=animals.pop(),right=Math.random()<.5,x0=right?rnd(21.5,23.8):rnd(-3.2,-.6);
 a.g.position.set(x0,.08,z);grazers.push({g:a.g,legs:a.legs,x0,z0:z,tx:x0,tz:z,wait:rnd(0,6),v:kind==="hen"?.9:kind==="dog"?1.4:.8,t:0,right})}
for(const z of zs(88,-374,28,16)){if(wet(z))continue;grazer(pick(["goat","goat","hen","dog"]),z);if(Math.random()<.5)for(let i=0;i<3;i++)grazer("hen",z+rnd(-2,2))}
for(const z of [60,-20,-120,-215,-310])animal(pick(["goat","dog","goat"]),z); // a few more crossing the road

// ---- every frame ----
const f0=extraFrame;let clock=0,callAt=0;
extraFrame=(dt,p)=>{f0(dt,p);if(paused||inside)return;clock+=dt;
 for(const o of idle){const g=o.g;if(!g.parent||!g.parent.visible)continue;walk(g,dt,0);const h=g.userData.head;
  if(h){o.p+=dt;h.rotation.y=Math.sin(o.p*.6)*.45;h.rotation.x=o.talk?Math.sin(o.p*3.1)*.07:0}
  if(o.talk)g.userData.arm[1].rotation.x=-.25+Math.sin(o.p*2.3)*.3}
 for(const o of grazers){const g=o.g;if(!g.parent||!g.parent.visible)continue;
  if(o.wait>0){o.wait-=dt;continue}
  const dx=o.tx-g.position.x,dz=o.tz-g.position.z,d=Math.hypot(dx,dz);
  if(d<.15){o.wait=rnd(2,9);o.tx=o.right?rnd(21.5,23.8):rnd(-3.2,-.6);o.tz=o.z0+rnd(-4,4);o.legs.forEach(l=>l.rotation.x=0);continue}
  g.position.x+=dx/d*o.v*dt;g.position.z+=dz/d*o.v*dt;g.rotation.y=Math.atan2(dx,dz);o.t+=dt*o.v*8;
  o.legs.forEach((l,i)=>l.rotation.x=Math.sin(o.t+(i===1||i===2?Math.PI:0))*.5)}
 // a seller near you calls out (one call at a time)
 if(clock>callAt)for(const s of sellers)if(Math.abs(p.x-s.x)<6&&Math.abs(p.z-s.z)<6&&clock-s.last>60){s.last=clock;callAt=clock+14;toast("“"+s.call+"”");break}};
})();
