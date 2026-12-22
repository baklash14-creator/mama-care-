// Government and emergency services: the military barracks with soldiers, police checkpoints and a busier police station,
// the fire station with its fire engine and fire fighters, and the EDSA office. Sometimes EDSA sends bad power, the lights
// flicker and a house catches fire: the fire service drives out, and you can help. Also puts guards, soldiers and police
// inside the cars of every convoy. Loads after crowd.js and before convoy.js.
"use strict";
(()=>{
const R=26.4,L=-7.4,CAMO=0x4b5320,PBLUE=0x1c3d7a,idle=[],sirens=[];

// ---- helpers ----
const helmet=(g,c=0x3b4a22)=>mesh(new THREE.SphereGeometry(.2,12,8,0,Math.PI*2,0,Math.PI/2),c,0,2.02,0,g);
const cap=g=>{mesh(new THREE.CylinderGeometry(.2,.21,.1,12),PBLUE,0,2.14,0,g);box(.3,.03,.18,0x0b1430,0,2.1,.2,g)};
const hat=(g,c)=>{mesh(new THREE.SphereGeometry(.21,12,8,0,Math.PI*2,0,Math.PI/2),c,0,2.02,0,g);box(.5,.03,.5,c,0,2.02,0,g)};
const rifle=g=>box(.06,.08,.95,0x1c1c1c,.22,1.25,.3,g);
function siren(parent,x,y,z){const a=new THREE.Mesh(new THREE.BoxGeometry(.28,.1,.2),new THREE.MeshBasicMaterial({color:0xff2020})),
 b=new THREE.Mesh(new THREE.BoxGeometry(.28,.1,.2),new THREE.MeshBasicMaterial({color:0x2040ff}));a.position.set(x-.17,y,z);b.position.set(x+.17,y,z);parent.add(a,b);const s={a,b,on:false};sirens.push(s);return s}
const person1=(shirt,trou,x,z,ry,dress,opts={})=>{const e=body(shirt,trou,x,z,{ry,...opts});dress&&dress(e.g);if(!opts.walk)idle.push({g:e.g,p:rnd(0,6)});return e};
const soldier=(x,z,ry,opts)=>person1(CAMO,0x55602a,x,z,ry,g=>{helmet(g);rifle(g)},opts);
const cop=(x,z,ry,opts)=>person1(PBLUE,0x0b1430,x,z,ry,cap,{police:true,...opts});
const fighter=(x,z,ry)=>person1(0xd32f2f,0x222222,x,z,ry,g=>hat(g,0xffd54a));
const lineman=(x,z,ry)=>person1(0xff6f00,0x24385e,x,z,ry,g=>hat(g,0xfdd835));

// a building you can enter (positions are after the road was widened)
function bld(id,name,z,right,sign,colour,h,extra){const x=right?R:L,bx=right?34:-13.5,fx=right?29.9:-9.4;PLACES.push({id,name,z,x});
 at(z,()=>{box(2.6,.06,4,0xffd54a,x,.13,z);house(bx,z,8,h,11,colour);plane(10,1.7,textTex([name],sign,"#fff"),fx,3.6,z,right?-Math.PI/2:Math.PI/2);extra&&extra(right?1:-1)})}
const wheels=(g,xs,zs,r=.42)=>{for(const x of xs)for(const z of zs)mesh(tyre,0x141414,x,r,z,g).rotation.z=Math.PI/2};

// ---- crew inside cars: soldiers, police, guards ----
const CREW={army:[[.5,.3,CAMO,"h"],[-.5,.3,CAMO,"h"],[-.5,-.7,CAMO,"h"]],police:[[.5,.3,PBLUE,"c"],[-.5,.3,PBLUE,"c"]],
 guard:[[.5,.3,0x111111],[-.5,-.7,0x111111]],pres:[[-.5,.3,null],[.5,-.7,0x111111]],fire:[[.5,.3,0xd32f2f,"f"],[-.5,.3,0xd32f2f,"f"]]};
window.crewCar=(car,kind)=>{for(const [x,z,shirt,k] of CREW[kind]||[]){const s=sitter(car,x,-.1,z,shirt??S.shirt??0xffffff,0);
 if(k==="h")helmet(s);else if(k==="c")cap(s);else if(k==="f")hat(s,0xffd54a)}};

// ---- military barracks (right side) ----
bld("barracks","Military Barracks",-280,true,"#3b4a22","#d8d2b8",6,()=>{
 for(let i=-8;i<=8;i++)if(Math.abs(i)>2)box(.9,.55,.6,0xb8a77a,28.3,.3,-280+i*.95);       // sandbag wall with a gate gap
 box(.12,.12,3.6,0xd32f2f,28.3,1.25,-280);for(const z of [-1.9,1.9])box(.18,1.5,.18,0x888888,28.3,.75,-280+z);
 flag(28.6,-272);flag(28.6,-288);
 // watchtower
 for(const [x,z] of [[-1,-1],[1,-1],[-1,1],[1,1]])box(.15,6,.15,0x5a4a32,31+x,3,-292+z);box(3.2,2.2,3.2,0x6b5a3a,31,6.6,-292);box(3.6,.3,3.6,0x3b4a22,31,7.8,-292);
 // an olive army truck
 const t=new THREE.Group();t.position.set(30.6,0,-267);scene.add(t);box(2.4,.4,6,0x2b2f1a,0,.75,0,t);box(2.3,1.9,3.4,CAMO,0,1.95,-.9,t);box(2.3,1.7,1.7,CAMO,0,1.8,2.1,t);box(2.0,.6,.05,glass,0,2.2,2.96,t);wheels(t,[-1.2,1.2],[-2,0,2.1],.5)});
const barr=[[-1.7,Math.PI*1.5],[1.7,Math.PI*1.5]];for(const [o,ry] of barr)soldier(28.9,-280+o,-Math.PI/2);          // gate sentries
soldier(31,-286,0,{walk:6,dir:1});soldier(30,-274,Math.PI,{walk:7,dir:-1});soldier(32,-280,0,{walk:5,dir:1});

// ---- fire station (right side) ----
function fireEngine(){const g=new THREE.Group();
 box(2.3,1.7,3.6,0xd32f2f,0,1.35,-.7,g);box(2.3,1.9,1.7,0xc62828,0,1.45,2.1,g);box(2.0,.6,.05,glass,0,2.0,2.96,g);box(2.34,.18,5.4,0xffffff,0,1.0,.2,g);box(2.34,.5,.05,0xd8d8d8,0,1.5,-2.5,g);
 for(const x of [-.35,.35])box(.07,.07,4.2,0xb0b0b0,x,2.35,-.7,g);for(let z=-2.6;z<1.4;z+=.45)box(.8,.05,.05,0xb0b0b0,0,2.37,z,g);
 wheels(g,[-1.2,1.2],[-1.7,1.9],.5);siren(g,0,2.55,2.1);crewCar(g,"fire");return g}
const REST={x:27.9,z:-119},engine=fireEngine();engine.position.set(REST.x,0,REST.z);engine.rotation.y=Math.PI;scene.add(engine);
const crew=[];
bld("firestn","Fire Station",-112,true,"#b3261e","#f7f4ea",6,()=>{
 for(const z of [-3,0,3])box(.2,3.2,2.4,0xc62828,29.7,1.6,-112+z*1.3);box(.25,.4,8,0xffffff,29.7,3.5,-112);
 box(1.2,9,1.2,0xe8e0d0,36,4.5,-112);box(1.6,.5,1.6,0xc62828,36,9.2,-112)});
for(const [z,ry] of [[-109,-Math.PI/2],[-115,-Math.PI/2]])crew.push({e:fighter(28.4,z,ry),home:{x:28.4,z,ry}});

// ---- police: the station gets cars and more officers, and checkpoints go up on the road ----
for(const z of [-139,-121]){const c=buildCar("suv",PBLUE,0xf5f5f5);c.position.set(24.2,0,z);scene.add(c);siren(c,0,1.95,.3);crewCar(c,"police")}
cop(27.6,-134,-Math.PI/2);cop(27.6,-126,-Math.PI/2);cop(28.6,-130,-Math.PI/2);
const huts=[];
function checkpoint(z,right){const x=right?27.2:-6,s=right?-1:1;
 at(z,()=>{box(2.4,2.5,2.4,0x2b4a7a,x+s*-1.4,1.25,z);box(2.8,.25,2.8,0x1c3d7a,x+s*-1.4,2.6,z);plane(1.4,.8,textTex(["POLICE"],"#1c3d7a","#fff",256,128),x+s*-.18,1.5,z,right?-Math.PI/2:Math.PI/2);
  for(const o of [-2.6,-1.6,-.6,.4,1.4,2.4]){mesh(new THREE.ConeGeometry(.24,.7,8),0xff6a00,x+s*3.4,.35,z+o);mesh(new THREE.CylinderGeometry(.17,.19,.12,8),0xffffff,x+s*3.4,.42,z+o)}
  for(let i=-3;i<=3;i++)box(.9,.5,.6,0xb8a77a,x+s*1.4,.3,z+i*.95+(i>1?0:0));box(.15,3,.15,0x888888,x+s*3.4,1.5,z-3.4);plane(1.8,.9,textTex(["STOP · CHECKPOINT"],"#d32f2f","#fff",512,160),x+s*3.4,3.1,z-3.4,right?-Math.PI/2:Math.PI/2)});
 const ry=right?-Math.PI/2:Math.PI/2;cop(x+s*2.2,z-1,ry);cop(x+s*2.2,z+1.4,ry);huts.push({x:x+s*2.2,z});
 const c=buildCar("suv",PBLUE,0xf5f5f5);c.position.set(x+s*5.6,0,z+5);c.rotation.y=right?0:Math.PI;scene.add(c);at(z,()=>scene.add(c));siren(c,0,1.95,.3);crewCar(c,"police")}
for(const [z,r] of [[-70,true],[-210,false],[-332,true]])checkpoint(z,r);

// ---- EDSA office (left side) ----
bld("edsa","EDSA · Electricity Office",-170,false,"#0d3b7a","#dfe9ee",6,()=>{
 box(.3,9,.3,0x5d4037,-6.5,4.5,-176);box(2.6,.2,.2,0x5d4037,-6.5,8.4,-176);for(const o of [-1.1,0,1.1])mesh(new THREE.CylinderGeometry(.08,.1,.3,8),0xeeeeee,-6.5+o,8.65,-176);
 box(1.2,1.5,.9,0x8a8f94,-6.5,.75,-164);plane(1.6,.7,textTex(["DANGER","HIGH VOLTAGE"],"#ffd54a","#111",256,128),-6.5,2.3,-163.5,Math.PI/2)});
lineman(-5.4,-174,Math.PI/2);lineman(-5.4,-166,Math.PI/2);

// ---- what you can do in them ----
let fire=null;
const drill=(key,energy,hours,money,msg)=>()=>{if(tired(energy))return;S.en-=energy;pass(hours);S.xp+=60;S.money+=money;toast(msg+" +Le "+money)};
Object.assign(ACTIONS,{
 barracks:()=>panel("Military Barracks",["“Halt! State your business, citizen.” Soldiers drill on the parade ground, and an army truck waits by the gate."],[
  ["Join the army training, 4 hours",drill("army",30,4,150,"Training done. The sergeant nods.")],["Salute the guard",()=>toast("The sentry salutes back.")]]),
 firestn:()=>panel("Fire Station",["“Emergency number: 999.” The fire engine is washed and ready."],[
  ["Join the fire drill, 3 hours",drill("fire",25,3,100,"Drill done. The captain is pleased.")],
  ["Donate Le 50 to the fire service",()=>{if(pay(50)){S.xp+=20;S.kindness=(S.kindness||0)+1;toast("The captain thanks you.")}}],
  ...(fire&&fire.phase==="burn"?[["Call 999: a house is burning!",()=>{fire.t=Math.max(fire.t,16);toast("📞 The fire service is on its way.")}]]:[])]),
 edsa:()=>panel("EDSA · Electricity Office",["“Power cuts and surges? Many cables are old. Report a fault and we will repair it.”"],[
  ["Report a bad power line",()=>{if(S.edsaFix>=S.day)return toast("Our crew is already repairing the lines.");S.edsaFix=S.day+3;S.xp+=30;S.money+=40;toast("Thank you. The crew fixes the lines. No power surges for 3 days. +Le 40")}],
  ["Work as a lineman, 4 hours",drill("edsa",30,4,220,"Cables checked.")],
  ["Ask about outages",()=>toast("The clerk: “Sometimes our light dey bad. Fire can start. Please report a fault.”")]])});

// ---- sparks, surge and fire ----
const veil=document.createElement("div");veil.style.cssText="position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:3;transition:opacity .08s";document.body.append(veil);
const flicker=n=>{if(n<=0){veil.style.opacity=0;return}veil.style.opacity=n%2?.75:0;if(n%2&&typeof tone==="function")tone(160+n*30,.1,"sawtooth",.12);setTimeout(()=>flicker(n-1),110)};
const glow=new THREE.PointLight(0xff7a2a,0,26);scene.add(glow);
const FL=[0xff4500,0xff8c00,0xffc107],cone=new THREE.ConeGeometry(.55,1.6,7),puff=new THREE.SphereGeometry(.8,8,6),drop=new THREE.SphereGeometry(.09,6,5);
const HOUSES=[];for(let z=-60;z<=62;z+=13)HOUSES.push({z,right:true});for(let z=-56;z<=60;z+=20)HOUSES.push({z:z+1,right:false});
const scars=[];
function startFire(p){if(S.edsaFix>=S.day)return false;
 const pool=HOUSES.filter(h=>Math.abs(h.z-p.z)<110&&Math.abs(h.z-p.z)>18);if(!pool.length)return false;
 const h=pick(pool),fx=h.right?28.8:-9.2,g=new THREE.Group();g.position.set(fx,0,h.z);at(h.z,()=>scene.add(g));
 const flames=[];for(let i=0;i<9;i++){const m=mesh(cone,FL[i%3],0,rnd(1,4.2),rnd(-3,3),g);m.castShadow=false;m.material=new THREE.MeshBasicMaterial({color:FL[i%3]});flames.push({m,ph:rnd(0,6),y:m.position.y})}
 const smoke=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(puff,new THREE.MeshBasicMaterial({color:0x2a2a2a,transparent:true,opacity:.45,depthWrite:false}));g.add(m);smoke.push({m,t:i/8})}
 const drops=[];for(let i=0;i<14;i++){const m=new THREE.Mesh(drop,new THREE.MeshBasicMaterial({color:0xaee4ff}));m.visible=false;scene.add(m);drops.push(m)}
 fire={...h,fx,g,flames,smoke,drops,t:0,phase:"burn",spray:0,helped:0,k:1,path:null,sx:h.right?19:5};
 flicker(6);toast("⚡ EDSA power surge! Sparks fly…");setTimeout(()=>toast("🔥 A house is on fire! The wiring was bad. Call 999 or help."),1800);return true}
const NEAR=(a,b,x,z)=>Math.hypot(a-x,b-z);
function dispatch(){fire.phase="go";fire.path=[{x:19,z:REST.z},{x:fire.sx,z:fire.z-(fire.right?5:3)}];toast("🚒 The fire engine is racing to the fire!")}
function drive(dt,path){let t=path[0];if(!t)return true;const dx=t.x-engine.position.x,dz=t.z-engine.position.z,d=Math.hypot(dx,dz);
 if(d<.6){path.shift();return !path.length}engine.rotation.y=Math.atan2(dx,dz);engine.position.x+=dx/d*Math.min(d,16*dt);engine.position.z+=dz/d*Math.min(d,16*dt);return false}
function finishFire(){fire.phase="out";const s=new THREE.Mesh(new THREE.BoxGeometry(.06,3.4,6.5),new THREE.MeshBasicMaterial({color:0x14100c,transparent:true,opacity:.55}));
 s.position.set(fire.right?-.1:.1,3,0);fire.g.add(s);fire.fighters=false;fire.out=0;
 toast("🧯 The fire is out. EDSA must fix its lines.");fire.path=[{x:19,z:REST.z},{x:REST.x,z:REST.z}];fire.phase="return";fire.leave=[{x:fire.sx,z:fire.z-3}]}
function help(){if(tired(5))return;S.en-=5;fire.helped++;fire.spray=Math.max(0,fire.spray-6);S.xp+=20;S.money+=20;S.kindness=(S.kindness||0)+1;toast("You pass buckets of water. +Le 20")}
const cars0=()=>typeof cars==="object"?cars:[];

// ---- every frame ----
const f0=extraFrame;let clock=0,nextSurge=70;
extraFrame=(dt,p)=>{f0(dt,p);if(paused)return;clock+=dt;
 const tm=performance.now()/200|0;for(const s of sirens){const near=Math.abs(s.a.parent&&s.a.parent.visible===false?1e9:0)<1;s.a.visible=s.b.visible=true;s.a.material.color.setHex(tm%2?0xff2020:0x300000);s.b.material.color.setHex(tm%2?0x000030:0x2040ff)}
 for(const o of idle){const g=o.g;if(!g.parent||!g.parent.visible)continue;walk(g,dt,0);const h=g.userData.head;if(h){o.p+=dt;h.rotation.y=Math.sin(o.p*.5)*.5}}
 if(!inside&&!fire&&clock>nextSurge){if(!startFire(p))nextSurge=clock+40;else nextSurge=1e9}
 if(!fire){glow.intensity=0;return}
 const F=fire,t=performance.now()/1000;
 for(const q of F.flames){q.m.scale.set(.8+Math.sin(t*9+q.ph)*.25,(.7+Math.sin(t*7+q.ph*2)*.35)*F.k,.8+Math.cos(t*8+q.ph)*.25);q.m.position.y=q.y*F.k}
 for(const s of F.smoke){s.t=(s.t+dt*.12)%1;s.m.position.set((F.right?1:-1)*s.t*2.5,4+s.t*11,Math.sin(s.t*6+s.t)*2);s.m.scale.setScalar(.8+s.t*2.4);s.m.material.opacity=(1-s.t)*.45*F.k}
 glow.position.set(F.fx+(F.right?-2:2),3,F.z);glow.intensity=F.k*(1.6+Math.sin(t*14)*.4);
 if(F.phase==="burn"){F.t+=dt;if(F.t>=16)dispatch()}
 else if(F.phase==="go"){if(drive(dt,F.path)){F.phase="spray";F.spray=22;
   crew.forEach((c,i)=>{const side=F.right?1:-1;c.e.g.position.set(F.fx+(F.right?-2.2:2.2),.1,F.z-1.4+i*2.8);c.e.g.rotation.y=F.right?Math.PI/2:-Math.PI/2});toast("The fire fighters begin spraying water.")}}
 else if(F.phase==="spray"){F.spray-=dt;
  F.drops.forEach((m,i)=>{const c=crew[i%2].e.g.position,u=((t*1.7+i/7)%1);m.visible=true;m.position.set(c.x+(F.fx-c.x)*u,1.5+Math.sin(u*Math.PI)*1.1+u*1.2,c.z+(F.z+(i%3-1)*1.4-c.z)*u)});
  F.k=Math.max(.15,Math.min(1,F.spray/22+.15));if(F.spray<=0){F.drops.forEach(m=>m.visible=false);F.k=0;finishFire()}}
 else if(F.phase==="return"){crew.forEach(c=>{c.e.g.position.set(c.home.x,.1,c.home.z);c.e.g.rotation.y=c.home.ry});F.k=Math.max(0,F.k-dt);
  if(drive(dt,F.path)){engine.rotation.y=Math.PI;F.g.parent&&F.g.parent.remove(F.g);F.drops.forEach(m=>scene.remove(m));fire=null;nextSurge=clock+rnd(160,300)}}
 // everyone waits while the engine is on the road
 if(F.phase==="go"||F.phase==="spray")for(const c of cars0()){const dz=Math.abs(c.g.position.z-engine.position.z);if(dz<14&&Math.abs(c.g.position.x-engine.position.x)<7){if(c.fz===undefined)c.fz=c.g.position.z;c.g.position.z=c.fz}else c.fz=undefined}};

const n0=extraNear;
extraNear=p=>{if(!inside){
  if(fire&&(fire.phase==="burn"||fire.phase==="go"||fire.phase==="spray")&&NEAR(p.x,p.z,fire.fx+(fire.right?-3:3),fire.z)<8)return {label:"Help fight the fire",fn:help};
  for(const h of huts)if(Math.hypot(p.x-h.x,p.z-h.z)<3)return {label:"Talk to the officer",fn:()=>panel("Police checkpoint",["“Good day. Just checking vehicles. Drive carefully, and stop when the government convoy passes.”"],[["Show my papers",()=>toast("“All in order. You can go.”")],["Ask the way",()=>toast("“Straight on. Freetown is behind you, Waterloo is ahead.”")]])}}
 return n0(p)};
Object.assign(KRIO,{"Help fight the fire":"Ɛlp tɔn di faya","Talk to the officer":"Tɔk to di ɔfisa"});
})();
