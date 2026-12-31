// More like real Sierra Leone: the Cotton Tree and Freetown landmark signs, national-flag poles, Krio greetings and sayings.
"use strict";
(()=>{
const FLAG=[0x1eb53a,0xffffff,0x0072c6];
function flagPole(x,z){box(.1,6,.1,0x666666,x,3,z);for(let i=0;i<3;i++)box(.04,.38,1.5,FLAG[i],x,5.6-i*.38,z+.8)}
// the Cotton Tree: a huge buttressed trunk and a wide crown, on the left side near the city centre
function cottonTree(z){const x=-9.3;
 for(let i=0;i<6;i++){const a=i/6*6.283,b=box(.5,3,1.6,0x8a7a68,x+Math.cos(a)*.9,1.4,z+Math.sin(a)*.9);b.rotation.y=-a}
 mesh(new THREE.CylinderGeometry(1,1.5,12,12),0x9a8a76,x,6,z);
 for(const [dx,dy,dz,r] of [[0,15,0,7.5],[-5,13,2,5.5],[5,13.5,-2,6],[1,18,3,5],[-3,12.5,-5,5]])mesh(new THREE.IcosahedronGeometry(r,1),0x2f6a2a,x+dx,dy,z+dz);
 plane(5,1.1,textTex(["THE COTTON TREE · FREETOWN"],"#0d3b7a","#fff",1024,224),x+1.8,2.6,z+.2,Math.PI/2)}
// signs for real Freetown places
const sign=(z,x,lines,bg)=>{box(.14,3.2,.14,0x555555,x,1.6,z);plane(4.6,1.1,textTex(lines,bg,"#fff",1024,240),x,3.5,z+.1,0)};
at(-60,()=>{cottonTree(-60)});
at(-120,()=>{sign(-120,6.5,["SIAKA STEVENS STREET"],"#0d3b7a")});
at(-5,()=>{sign(-5,6.5,["TOWER HILL →"],"#136f3a")});
for(let z=-40;z<=60;z+=40)at(z,()=>{flagPole(7.2,z)});
// Krio sayings people say when you walk by
const SAY=["Kushe!","Aw di bodi?","Aw yu de?","Tenki, ma!","Wetin dae happen?","Wi go si bak.","Na so!","Yu dɔn kam!","Gɔd bles yu!","Aw di kos?","Yu fayn tide!"];
let t=60;const f0=extraFrame;extraFrame=(dt,p)=>{f0(dt,p);t-=dt;if(t<0){t=rnd(50,90);if(!inside&&!paused)toast("💬 “"+pick(SAY)+"”")}};
Object.assign(KRIO,{"Kushe!":"Kushe!","Big Market":"Big Mak\u025Bt","Talk to trader":"T\u0254k to di tr\u025Bda","Salone Bank":"Salone Bank"});

// ---- more human movement: the body twists as people walk, breathes when still, and heads look around ----
const walk0=walk;let clk=0;
function parts(g){const u=g.userData;if(u.hp)return u.hp;const h={chest:null,hips:null,head:[],lean:[]};
 for(const c of g.children){const m=c.geometry;if(!m)continue;if(m===chest)h.chest=c;else if(m===HUMAN.hips)h.hips=c;else if(m===HUMAN.neck||m===headGeo||c.material===HUMAN.hairMat||(m.parent&&0))h.head.push(c)}
 for(const c of h.head)c.userData.by=c.position.y;
 return u.hp=h}
walk=function(g,dt,speed){walk0(g,dt,speed);const u=g.userData;if(!u||!u.leg)return;let h;try{h=parts(g)}catch(e){return}
 if(!h.chest)return;clk+=0;const T=performance.now()/1000,k=speed?Math.min(1,.45+speed/9):0,ph=u.t*0+(u.ph??=Math.random()*6.28);
 const sw=Math.sin(u.t);
 h.chest.rotation.y=-sw*.14*k;if(h.hips)h.hips.rotation.y=sw*.1*k;
 h.chest.rotation.z=sw*.025*k;h.chest.rotation.x=k*.05;
 const br=Math.sin(T*1.7+ph)*.007;h.chest.scale.y=1+br*(1-k*.6);
 for(const c of h.head){c.rotation.y=k?-sw*.05:Math.sin(T*.35+ph)*.28*Math.max(0,Math.sin(T*.11+ph*2));c.rotation.x=k?.03:Math.sin(T*.5+ph)*.02}
 if(!k){u.arm[0].rotation.z=Math.sin(T*1.7+ph)*.01;u.arm[1].rotation.z=-Math.sin(T*1.7+ph)*.01}};

// ---- real Freetown skyline: black water tanks and dishes on roofs, tin-roof homes up the hillsides, old Krio board houses ----
const TIN=[0x8f4a30,0x7d8389,0xa3603c,0x4a6a8a,0x9c3b2e,0x5f7a4d];
function tank(x,y,z){for(const [a,b] of [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])box(.08,.8,.08,0x555555,x+a,y+.4,z+b);mesh(new THREE.CylinderGeometry(.75,.75,1.3,14),0x15191c,x,y+1.45,z);mesh(new THREE.CylinderGeometry(.6,.7,.15,14),0x15191c,x,y+2.15,z)}
function dish(x,y,z){box(.06,.8,.06,0x888888,x,y+.4,z);const d=mesh(new THREE.SphereGeometry(.45,10,6,0,Math.PI*2,0,Math.PI/2.6),0xe8e8e8,x,y+.95,z);d.rotation.x=-1.9}
for(const h of window.HOUSES||[])if(h.h>5.5&&Math.random()<.6)at(h.z,()=>{const y=h.h+.35,x=h.x+rnd(-h.w/4,h.w/4),z=h.z+rnd(-h.d/4,h.d/4);Math.random()<.65?tank(x,y,z):dish(x,y,z)});
function shack(x,y,z,ry,c){const g=new THREE.Group(),w=rnd(1.8,2.8),d=rnd(1.6,2.4),col=pick(["#e7e1d3","#b8d4ea","#f1d6a8","#d6c6a8","#c9d8c0"]);
 box(w,1.5,d,facade(col,w,2.6,d),0,.75,0,g);const r=box(w+.5,.12,d+.5,TIN[Math.random()*TIN.length|0],0,1.6,0,g);r.rotation.z=rnd(-.12,.12);box(.5,.9,.06,0x4a3a2c,0,.45,d/2+.02,g);
 g.position.set(x,y,z);g.rotation.y=ry;scene.add(g);return g}
for(const [hx,hz,r,hh] of [[-165,-115,45,30],[165,-105,35,22],[-165,-200,40,24],[170,-300,45,26]])at(hz,()=>{for(let i=0;i<46;i++){const a=rnd(0,6.283),f=rnd(.08,.62),rad=r*(1-f)*.9;shack(hx+Math.cos(a)*rad,-2+f*hh,hz+Math.sin(a)*rad,-a+Math.PI/2)}});
// old Krio board houses: painted wood, a veranda with posts, a tin roof
function boardHouse(x,z,c){box(6,.5,5.5,0x6e6258,x,.25,z);box(5.4,3.6,4.6,facade(c,5.4,3.6,4.6),x,2.3,z);
 box(5.6,.15,1.8,0x8a6a45,x,.7,z-3.1);for(const px of [-2.6,0,2.6])box(.14,2.8,.14,0xf1ece0,x+px,2.1,z-3.8);box(5.9,.12,.12,0xf1ece0,x,1.2,z-3.8);
 const r=box(6.2,.18,7,0x8f4a30,x,4.6,z-.6);r.rotation.x=.09;box(1,1.8,.06,0x3d2a1c,x,1.6,z-2.35)}
for(const z of [-55,-25,15,40])at(z,()=>boardHouse(-27,z,pick(["#e7e1d3","#d9c8a0","#c7d9e0"])));

// ---- street cooking: charcoal grills with roasting corn and fish, rising smoke, and lantern light after dark ----
const glowTex=canvasTex(64,64,g=>{const p=g.createRadialGradient(32,32,0,32,32,32);p.addColorStop(0,"#ffffffff");p.addColorStop(1,"#ffffff00");g.fillStyle=p;g.fillRect(0,0,64,64)});
const GR=[];
function grill(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 mesh(new THREE.CylinderGeometry(.42,.34,.55,12),0x2a2a2a,0,.3,0,g);
 const ember=mesh(new THREE.CylinderGeometry(.36,.36,.05,12),0xff5a1a,0,.58,0,g);
 box(.75,.03,.55,0x444444,0,.64,0,g);
 for(let i=0;i<4;i++)mesh(new THREE.CylinderGeometry(.045,.04,.28,6),pick([0xe6c84a,0xe6c84a,0x8a5a2e]),-.25+i*.17,.7,0,g).rotation.z=Math.PI/2;
 box(1.3,.05,.6,0x6b4a2e,.9,.8,0,g);box(.06,.8,.06,0x6b4a2e,.35,.4,.25,g);box(.06,.8,.06,0x6b4a2e,1.45,.4,.25,g); // little table
 const seller=person(pick([0xc62828,0x6a1b9a,0x1565c0,0xef6c00]),0x333333,pick([0x6b4330,0x7a4f37]));womanly(seller);seller.position.set(x+.2,.1,z+1.1);seller.rotation.y=Math.PI*(x>10?.5:-.5);
 const lamp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffb347,transparent:true,depthWrite:false,opacity:0}));lamp.scale.set(3.4,3.4,1);lamp.position.set(x,1.6,z);scene.add(lamp);
 const sm=[];for(let i=0;i<6;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xbfbfbf,transparent:true,depthWrite:false,opacity:0}));sp.scale.set(.5,.5,1);scene.add(sp);sm.push(sp)}
 GR.push({x,z,ember,lamp,sm,seller})}
