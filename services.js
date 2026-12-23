// The forces and services: soldiers and barracks, police station and checkpoint, the fire force, and EDSA light (which goes off and can start fires).
"use strict";
const ARMY=(()=>{
const OLIVE=0x4b5320,DARK=0x2f3618,KHAKI=0x6b6b3a,skins3=[0x6b4330,0x7a4f37,0x55301f];
const helmetG=new THREE.SphereGeometry(.152,14,8,0,Math.PI*2,0,Math.PI*.52);
function soldier(parent,x,y,z,ry){const g=person(OLIVE,DARK,pick(skins3)),u=g.userData;u.noBelt=false;
 mesh(helmetG,DARK,0,2.005,0,g);box(.07,.09,.72,0x161616,.04,1.3,.27,g).rotation.y=1.15;box(.06,.2,.1,0x161616,-.06,1.2,.27,g);
 u.arm[0].rotation.x=u.arm[1].rotation.x=-.35;u.elbow[0].rotation.x=u.elbow[1].rotation.x=-1.3;g.position.set(x,y,z);g.rotation.y=ry||0;parent.add(g);return g}
function officer(parent,x,y,z,ry){const g=person(0x14275a,0x0b1430,pick(skins3));mesh(new THREE.CylinderGeometry(.135,.15,.09,14),0x0b1430,0,2.12,0,g);box(.2,.02,.1,0x0b1430,0,2.085,.15,g);
 g.position.set(x,y,z);g.rotation.y=ry||0;parent.add(g);return g}
// open army pickup with soldiers seated in the back
function pickup(){const g=new THREE.Group(),p=paint(OLIVE),r=.46,l=2.6;
 side([[-l,.55],[l,.55],[l,1.15],[1.5,1.28],[-l,1.2]],2.0,p,g,[[-1.6,r*1.2,r],[1.6,r*1.2,r]]);
 side([[0,1.24],[1.6,1.24],[1.05,2.05],[0,2.08]],1.8,p,g);side([[.18,1.38],[1.4,1.36],[1.02,1.92],[.18,1.94]],1.86,glass,g);
 for(const x of [-.96,.96])box(.09,.42,2.3,DARK,x,1.42,-1.35,g);box(2,.42,.09,DARK,0,1.42,-2.55,g);
 for(const x of [-1.02,1.02])for(const z of [-1.6,1.6]){mesh(CARS.tyre(r),0x141414,x,r,z,g).rotation.z=Math.PI/2;mesh(CARS.rim(r),CARS.chrome,x,r,z,g).rotation.z=Math.PI/2}
 CARS.trim(g,{w:2,l,y:.9,m:[1.35,1.45],seams:[.15],top:1.2});
 for(const x of [-.62,.62])for(const z of [-.75,-1.85]){const s=soldier(g,x,.55,z,x<0?-Math.PI/2:Math.PI/2);s.scale.setScalar(.8);const u=s.userData;u.leg[0].rotation.x=u.leg[1].rotation.x=-1.45;u.knee[0].rotation.x=u.knee[1].rotation.x=1.45}
 return g}
return {soldier,officer,pickup,OLIVE,DARK,KHAKI}})();

