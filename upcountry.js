// The bigger country: the road now runs far up-country, with boreholes, villages, grass and distant mountains.
"use strict";
(()=>{
// ---- more cars for the longer road ----
for(let i=0;i<10;i++){const dir=i%2?-1:1,x=dir>0?(i%4?10:11.9):(i%4===1?16:14.1),c=car(pick([0x1e56c9,0xc62828,0x1b8f4d,0x555a60,0xf5f5f5]),0xf5f1d0,x,dir);c.g.position.z=rnd(-770,-400);cars.push(c)}

// ---- the highway out to the village ----
for(let i=0;i<10;i++){const dir=i%2?-1:1,c=car(pick([0x1e56c9,0xc62828,0x1b8f4d,0xf5f5f5]),0xf5f1d0,dir>0?11.9:14.1,dir);c.g.position.z=rnd(-1570,-800);cars.push(c)}
{const trunk=new THREE.CylinderGeometry(.2,.35,3.4,7),crown=new THREE.IcosahedronGeometry(1.8,1);
 for(let z=-810;z>-1590;z-=40)at(z,()=>{for(let i=0;i<14;i++){const x=i%2?rnd(-32,-8):rnd(30,54),zz=z+rnd(-18,18),k=rnd(.7,1.4);mesh(trunk,0x5d4330,x,1.7*k,zz).scale.setScalar(k);mesh(crown,i%3?0x2e5e24:0x3f7a2c,x,4.2*k,zz).scale.set(k,k*.85,k)}});
 for(const [z,t] of [[-800,"ROMENDE VILLAGE · 10 MILES"],[-1100,"ROMENDE VILLAGE · 6 MILES"],[-1400,"ROMENDE VILLAGE · 2 MILES"]])at(z,()=>{for(const x of [-2.6,1.6])box(.14,3,.14,0x555555,x,1.5,z-.06);plane(5,1.1,textTex([t],"#116b3a","#fff",768,170),-.5,3,z,0)})}

// ---- places up-country ----
place("mile38","Mile 38 Market",-470,true,"#b3261e","#f2c46d",6);
place("ruralpost","Rural Health Post",-612,false,"#b3261e","#dfeef2",5);
place("vschool","Village Community School",-705,true,"#0d3b7a","#f4e3b2",5);
ACTIONS.mile38=()=>trade("waterloo");
ACTIONS.ruralpost=()=>panel("Rural Health Post","“Sit down, make I check you.”",[["Treatment, Le 30",()=>{if(!pay(30))return;S.hp=100;pass(1);toast("You feel strong again.")}]]);
ACTIONS.vschool=()=>panel("Village Community School","The children need a teacher today.",[["Teach for the day",()=>{if(S.taught===S.day)return toast("You taught today already.");if(tired(20))return;S.taught=S.day;S.en-=20;pass(3);S.money+=150;S.xp+=40;toast("The village thanks you. +Le 150")}]]);
for(const [n,z] of [["Mile 38",-470],["Up-country",-690]])body(0xef6c00,0x333333,4,z+6,{walk:8,dir:1,hawker:pick(WARES)});

// ---- boreholes with hand pumps ----
const holes=[],blue=0x1565c0,concrete=0xb9b4a8,pipe=new THREE.CylinderGeometry(.09,.11,1.15,10),apron=new THREE.CylinderGeometry(1.05,1.2,.18,20),tub=new THREE.CylinderGeometry(.22,.17,.34,12);
function borehole(x,z,face){at(z,()=>{
 mesh(apron,concrete,x,.2,z);mesh(pipe,blue,x,.86,z);box(.26,.3,.26,blue,x,1.45,z);box(.34,.08,.08,blue,x+face*.26,1.2,z);
 mesh(tub,0xfdd835,x+face*.45,.45,z);
 for(const o of [-.95,.95])box(.09,2.3,.09,0x555555,x-face*.7,1.15,z+o);
 plane(2.1,.6,textTex(["BOREHOLE","Clean water"],"#0277bd","#fff",512,150),x-face*.7,2.15,z,face>0?Math.PI/2:-Math.PI/2);
 const arm=new THREE.Group();arm.position.set(x,1.55,z);scene.add(arm);box(1,.07,.07,0x263238,-face*.45,0,0,arm);box(.1,.2,.1,0x263238,-face*.92,0,0,arm);
 holes.push({x,z,arm,t:0})})}
// along the main road, away from the doors of the named places
for(let z=-40;z>-780;z-=68){const side=holes.length%2?1:-1,x=side<0?-2.7:23.4;let q=z;while(PLACES.some(p=>Math.abs(p.z-q)<7&&Math.abs(p.x-x)<4)||Math.abs(q+300)<22)q-=6;borehole(x,q,-side)}
// one on every long street
STREETS.forEach((t,i)=>{const d=56,x=t.s<0?-8-d:28+d,o=i%2?1:-1;at(t.z,()=>{});borehole(x,t.z+o*5.7,1)});
function pump(h){if(tired(3))return;S.en-=3;h.t=2.5;panel("Borehole","Cool, clean water from deep under the ground.",[
 ["Drink and wash",()=>{S.en=Math.min(100,S.en+12);S.hp=Math.min(100,S.hp+6);h.t=2.5;toast("Fresh! +12 energy")}],
 ["Carry a bucket to sell, Le 20",()=>{if(tired(10))return;S.en-=10;pass(1);S.money+=20;S.xp+=5;h.t=2.5;toast("You sold the water. +Le 20")}]])}
const n0=extraNear;extraNear=p=>{const r=n0(p);if(inside||paused||window.CONVOY||r&&!/^Greet|^Talk/.test(r.label))return r;
 const h=holes.find(h=>Math.hypot(p.x-h.x,p.z-h.z)<2.4);return h?{label:"Pump water at the borehole",fn:()=>pump(h)}:r};
window.HOLES=holes;

// ---- grass tufts and bushes along the road ----
const tuft=new THREE.ConeGeometry(.16,.5,5),bush=new THREE.IcosahedronGeometry(.6,1),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),v=new THREE.Vector3(),sc=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
function scatter(g,geo,color,n,z,y,min,max){const im=new THREE.InstancedMesh(geo,mat(color),n);im.receiveShadow=true;
 for(let i=0;i<n;i++){const west=Math.random()<.5,x=west?rnd(-30,-5):rnd(26,50);let zz=z+rnd(-20,20);const t=STREETS.find(s=>(s.s<0)===west&&Math.abs(s.z-zz)<9);if(t)zz=t.z+(zz<t.z?-9.5:9.5);
  const k=rnd(min,max);q.setFromAxisAngle(up,rnd(0,6.3));m4.compose(v.set(x,y*k,zz),q,sc.set(k,k,k));im.setMatrixAt(i,m4)}
 im.frustumCulled=false;g.add(im)}
for(let z=60;z>-1600;z-=40){const g=chunk(z);scatter(g,tuft,0x5f8a34,70,z,.22,.7,1.5);scatter(g,tuft,0x86a84a,40,z,.22,.6,1.1);scatter(g,bush,0x3f6f2c,8,z,.3,.6,1.4)}

// ---- mountains far away, all round ----
const ridge=(r,h,seed)=>{const g=new THREE.CylinderGeometry(r,r,h,96,1,true),a=g.attributes.position;for(let i=0;i<a.count;i++)if(a.getY(i)>0){const t=Math.atan2(a.getX(i),a.getZ(i));a.setY(i,h*(.1+.22*Math.sin(t*3+seed)+.14*Math.sin(t*7+seed*2)+.06*Math.sin(t*17)))}return g};
const far=[[300,60,1,.55],[270,38,4,.3]].map(([r,h,s,mix])=>{const m=new THREE.Mesh(ridge(r,h,s),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false}));m.userData.mix=mix;scene.add(m);return m});
const green=new THREE.Color(0x1d3b33).convertSRGBToLinear();

// ---- every frame ----
const f0=extraFrame;extraFrame=(dt,p)=>{f0(dt,p);
 for(const m of far){m.visible=!inside;m.position.set(p.x,4,p.z);m.material.color.copy(green).lerp(scene.fog.color,m.userData.mix)}
 for(const h of holes){if(h.t>0){h.t-=dt;h.arm.rotation.z=Math.sin(h.t*7)*.4}h.arm.visible=!inside&&Math.abs(h.z-p.z)<110}};
})();