for(const [x,z] of [[22.4,-38],[-2.4,-86],[22.4,-146],[-2.4,22],[22.4,40]])at(z,()=>grill(x,z));
const fa=extraFrame;extraFrame=(dt,p)=>{fa(dt,p);const T=performance.now()/1000,h=S.hour,night=h>=18.3||h<5.8;
 for(const q of GR){q.ember.material.color.setHSL(.04+.02*Math.sin(T*3+q.x),1,.38+.1*Math.sin(T*7+q.z));q.lamp.material.opacity=night?.5+.1*Math.sin(T*9+q.z):0;
  q.sm.forEach((sp,i)=>{const t=(T*.25+i/6)%1;sp.position.set(q.x+Math.sin(i*5+T)*.15+t*.6,.9+t*2.6,q.z);sp.scale.setScalar(.4+t*1.4);sp.material.opacity=(1-t)*.28;walk(q.seller,0,0)})}};

// ---- harmattan: December to February the air turns dusty and the horizon goes hazy ----
const mo=new Date().getMonth(),HARM=mo===11||mo<=1,haze=new THREE.Color(.78,.68,.52);
const fh=extraFrame;extraFrame=(dt,p)=>{fh(dt,p);if(HARM){const d=Math.max(0,Math.min(1,Math.sin((S.hour-5)/15*Math.PI)*1.6));scene.fog.far*=.7;scene.fog.near*=.55;scene.fog.color.lerp(haze,.45*d)}};
// ---- the video club: a tin shack where the neighbourhood watches the football on one TV, cheering at goals ----
function videoClub(x,z){const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 box(5,3,.2,0x7d8389,-1.5,1.5,-2,g);box(.2,3,4.2,0x7d8389,-4,1.5,0,g);const rf=box(5.6,.15,5,0x8f4a30,-1.5,3.1,0,g);rf.rotation.z=.08;
 const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.4),textTex(["LIVE · PREMIER LEAGUE","ARSENAL 1 - 0 CHELSEA"],"#1b6d34","#fff",512,300));scr.position.set(-3.85,1.9,0);scr.rotation.y=Math.PI/2;g.add(scr);
 plane(3,.8,textTex(["VIDEO CLUB · Le 2,000"],"#b3261e","#fff",512,140),.95,3.2,0,Math.PI/2,g);
 const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x8fd8ff,transparent:true,depthWrite:false,opacity:.35}));glow.scale.set(6,5,1);glow.position.set(-2.5,1.9,0);g.add(glow);
 for(const bz of [-1.2,1.2])box(.4,.4,2.2,0x6b4a2e,-1.2+bz*0,.3,bz*1.0,g);
 const sit=[];for(let i=0;i<5;i++){const p=person(pick([0xc62828,0x1565c0,0xfdd835,0x1b8f4d,0xffffff]),pick([0x24385e,0x333333]),pick([0x6b4330,0x7a4f37,0x55301f]));
  p.position.set(x-.6-(i%2)*.8+ -0,.0,z+(i-2)*.9);p.rotation.y=-Math.PI/2;const u=p.userData;u.leg.forEach(l=>l.rotation.x=-1.45);u.knee.forEach(k=>k.rotation.x=1.45);p.position.y=-.32;scene.add(p);sit.push(p)}
 return {x,z,glow,sit,t:rnd(10,25)}}