const POWER={on:true,t:100};
(()=>{
const skins3=[0x6b4330,0x7a4f37,0x55301f],helmetG=new THREE.SphereGeometry(.152,14,8,0,Math.PI*2,0,Math.PI*.52),{soldier,officer,pickup,OLIVE,DARK,KHAKI}=ARMY,group=z=>{const g=new THREE.Group();g.position.set(0,0,0);g.userData.z=z;scene.add(g);return g},nearby=[];
const put=(z,fn)=>{const g=group(z);fn(g);nearby.push(g);return g};
const sign=(g,lines,bg,fg,w,h,x,y,z,ry)=>plane(w,h,textTex(lines,bg,fg,512,Math.round(512*h/w)),x,y,z,ry,g);
const block=(g,x,z,w,h,d,c)=>{box(w,h,d,facade(c),x,h/2,z,g);box(w+.6,.25,d+.6,0x8a3b2b,x,h+.12,z,g)};
const once=(k,fn)=>()=>{if(S[k]===S.day)return toast("You did that today. Come back tomorrow.");S[k]=S.day;fn()};
const work=(k,energy,hours,pay_,msg)=>once(k,()=>{if(tired(energy))return;S.en-=energy;pass(hours);S.money+=pay_;S.xp+=30;toast(msg+" +Le "+pay_)});
const PI2=Math.PI/2;

// ---- military barracks ----
const march=[];
PLACES.push({id:"barracks",name:"Military Barracks",z:-372,x:-3.4});
put(-372,g=>{box(17,.06,26,0x8a6a45,-12.6,.06,-372,g);
 for(const z of [-384.5,-359.5])box(16,1.5,.3,KHAKI,-12.4,.75,z,g);for(const [z,d] of [[-379.5,10],[-364.5,10]])box(.3,1.5,d,KHAKI,-4.3,.75,z,g);
 for(const z of [-374.6,-369.4])box(.5,2.8,.5,0xf5f5f5,-4.3,1.4,z,g);box(.3,.7,5.6,DARK,-4.3,3,-372,g);sign(g,["MILITARY BARRACKS","Republic of Sierra Leone Armed Forces"],"#2f3618","#fff",5.4,.9,-4.12,3,-372,PI2);
 block(g,-18,-378,5,3.6,10,"#d9d2c0");block(g,-18,-365,5,3.6,9,"#d9d2c0");
 box(.1,6,.1,0xcccccc,-8,3,-372,g);[0x1eb53a,0xffffff,0x0072c6].forEach((c,i)=>box(1.4,.3,.05,c,-7.25,5.8-i*.3,-372,g));
 for(let i=0;i<8;i++){const s=soldier(g,-13+(i%4)*1.4,.1,i<4?-379:-377.2,0);march.push({g:s,x:s.position.x,z:s.position.z})}
 for(const z of [-374,-370])soldier(g,-3.6,.1,z,PI2);
 const t=pickup();t.position.set(-9,0,-363);t.rotation.y=PI2;g.add(t)});
ACTIONS.barracks=()=>panel("Military Barracks","The guard at the gate asks your business.",[
 ["Greet the soldiers",()=>toast(S.president?"The whole parade salutes: “Your Excellency, sir!”":"The soldier nods: “Kushe. Move along, civilian.”")],
 ["Morning drill (fitness)",once("drilled",()=>{if(tired(25))return;S.en-=25;S.hp=Math.min(100,S.hp+20);S.xp+=40;pass(2);toast("Left, right, left! Health +20")})],
 ["Work: help in the kitchen",work("mess",20,4,220,"Food served to the soldiers.")]]);

// ---- police station (at Police Headquarters) ----
put(-130,g=>{for(const z of [-135,-125.5]){const c=buildCar("suv",0x1c3d7a,0xf5f5f5);box(.5,.14,.3,0xd32f2f,-.3,2,.0,c);box(.5,.14,.3,0x1565c0,.3,2,0,c);c.position.set(20.1,0,z);g.add(c)}
 officer(g,23.6,.1,-127.5,-PI2);officer(g,23.6,.1,-132.5,-PI2);sign(g,["POLICE STATION","Open 24 hours"],"#0b2a5b","#fff",4,.8,25.8,2.5,-130,-PI2)});
ACTIONS.police=()=>panel("Police Station","“Good day. What is your matter?”",[
 ["Report a problem",()=>toast("The officer wrote it in the station book.")],
 ["Report a fire",()=>fire?toast("“We have called the fire force!”"):toast("“No fire reported now. Stay alert.”")],
 ["Work a patrol shift",work("patrol",30,4,320,"Patrol done.")]]);

// ---- police checkpoint on the road ----
const CHECK=-354;let passed=0;
put(CHECK,g=>{for(const x of [6.4,19.6]){for(let i=-2;i<=2;i++){mesh(new THREE.CylinderGeometry(.28,.32,.8,12),i%2?0xd32f2f:0xf5f5f5,x+(x<10?.9:-.9),.4,CHECK+i*1.1,g)}}
 box(.5,.6,.5,0xd32f2f,13,.3,CHECK,g);box(.55,.12,.55,0xf5f5f5,13,.45,CHECK,g);
 box(2,.15,2.4,0x0b2a5b,4.4,2.7,CHECK,g);for(const x of [3.5,5.3])for(const z of [-1.1,1.1])box(.1,2.6,.1,0x555555,x,1.3,CHECK+z,g);
 sign(g,["POLICE CHECKPOINT","STOP"],"#0b2a5b","#fdd835",4,1,4.4,3.3,CHECK+1.25,0);
 officer(g,5.6,.1,CHECK+.5,PI2);officer(g,6.2,.1,CHECK-1.8,0);officer(g,20.4,.1,CHECK,-PI2);soldier(g,20.6,.1,CHECK+2.4,-PI2)});
function checkpoint(){panel("Police checkpoint",S.president?"The officers stand to attention.":"“Good day. Where are you going?”",S.president?[["Accept the salute",()=>toast("“All correct, Your Excellency!”")]]:[
 ["Show your ID card",()=>{passed=S.day;S.xp+=5;toast("“Your papers are correct. Safe journey.”")}],
 ["Greet the officers",()=>toast("“Kushe! Drive with care.”")]])}

// ---- fire force ----
const STATION=-322;
PLACES.push({id:"firehq",name:"Fire Force Station",z:STATION,x:22.4});
function fireTruck(){const g=new THREE.Group(),p=paint(0xc62828),r=.5;
 side([[-3.4,.6],[3.4,.6],[3.4,1.3],[-3.4,1.3]],2.2,p,g,[[-2.2,r*1.2,r],[2.3,r*1.2,r]]);side([[1.5,1.25],[3.4,1.25],[3.2,2.6],[1.5,2.65]],2.2,p,g);side([[1.75,1.7],[3.32,1.68],[3.18,2.4],[1.75,2.42]],2.24,glass,g);
 box(2.2,1.3,4.6,p,0,1.95,-1,g);for(const x of [-1.12,1.12])for(const z of [-2.4,-1,.4])box(.03,.9,1.2,0xb8bcc2,x,1.9,z,g);
 for(const x of [-.45,.45])box(.08,.08,4.8,0xd7dbe0,x,2.75,-.9,g);for(let z=-3.2;z<=1.4;z+=.5)box(.9,.05,.06,0xd7dbe0,0,2.75,z,g);
 for(const x of [-1.1,1.1])for(const z of [-2.2,2.3]){mesh(CARS.tyre(r),0x141414,x,r,z,g).rotation.z=Math.PI/2;mesh(CARS.rim(r),CARS.chrome,x,r,z,g).rotation.z=Math.PI/2}
 CARS.trim(g,{w:2.2,l:3.4,y:.95,m:[3.2,1.8],top:1.3});const red=new THREE.MeshBasicMaterial({color:0xff2020});for(const x of [-.6,.6])mesh(new THREE.BoxGeometry(.4,.16,.3),red,x,2.75,2.2,g);
 sign(g,["FIRE FORCE · 019"],"#c62828","#fff",3.4,.5,1.15,1.2,-1,PI2);sign(g,["FIRE FORCE · 019"],"#c62828","#fff",3.4,.5,-1.15,1.2,-1,-PI2);return g}
const truck=fireTruck(),fighters=[];
put(STATION,g=>{box(2.6,.06,4,0xffd54a,22.4,.13,STATION,g);block(g,31,STATION,8,5.5,13,"#e8b4a0");for(const z of [-3.4,3.4])box(.1,3.4,4.4,0x7a1f1f,26.95,1.7,STATION+z,g);
 sign(g,["FIRE FORCE STATION"],"#c62828","#fff",9,1.2,26.9,4.4,STATION,-PI2)});
function parkTruck(){truck.position.set(21.4,0,STATION+3.4);truck.rotation.y=-PI2}
parkTruck();scene.add(truck);
for(let i=0;i<2;i++){const f=person(0x8a1c1c,0x2b2b2b,pick(skins3));mesh(helmetG,0xfdd835,0,2.005,0,f);box(.4,.05,.02,0xfdd835,0,1.4,.17,f);f.visible=false;scene.add(f);fighters.push(f)}
ACTIONS.firehq=()=>panel("Fire Force Station",fire?"The alarm is ringing!":"“We are ready, day and night.”",[
 ["Train with the fire fighters",once("fireTrain",()=>{if(tired(20))return;S.en-=20;pass(3);S.xp+=40;toast("You learned to handle the hose.")})],
 ["Work a shift",work("fireShift",30,6,350,"Shift done.")]]);

// ---- EDSA: light, blackouts and the office ----
PLACES.push({id:"edsa",name:"EDSA Office",z:-322,x:-3.4});
put(-322,g=>{box(2.6,.06,4,0xffd54a,-3.4,.13,-322,g);block(g,-10,-322,7,5,11,"#f4f1ea");box(.1,2.4,1.5,0x4e342e,-6.45,1.2,-322,g);
 sign(g,["EDSA","Electricity Distribution and Supply Authority"],"#0d3b7a","#fdd835",9,1.5,-6.4,3.9,-322,PI2);
 for(const z of [-328,-316]){box(.2,6.5,.2,0x5d4a37,-5.6,3.25,z,g);box(1.4,.1,.1,0x5d4a37,-5.6,6.2,z,g)}box(.6,.9,.7,0x6d7580,-5.6,4.8,-316,g);
 const w=person(0xef6c00,0x24385e,pick(skins3));mesh(helmetG,0xffffff,0,2.005,0,w);w.position.set(-4.9,.1,-317.5);w.rotation.y=PI2;g.add(w)});
function setPower(on,why){POWER.on=on;POWER.t=on?rnd(90,200):rnd(30,60);if(lampGlow)lampGlow.color.setHex(on?0xfff2b0:0x2a2a26);toast(why||(on?"💡 Light don come! Everybody shouts.":"🔌 EDSA light don off! Blackout."))}
ACTIONS.edsa=()=>panel("EDSA Office",POWER.on?"The light is on in your area.":"“Sorry for the blackout. Our team is working on it.”",[
 ["Report a fault",()=>{if(POWER.on)return toast("“No fault in your area now.”");POWER.t=Math.min(POWER.t,6);S.xp+=10;toast("“Thank you. The light will return soon.”")}],
 ["Buy prepaid light, Le 50",()=>{if(!pay(50))return;S.units=(S.units||0)+25;S.xp+=5;toast("Token loaded. You now have "+S.units+" units.")}],
 ["Work as a line technician",work("lineman",30,5,330,"Poles repaired.")],
 ["Ask about fire safety",()=>toast("“Switch off appliances during blackout. A surge can burn the house!”")]]);

// ---- house fires ----
const flameTex=(c0,c1)=>canvasTex(64,64,g=>{g.clearRect(0,0,64,64);const p=g.createRadialGradient(32,38,2,32,34,30);p.addColorStop(0,c0);p.addColorStop(.5,c1);p.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=p;g.fillRect(0,0,64,64)});
const sprite=(tex,add)=>new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,blending:add?THREE.AdditiveBlending:THREE.NormalBlending,toneMapped:false}));
const fx=new THREE.Group();scene.add(fx);fx.visible=false;
const fT=flameTex("rgba(255,250,200,1)","rgba(255,110,10,.85)"),sT=flameTex("rgba(40,40,40,.8)","rgba(60,60,60,.45)"),wT=flameTex("rgba(230,245,255,.95)","rgba(120,180,255,.5)");
const flames=Array.from({length:26},()=>{const s=sprite(fT,true);fx.add(s);return s}),smoke=Array.from({length:14},()=>{const s=sprite(sT);fx.add(s);return s}),water=Array.from({length:30},()=>{const s=sprite(wT,true);s.scale.set(.35,.35,1);fx.add(s);return s});
const glow=new THREE.PointLight(0xff7a20,0,30,1.5);scene.add(glow);
let fire=null,nextFire=rnd(150,280),clock=0;
function startFire(why){if(fire)return;const hz=hero.position.z,list=(window.HOUSES||[]).filter(h=>Math.abs(h.z-hz)<70&&Math.abs(h.z-hz)>8);if(!list.length)return;
 const h=pick(list),face=h.x<13?1:-1;fire={h,face,fx:h.x+face*h.w/2,power:1,state:"burn",wait:4,buckets:0};fx.visible=true;
 truck.position.set(14.1,0,STATION);
 toast("🔥 "+(why||"A house is on fire")+"! The fire force is coming.");siren()}
