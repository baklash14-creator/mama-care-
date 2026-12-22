// Real-looking animals: goats with horns and beards, hens with combs and tail feathers, dogs and humped cattle.
// Replaces the plain box animals from world.js. Loads before crowd.js.
"use strict";
(()=>{
const SPH=new THREE.SphereGeometry(1,14,10),geos={};
const cyl=(rt,rb,h)=>{const k=rt+"|"+rb+"|"+h;return geos[k]||(geos[k]=new THREE.CylinderGeometry(rt,rb,h,9))};
// an ellipsoid with its three half-sizes
const ell=(g,c,x,y,z,sx,sy,sz,rx=0,rz=0)=>{const m=mesh(SPH,c,x,y,z,g);m.scale.set(sx,sy,sz);m.rotation.set(rx,0,rz);m.castShadow=Math.max(sx,sy,sz)>.15;return m};
// a tapered tube or cone (tip up when rt is 0), tilted
const tube=(g,c,x,y,z,rt,rb,h,rx=0,rz=0)=>{const m=mesh(cyl(rt,rb,h),c,x,y,z,g);m.rotation.set(rx,0,rz);m.castShadow=h>.3;return m};
// a leg that swings from its top
function leg(g,legs,c,hoof,x,z,top,len,r){const q=new THREE.Group();q.position.set(x,top,z);g.add(q);
 mesh(cyl(r,r*.7,len),c,0,-len/2,0,q);box(r*2.1,r*1.3,r*2.5,hoof,0,-len+r*.4,r*.4,q);legs.push(q)}
const eyes=(g,y,z,x,r=.02)=>{for(const s of [-1,1])ell(g,0x0b0b0b,s*x,y,z,r,r,r)};

function goat(){const g=new THREE.Group(),legs=[],coat=pick([0xe8e0d0,0x8a6a45,0xd9cbb0,0x3a2f28,0xb08a5a]),dark=0x2b2018;
 ell(g,coat,0,.8,0,.23,.26,.5);ell(g,coat,0,.84,.36,.2,.22,.26);tube(g,coat,0,1.0,.55,.075,.1,.45,.75);
 ell(g,coat,0,1.14,.72,.1,.11,.16);ell(g,0xcfc3ad,0,1.08,.87,.06,.06,.09);ell(g,dark,0,1.09,.95,.03,.025,.02);
 for(const s of [-1,1]){ell(g,coat,s*.15,1.18,.66,.1,.03,.055,0,s*.5);tube(g,0xc9bfa5,s*.05,1.3,.62,.006,.028,.24,-.55,s*.12)}
 eyes(g,1.17,.8,.085,.018);tube(g,0xd8d0bc,0,.99,.9,0,.03,.15,Math.PI); // beard
 tube(g,coat,0,.98,-.5,0,.045,.2,-.8); // short tail held up
 if(Math.random()<.5)for(let i=0;i<3;i++)ell(g,i%2?0x3a2f28:0xf1ebe0,rnd(-.2,.2),rnd(.75,.95),rnd(-.35,.3),.08,.08,.1);
 for(const x of [-.1,.1])for(const z of [-.3,.3])leg(g,legs,coat,dark,x,z,.58,.55,.035);
 return {g,legs}}

function hen(){const g=new THREE.Group(),legs=[],c=pick([0xf2e8d5,0xffffff,0x9a5b2a,0x6b3d1d,0x2b2623,0xc98b45]),wing=pick([0xd8cbb0,0x7a4a24,0x403733]);
 ell(g,c,0,.34,0,.12,.14,.2);ell(g,c,0,.36,.12,.1,.11,.1);tube(g,c,0,.46,.15,.035,.05,.14,.3);
 ell(g,c,0,.54,.19,.055,.055,.065);tube(g,0xf2a900,0,.53,.26,0,.02,.06,Math.PI/2);
 ell(g,0xd32f2f,0,.6,.19,.012,.04,.05);ell(g,0xd32f2f,0,.49,.25,.015,.025,.015);eyes(g,.55,.22,.045,.012);
 ell(g,wing,0,.47,-.22,.03,.13,.08,-.5);ell(g,wing,0,.43,-.2,.03,.1,.07,-.8);
 for(const s of [-1,1])ell(g,wing,s*.115,.36,-.02,.02,.09,.15,0,s*.15);
 for(const x of [-.04,.04])leg(g,legs,0xe0a020,0xe0a020,x,.02,.22,.22,.012);
 return {g,legs}}

function dog(){const g=new THREE.Group(),legs=[],coat=pick([0x9a6a3a,0x3b2a20,0xd9c8a0,0x7a5230]),dark=0x1a1210;
 ell(g,coat,0,.55,-.05,.16,.17,.36);ell(g,coat,0,.56,.2,.15,.17,.2);ell(g,0xeee6d6,0,.5,.3,.1,.1,.1);
 tube(g,coat,0,.68,.36,.07,.09,.2,.6);ell(g,coat,0,.79,.47,.1,.09,.13);ell(g,0xcdb48c,0,.74,.6,.055,.05,.1);ell(g,dark,0,.76,.7,.026,.02,.02);
 for(const s of [-1,1])ell(g,dark,s*.09,.83,.43,.025,.09,.06,.2,s*.3);
 eyes(g,.82,.56,.055,.014);tube(g,coat,0,.66,-.42,.01,.032,.36,-1.0);
 for(const x of [-.09,.09])for(const z of [-.3,.25])leg(g,legs,coat,dark,x,z,.4,.4,.03);
 return {g,legs}}

function cow(){const g=new THREE.Group(),legs=[],coat=pick([0x6b4a35,0xd9cbb0,0x8a5a33,0xcfc2a8]),patch=pick([0x2b2018,0xf1ebe0]),dark=0x1a1210;
 ell(g,coat,0,1.1,0,.4,.42,.85);ell(g,coat,0,1.08,.46,.38,.4,.42);ell(g,coat,0,1.52,.38,.2,.2,.28); // body and the zebu hump
 tube(g,coat,0,1.3,.97,.16,.22,.5,1.0);ell(g,coat,0,1.24,1.25,.17,.19,.3,.35);ell(g,0xc9a79a,0,1.15,1.46,.13,.12,.13,.35);
 for(const s of [-1,1]){ell(g,dark,s*.05,1.14,1.57,.025,.025,.02);ell(g,coat,s*.21,1.38,1.1,.1,.03,.06,0,s*.3);tube(g,0xe8dfc8,s*.13,1.5,1.12,.01,.045,.38,-.2,s*1.0)}
 eyes(g,1.32,1.38,.12,.024);ell(g,coat,0,.98,.9,.06,.16,.2); // dewlap
 ell(g,0xd9a5a0,0,.7,-.45,.12,.1,.14); // udder
 tube(g,coat,0,1.0,-.88,.012,.025,.9,.15);ell(g,dark,0,.52,-.9,.05,.1,.05);
 for(let i=0;i<3;i++)ell(g,patch,(i%2?1:-1)*.37,rnd(.95,1.3),rnd(-.5,.5),.08,rnd(.1,.18),rnd(.15,.25));
 for(const x of [-.2,.2])for(const z of [-.5,.5])leg(g,legs,coat,dark,x,z,.72,.72,.07);
 return {g,legs}}

const MAKE={goat,hen,dog,cow};
window.realAnimal=kind=>(MAKE[kind]||goat)();

// new animals use the real models
animal=function(kind,z){const m=realAnimal(kind),g=m.g;at(z,()=>scene.add(g));g.position.set(rnd(-2,23),.08,z);
 animals.push({g,legs:m.legs,dir:Math.random()<.5?1:-1,v:kind==="cow"?.6:rnd(.8,1.8),wait:rnd(0,8),t:0,kind})};
// and the ones world.js already made are swapped for real ones
for(const a of animals){const par=a.g.parent,pos=a.g.position.clone(),ry=a.g.rotation.y,m=realAnimal(a.kind);
 par.remove(a.g);par.add(m.g);m.g.position.copy(pos);m.g.rotation.y=ry;a.g=m.g;a.legs=m.legs}
})();