let VC;at(84,()=>{VC=videoClub(4,84)});
const fv=extraFrame;extraFrame=(dt,p)=>{fv(dt,p);if(!VC)return;VC.glow.material.opacity=.3+.12*Math.sin(performance.now()/90);VC.t-=dt;
 if(VC.t<0){VC.t=rnd(25,50);VC.sit.forEach(q=>q.userData.cheer=1.2);if(Math.hypot(hero.position.x-VC.x,hero.position.z-VC.z)<30)toast("📺 “GOAL!!! Wetin dat!”")}
 VC.sit.forEach(q=>{const c=q.userData.cheer||0;if(c>0){q.userData.cheer=c-dt;q.userData.arm[0].rotation.x=q.userData.arm[1].rotation.x=-2.6;q.position.y=-.32+Math.abs(Math.sin(performance.now()/90))*.08}else{q.userData.arm[0].rotation.x=q.userData.arm[1].rotation.x=-.3}})};

// ---- controls feel: the stick glows while held, the camera widens when you run, buttons buzz, money pulses, toasts slide in ----
const stk=document.getElementById("stick");
if(stk){stk.addEventListener("pointerdown",()=>stk.classList.add("drag"));for(const n of ["pointerup","pointercancel"])stk.addEventListener(n,()=>stk.classList.remove("drag"))}
document.addEventListener("pointerdown",e=>{if(e.target.closest&&e.target.closest("button")&&navigator.vibrate)try{navigator.vibrate(8)}catch(_){}},true);
const toast1=toast;toast=m=>{toast1(m);const e=document.getElementById("toast");if(e){e.style.animation="none";void e.offsetWidth;e.style.animation=""}};
let lastMoney=S.money;const hud1=hud;hud=function(){hud1.apply(this,arguments);if(S.money!==lastMoney){lastMoney=S.money;const m=document.getElementById("money");if(m){m.classList.remove("pulse");void m.offsetWidth;m.classList.add("pulse")}}};
const fc=extraFrame;extraFrame=(dt,p)=>{fc(dt,p);const moving=Math.hypot(move.x,move.y)>.2||keys.KeyW||keys.KeyA||keys.KeyS||keys.KeyD||keys.ArrowUp||keys.ArrowDown||keys.ArrowLeft||keys.ArrowRight,tf=running&&moving?70:60;
 if(Math.abs(cam.fov-tf)>.05){cam.fov+=(tf-cam.fov)*Math.min(1,dt*6);cam.updateProjectionMatrix()}};

// ---- loading: hide the boot screen once the first frame is ready; phones start in light mode (no shadows, sharper-per-pixel off) ----
let booted=false;const fb=extraFrame;extraFrame=(dt,p)=>{fb(dt,p);if(!booted){booted=true;const b=document.getElementById("boot");if(b){b.classList.add("out");setTimeout(()=>b.remove(),700)}}};
if(matchMedia("(pointer:coarse)").matches||(navigator.hardwareConcurrency||8)<=4||screen.width<700){light=true;sun.castShadow=false;renderer.setPixelRatio(1);resize()}
})();