function fireFrame(dt){clock+=dt;if(!fire)return;const f=fire,h=f.h;
 flames.forEach((s,i)=>{const t=(clock*1.3+i*.37)%1,z=((i*.618)%1-.5)*h.d*.9,up=i%3===0;
  s.position.set(up?h.x+((i*.41)%1-.5)*h.w*.7:f.fx+f.face*.25,(up?h.h:h.h*.3+(i%4)*h.h*.17)+t*1.6,h.z+z);const k=(1.9-t*1.3)*f.power;s.scale.set(k,k*1.5,1);s.material.rotation=Math.sin(clock*7+i)*.25});
 smoke.forEach((s,i)=>{const t=(clock*.22+i/14)%1;s.position.set(h.x+f.face*t*2+Math.sin(i*5)*1.5,h.h+1+t*11,h.z+Math.cos(i*3)*2-t*3);const k=(1.5+t*5)*(.4+.6*f.power);s.scale.set(k,k,1);s.material.opacity=1-t});
 glow.position.set(f.fx+f.face*2,h.h*.7,h.z);glow.intensity=(2.2+Math.sin(clock*17)*.6)*f.power;
 const spraying=f.state==="spray";
 water.forEach((s,i)=>{s.visible=spraying;if(!spraying)return;const t=(clock*1.4+i/30)%1,x0=f.face>0?10.5:16,x1=f.fx;s.position.set(x0+(x1-x0)*t,1.5+(h.h*.75-1.5)*t+Math.sin(t*Math.PI)*2.2+Math.sin(i*9)*.12,h.z+Math.sin(i*4)*.3*t)});
 if(f.state==="burn"){f.wait-=dt;if(f.wait<=0){const d=h.z-truck.position.z,step=Math.min(Math.abs(d),22*dt)*Math.sign(d);truck.position.z+=step;truck.rotation.y=d>0?0:Math.PI;
   if(Math.abs(d)<.5){f.state="spray";truck.rotation.y=0;fighters.forEach((q,i)=>{q.visible=true;q.position.set((f.face>0?10.6:15.9)-i*.2*f.face,.1,h.z+(i?1.6:-1.6));q.rotation.y=f.face>0?-PI2:PI2;q.userData.arm[0].rotation.x=q.userData.arm[1].rotation.x=-1.4});toast("🚒 The fire fighters are spraying water.")}}}
 else{f.power-=dt/16;if(f.power<=.04)endFire()}}
