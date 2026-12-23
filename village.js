// The village at the end of the road, its people and hunter, and the forest with wild animals.
"use strict";
(()=>{
const EDGE=-1590,DEEP=-1810,FOREST=-1668,FX0=-45,FX1=70;
// ---- walking limits: the village and forest are wide open ----
const wrap=(k,fn)=>{const d=Object.getOwnPropertyDescriptor(BOUNDS,k),base=d.get?d.get:((v=>()=>v)(BOUNDS[k]));let own;
 Object.defineProperty(BOUNDS,k,{get(){return inside?base():fn(base(),hero.position)},set(v){d.set?d.set(v):0},configurable:true,enumerable:true})};
const wide=p=>p.z<EDGE+2,off=p=>p.x<-4||p.x>24.6;
wrap("x0",(v,p)=>wide(p)?FX0:v);wrap("x1",(v,p)=>wide(p)?FX1:v);
wrap("z0",v=>Math.min(v,DEEP+6));wrap("z1",(v,p)=>wide(p)&&off(p)?EDGE:v);

// ---- ground and path ----
for(let z=-1620;z>DEEP-40;z-=40)at(z,()=>{box(240,1,40,z<FOREST?0x3f6b2a:0x6f8f48,13,-.571,z);box(5,.04,40,0x9a6a42,13,-.05,z)});

// ---- village huts ----
const wall=new THREE.CylinderGeometry(2.6,2.6,2.4,18),thatch=new THREE.ConeGeometry(3.5,2.4,18);
for(const [x,z] of [[-22,-1606],[-31,-1624],[-20,-1642],[-34,-1652],[36,-1606],[48,-1622],[35,-1642],[52,-1652],[-8,-1654],[28,-1657]])at(z,()=>{
 mesh(wall,0xa8754a,x,1.2,z);mesh(thatch,0xc7a14a,x,3.6,z);box(1.1,1.7,.2,0x3b2416,x,.85,z+2.55)});
at(-1625,()=>{plane(6,1.5,textTex(["ROMENDE VILLAGE","Beware of lions!"],"#5d4037","#fff",640,160),4,3,-1612,0);for(const x of [1.4,6.6])box(.15,3,.15,0x5d4037,x,1.5,-1612.05);
 // fire and cooking pot in the middle
 for(let i=0;i<5;i++)box(1,.14,.14,0x4e342e,0,.1,-1633).rotation.y=i*.63;mesh(new THREE.ConeGeometry(.3,.6,8),0xff7a20,0,.45,-1633);mesh(new THREE.SphereGeometry(.45,12,8),0x222222,0,.95,-1633);
 // farm
 for(let i=0;i<6;i++)for(let j=0;j<8;j++)mesh(new THREE.ConeGeometry(.2,.8,6),0x7cb342,28+i*1.1,.35,-1618-j*1.6)});

// ---- village people ----
const skin=()=>pick([0x6b4330,0x7a4f37,0x55301f]),people=[];
function villager(name,x,z,shirt,woman,says,walks){const g=person(shirt,pick([0x5d4037,0x333333,0x24385e]),skin());if(woman)womanly(g);g.position.set(x,.1,z);scene.add(g);const v={g,name,says,walks,x,t:rnd(0,6)};people.push(v);return v}
const chief=villager("Pa Chief",-3,-1628,0xf5f5f5,false,["“Welcome to our village, my child.”","“Do not go deep in the forest alone.”"]);
mesh(new THREE.CylinderGeometry(.15,.17,.14,12),0xc62828,0,2.12,0,chief.g);
villager("Ya Bomporo",2,-1634,0xef6c00,true,["“The rice is almost ready.”","“My son saw a lion near the big tree.”"]);
villager("Sento",-12,-1620,0x8e24aa,true,["“Water from the borehole is sweet.”"],7);
villager("Lamin",30,-1630,0x2e7d32,false,["“The farm is good this year.”"],6);
villager("Musu",20,-1648,0x1565c0,true,["“Kushe! You come from Freetown?”"],9);
villager("Brima",-18,-1632,0xfdd835,false,["“Hunter Kamoh knows every path.”"],5);
// ---- the hunter ----
function gun(g){box(.08,.1,1.2,0x3e2723,.3,1.15,.25,g).rotation.x=-.25;box(.05,.05,.6,0x222222,.3,1.33,.85,g).rotation.x=-.25}
const hunter=villager("Hunter Kamoh",7,-1650,0x5d4a1f,false,[]);gun(hunter.g);mesh(new THREE.CylinderGeometry(.16,.2,.2,10),0x3e2f14,0,2.13,0,hunter.g);
const hired=()=>S.hunter===S.day;
function talkHunter(){panel("Hunter Kamoh",hired()?"“I am with you. Walk, I follow.”":"“Lions live in that forest. Pay me and I will guard you today.”",hired()?[["Stay in the village",()=>{S.hunter=0;toast("Kamoh stays behind.")}]]:[
 ["Hire him for today, Le 150",()=>{if(!pay(150))return;S.hunter=S.day;toast("Kamoh: “Let us go. Stay close to me.”")}],
 ["Ask how to be safe",()=>toast("“Tap Run. A lion is fast, but you can outrun him.”")]])}

// ---- the President rents a gun from the chief and goes hunting ----
const armed=()=>S.president&&S.gun===S.day;
const rifle=new THREE.Group();gun(rifle);hero.add(rifle);rifle.visible=false;
function talkChief(){
 if(!S.president)return panel("Pa Chief",pick(chief.says),[["Ask for a gun",()=>toast("Pa Chief: “I lend my gun only to the President.”")]]);
 panel("Pa Chief",armed()?"“Good hunting, Your Excellency. You have "+S.bullets+" bullets.”":"“Your Excellency! My gun is yours for the day.”",armed()?[
  ["Buy 5 bullets, Le 50",()=>{if(!pay(50))return;S.bullets+=5;toast("You have "+S.bullets+" bullets.")}],
  ["Return the gun",()=>{S.gun=0;toast("You gave the gun back to Pa Chief.")}]]:[
  ["Rent the gun with 10 bullets, Le 200",()=>{if(!pay(200))return;S.gun=S.day;S.bullets=10;toast("Go to the forest. Get close to an animal, then tap Shoot.")}]])}
const MEAT={lion:300,deer:150,monkey:40};
const prey=p=>{let best=null,bd=30;for(const a of beasts){if(a.down>0||!MEAT[a.kind])continue;const d=Math.hypot(p.x-a.g.position.x,p.z-a.g.position.z);
  // a lion that is coming for you comes first
  const rank=a.kind==="lion"?d*.5:d;if(d<30&&rank<bd){bd=rank;best=a}}return best};
function fireGun(){const p=hero.position,a=prey(p);if(!a)return toast("No animal close enough. Walk deeper into the forest.");if(!S.bullets)return toast("No bullets. Buy more from Pa Chief.");
 S.bullets--;const t=a.g.position,d=Math.hypot(t.x-p.x,t.z-p.z);hero.rotation.y=Math.atan2(t.x-p.x,t.z-p.z);
 shot.position.set((p.x+t.x)/2,1.3,(p.z+t.z)/2);shot.scale.z=d;shot.lookAt(t.x,1.3,t.z);shot.visible=true;flash=.18;if(typeof tone==="function")tone(160,.25,"square",.3);
 if(Math.random()<(d<15?.95:.75)){a.down=45;a.g.rotation.z=Math.PI/2;a.g.position.y=.5;S.money+=MEAT[a.kind];S.xp+=30;toast("🎯 You got the "+a.kind+"! +Le "+MEAT[a.kind]+" · "+S.bullets+" bullets left")}
 else toast("You missed! "+S.bullets+" bullets left")}

// ---- the forest ----
const trunk=new THREE.CylinderGeometry(.25,.45,5,7),crown=new THREE.IcosahedronGeometry(2.2,1),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),s3=new THREE.Vector3();
for(let z=FOREST-18;z>DEEP-20;z-=36){const g=chunk(z),spots=[];
 for(let i=0;i<70;i++){const x=rnd(-70,95),zz=z+rnd(-18,18);if(Math.abs(x-13)<5||zz>FOREST)continue;spots.push([x,zz,rnd(.7,1.5)])}
 const add=(geo,color,y,sy)=>{const im=new THREE.InstancedMesh(geo,mat(color),spots.length);spots.forEach(([x,zz,k],i)=>{m4.compose(v.set(x,y*k,zz),q,s3.set(k,k*sy,k));im.setMatrixAt(i,m4)});im.frustumCulled=false;g.add(im)};
 add(trunk,0x5d4330,2.5,1);add(crown,0x2e5e24,5.6,1);add(crown,0x3f7a2c,6.8,.7)}

// ---- wild animals ----
const ball=new THREE.SphereGeometry(.5,14,10),limb=new THREE.CylinderGeometry(.5,.4,1,8);
const part=(g,geo,c,x,y,z,sx,sy,sz)=>{const m=mesh(geo,c,x,y,z,g);m.scale.set(sx,sy,sz);return m};
function legs(g,c,x,z,h,w){const out=[];for(const sx of [-1,1])for(const sz of [1,-1]){const p=new THREE.Group();p.position.set(sx*x,h,sz*z);g.add(p);part(p,limb,c,0,-h/2,0,w,h,w);out.push(p)}return out}
const MAKE={
 lion(g){part(g,ball,0xc99645,0,1,0,.95,.9,2);part(g,ball,0x7a4a1c,0,1.35,.95,1.15,1.15,.75);part(g,ball,0xc99645,0,1.35,1.25,.7,.7,.7);part(g,ball,0x2b1a10,0,1.28,1.62,.2,.16,.14);
  for(const x of [-.17,.17]){part(g,ball,0x111111,x,1.47,1.56,.09,.09,.06);part(g,ball,0xc99645,x*1.9,1.75,1.05,.2,.24,.12)}
  part(g,limb,0xc99645,0,1.05,-1.3,.12,.9,.12).rotation.x=.9;part(g,ball,0x5a3512,0,.75,-1.68,.24,.24,.3);return legs(g,0xb98636,.3,.65,.85,.28)},
 deer(g){part(g,ball,0x8d5a32,0,1,0,.55,.6,1.3);part(g,limb,0x8d5a32,0,1.35,.6,.2,.6,.2).rotation.x=.6;part(g,ball,0x8d5a32,0,1.65,.85,.3,.3,.45);for(const x of [-.1,.1])part(g,limb,0x3e2723,x,1.95,.75,.06,.45,.06).rotation.x=-.3;return legs(g,0x74462a,.18,.45,.8,.14)},
 monkey(g){part(g,ball,0x4e3a2a,0,.6,0,.4,.45,.6);part(g,ball,0x4e3a2a,0,.95,.3,.34,.34,.34);part(g,ball,0xd7a77a,0,.92,.45,.22,.22,.1);part(g,limb,0x4e3a2a,0,.9,-.4,.07,.8,.07).rotation.x=.5;return legs(g,0x3f2e21,.13,.2,.42,.1)},
 elephant(g){part(g,ball,0x7d8288,0,2.2,0,2,2.1,3.2);part(g,ball,0x7d8288,0,2.6,1.8,1.3,1.4,1.2);part(g,limb,0x7d8288,0,1.7,2.45,.35,1.7,.35).rotation.x=-.25;
  for(const x of [-.85,.85]){part(g,ball,0x6f747a,x,2.6,1.5,.25,1.3,1);part(g,limb,0xf1ead6,x*.35,1.9,2.55,.1,.9,.1).rotation.x=-.9}return legs(g,0x6f747a,.6,.95,1.6,.6)}};
const beasts=[];
function beast(kind,n,speed){for(let i=0;i<n;i++){const g=new THREE.Group(),l=MAKE[kind](g);scene.add(g);const a={kind,g,legs:l,v:speed,t:rnd(0,6),dir:rnd(0,6.3),wait:rnd(0,4),down:0,bite:0};place_(a);beasts.push(a)}}
function place_(a){a.g.position.set(rnd(FX0+5,FX1-5),0,rnd(DEEP+12,FOREST-22));a.g.rotation.set(0,a.dir,0);a.g.visible=true}
beast("lion",4,1.3);beast("deer",5,1.4);beast("monkey",6,1.6);beast("elephant",2,.8);

// ---- danger ----
let grace=8,flash=0,warned=0;
const shot=new THREE.Mesh(new THREE.BoxGeometry(.05,.05,1),new THREE.MeshBasicMaterial({color:0xfff2a0}));shot.visible=false;scene.add(shot);
function die(){const lost=Math.round(S.money*.1);S.money-=lost;S.hp=60;S.en=Math.max(30,S.en);S.hunter=0;S.gun=0;S.day++;S.hour=7;hero.position.set(-3,.1,-1622);grace=10;
 panel("A lion killed you","The villagers carried you back and the village healer saved your life. It is a new morning. You lost Le "+lost+".",[]);save();hud()}
function attack(a){a.bite=1.6;S.hp-=40;toast("🦁 The lion attacked you! Run!");if(typeof tone==="function")tone(90,.5,"sawtooth",.25);if(S.hp<=0){S.hp=0;die()}}
function shoot(a){const h=hunter.g.position,t=a.g.position,d=Math.hypot(t.x-h.x,t.z-h.z);hunter.g.rotation.y=Math.atan2(t.x-h.x,t.z-h.z);
 shot.position.set((h.x+t.x)/2,1.3,(h.z+t.z)/2);shot.scale.z=d;shot.lookAt(t.x,1.3,t.z);shot.visible=true;flash=.18;a.down=45;a.g.rotation.z=Math.PI/2;a.g.position.y=.5;
 if(typeof tone==="function")tone(160,.25,"square",.3);S.xp+=25;toast("💥 Kamoh shot the lion. “You are safe now.”")}
function move_(a,dir,speed,dt){const q=a.g.position;q.x=Math.max(FX0,Math.min(FX1,q.x+Math.sin(dir)*speed*dt));q.z=Math.max(DEEP+8,Math.min(FOREST-2,q.z+Math.cos(dir)*speed*dt));a.g.rotation.y=dir;a.t+=dt*speed*3;a.legs.forEach((l,i)=>l.rotation.x=Math.sin(a.t+(i===1||i===2?Math.PI:0))*.5)}
function animals_(dt,p){grace-=dt;warned-=dt;const inForest=p.z<FOREST;
 for(const a of beasts){const q=a.g.position;
  if(a.down>0){a.down-=dt;if(a.down<=0){a.g.rotation.z=0;place_(a)}continue}
  const d=Math.hypot(p.x-q.x,p.z-q.z),to=Math.atan2(p.x-q.x,p.z-q.z);a.bite-=dt;
  if(a.kind==="lion"&&inForest&&grace<=0&&d<16){
   if(warned<=0){warned=12;toast("🦁 A lion has seen you!");if(typeof tone==="function")tone(110,.8,"sawtooth",.2)}
   if(hired()&&d<9){shoot(a);continue}
   if(d>1.8)move_(a,to,6.4,dt);else{a.g.rotation.y=to;if(a.bite<=0)attack(a)}continue}
  if(a.kind==="deer"&&d<10){move_(a,to+Math.PI,7,dt);continue}
  if(a.wait>0){a.wait-=dt;a.legs.forEach(l=>l.rotation.x=0);continue}
  move_(a,a.dir,a.v,dt);if(Math.random()<dt*.15){a.dir=rnd(0,6.3);a.wait=rnd(1,4)}}}

// ---- places, so you can ride there ----
PLACES.push({id:"village",name:"Romende Village",z:-1600,x:-3.4},{id:"forest",name:"The Forest",z:-1672,x:13});
ACTIONS.village=()=>panel("Romende Village","Huts, farms and friendly people. The hunter waits near the forest.",[["Eat with the family, Le 20",()=>{if(!pay(20))return;S.en=Math.min(100,S.en+35);S.hp=Math.min(100,S.hp+15);pass(1);toast("Sweet cassava leaf!")}]]);
ACTIONS.forest=()=>panel("The Forest","Wild animals live here. Lions can kill you. Hire the hunter before you go far.",[]);

// ---- every frame ----
const f0=extraFrame;extraFrame=(dt,p)=>{f0(dt,p);
 const near_=!inside&&p.z<-1500;rifle.visible=armed()&&near_&&!window.CONVOY;for(const v of people)v.g.visible=near_;for(const a of beasts)a.g.visible=near_;
 if(flash>0&&(flash-=dt)<=0)shot.visible=false;
 if(!near_||paused)return;
 for(const v of people){if(v===hunter&&hired()){const g=v.g.position,h=hero.rotation.y,tx=p.x-Math.sin(h)*1.6+Math.cos(h),tz=p.z-Math.cos(h)*1.6-Math.sin(h),d=Math.hypot(tx-g.x,tz-g.z);
    if(d>25)g.set(tx,.1,tz);else if(d>.4){const step=Math.min(d,(d>2?9:4.5)*dt);g.x+=(tx-g.x)/d*step;g.z+=(tz-g.z)/d*step;v.g.rotation.y=Math.atan2(tx-g.x,tz-g.z);walk(v.g,dt,d>2?7:3.5)}else walk(v.g,dt,0);continue}
   if(v===hunter&&Math.hypot(v.g.position.x-7,v.g.position.z+1650)>.5){v.g.position.set(7,.1,-1650)}
   if(v.walks){v.t+=dt*.25;const x=v.x+Math.sin(v.t)*v.walks;v.g.rotation.y=Math.cos(v.t)>0?Math.PI/2:-Math.PI/2;v.g.position.x=x;walk(v.g,dt,1.8)}else walk(v.g,dt,0)}
 animals_(dt,p)};
const n0=extraNear;extraNear=p=>{const r=n0(p);if(inside||paused||window.CONVOY||p.z>EDGE+5)return r;
 if(armed()&&p.z<FOREST){const a=prey(p);return {label:a?"Shoot the "+a.kind:"Shoot",fn:fireGun}}
 let best=null,bd=2.4;for(const v of people){const d=Math.hypot(p.x-v.g.position.x,p.z-v.g.position.z);if(d<bd){bd=d;best=v}}
 if(!best)return r;if(best===hunter)return {label:"Talk to the hunter",fn:talkHunter};
 if(best===chief)return {label:"Talk to Pa Chief",fn:talkChief};
 return {label:"Greet "+best.name,fn:()=>{best.g.rotation.y=Math.atan2(p.x-best.g.position.x,p.z-best.g.position.z);toast(best.name+": "+pick(best.says))}}};
window.WILD={beasts,hunter:hunter.g};
})();