function endFire(){box(.06,fire.h.h*.55,fire.h.d*.5,0x1a1512,fire.fx+fire.face*.04,fire.h.h*.62,fire.h.z,fx.parent);fire=null;fx.visible=false;glow.intensity=0;for(const q of fighters)q.visible=false;parkTruck();nextFire=rnd(220,420);toast("✅ The fire is out. The family is safe. Thank you, fire force!")}
function bucket(){if(!fire)return;if(tired(5))return;S.en-=5;fire.buckets++;fire.power-=.12;S.xp+=15;S.kindness=(S.kindness||0)+1;toast("🪣 You threw a bucket of water! +15 XP");if(fire.power<=.04)endFire()}

// ---- every frame ----
let shown=0;
const f0=extraFrame;
extraFrame=(dt,p)=>{f0(dt,p);
 if((shown-=dt)<0){shown=.5;for(const g of nearby)g.visible=!inside&&Math.abs(g.userData.z-p.z)<130;truck.visible=!inside&&(!!fire||Math.abs(STATION-p.z)<130)}
 if(paused)return;
 fireFrame(dt);
 POWER.t-=dt;if(POWER.t<=0){setPower(!POWER.on);if(POWER.on&&Math.random()<.35)startFire("Power surge! A house is burning")}
 if(!fire&&!inside&&(nextFire-=dt)<0){nextFire=rnd(220,420);startFire()}
 // drivers slow down for the checkpoint
 for(const c of cars){if(c.v0===undefined)c.v0=c.v;c.v=Math.abs(c.g.position.z-CHECK)<11?Math.min(c.v0,3):c.v0}
 march.forEach((m,i)=>{if(Math.abs(p.z+372)>70)return;const a=Math.sin(clock*.5);m.g.position.x=m.x+a*2;m.g.rotation.y=Math.cos(clock*.5)>0?PI2:-PI2;walk(m.g,dt,2.5)})};
const n0=extraNear;
extraNear=p=>{const r=n0(p);if(inside||paused||window.CONVOY)return r;
 if(fire&&Math.abs(p.z-fire.h.z)<6&&Math.abs(p.x-(fire.face>0?-3:24))<9)return {label:"Throw water on the fire",fn:bucket};
 if(Math.abs(p.z-CHECK)<4.5&&p.x>2.5&&p.x<8&&passed!==S.day)return {label:"Stop at the checkpoint",fn:checkpoint};
 return r};
window.SERVICES={startFire,setPower,fire:()=>fire};
})();
