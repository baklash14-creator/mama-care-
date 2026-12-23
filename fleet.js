// Modern cars, poda-poda and keke on the road, plus lamps, zebra crossings, posters and Lumley beach life.
"use strict";

// ---- vehicles (original designs, no brand logos) ----
function sitter(parent,x,y,z,shirt,rot){const g=person(shirt,0x333333,pick([0x6b4330,0x7a4f37,0x55301f])),u=g.userData;g.scale.setScalar(.8);g.position.set(x,y,z);g.rotation.y=rot||0;
 u.leg[0].rotation.x=u.leg[1].rotation.x=-1.25;u.knee[0].rotation.x=u.knee[1].rotation.x=1.3;u.arm[0].rotation.x=u.arm[1].rotation.x=-.9;u.elbow[0].rotation.x=u.elbow[1].rotation.x=-.3;parent.add(g);return g}
const conductors=[];
const wheelG=r=>CARS.tyre(r),hubG=r=>CARS.rim(r);
const LIGHT_W=new THREE.MeshBasicMaterial({color:0xffffff}),LIGHT_R=new THREE.MeshBasicMaterial({color:0xff2a2a});
const SPECS={
 super:{L:4.5,w:2.0,body:[[-2.25,.4],[2.25,.34],[2.25,.55],[1.1,.7],[-.9,.74],[-1.7,.7],[-2.25,.7]],cab:[[.75,.7],[.2,1.0],[-.9,1.06],[-1.5,.72]],cw:1.5,gl:[[.62,.74],[.2,.96],[-.85,1.0],[-1.25,.76]],gw:1.56,wx:1.02,wz:[-1.4,1.45],r:.38,ly:.5},
 hyper:{L:4.7,w:2.05,body:[[-2.35,.42],[2.35,.4],[2.35,.62],[1.3,.78],[-1.5,.82],[-2.35,.8]],cab:[[.8,.78],[.3,1.12],[-.6,1.2],[-1.6,.84]],cw:1.55,gl:[[.7,.82],[.3,1.06],[-.6,1.14],[-1.35,.86]],gw:1.62,wx:1.05,wz:[-1.5,1.55],r:.4,ly:.55},
 ev:{L:4.8,w:1.95,body:[[-2.4,.42],[2.4,.42],[2.4,.78],[1.5,.92],[-1.7,.92],[-2.4,.9]],cab:[[1.4,.9],[.5,1.4],[-.6,1.46],[-1.7,1.14],[-1.9,.9]],cw:1.5,gl:[[1.25,.96],[.5,1.34],[-.6,1.4],[-1.6,1.12],[-1.7,.96]],gw:1.56,wx:.92,wz:[-1.5,1.5],r:.4,ly:.7},
 suv:{L:4.8,w:2.0,body:[[-2.4,.5],[2.4,.5],[2.4,1.15],[1.7,1.26],[-2.4,1.28]],cab:[[1.4,1.26],[.8,1.9],[-2.1,1.9],[-2.35,1.26]],cw:1.8,gl:[[1.25,1.32],[.78,1.82],[-2.0,1.82],[-2.2,1.32]],gw:1.86,wx:.95,wz:[-1.55,1.55],r:.46,ly:.9}};
function buildCar(k,col,top){const s=SPECS[k],g=new THREE.Group(),l=s.L/2;
 side(s.body,s.w,paint(col),g,s.wz.map(z=>[z,s.r*1.2,s.r]));
 const gl=s.gl,low=gl[0][1],high=gl[1][1];CARS.trim(g,{w:s.w,l,y:s.ly,m:[gl[0][0],low+.06],seams:[s.wz[0]+s.r+.25,0,s.wz[1]-s.r-.25],top:s.body[s.body.length-1][1]});
 box(s.gw+.02,high-low+.04,.09,paint(col),0,(low+high)/2,-.2,g);side(s.cab,s.cw,paint(top||col),g);side(s.gl,s.gw,glass,g);
 for(const sx of [-s.wx,s.wx])for(const sz of s.wz){mesh(wheelG(s.r),0x141414,sx,s.r,sz,g).rotation.z=Math.PI/2;mesh(hubG(s.r),CARS.chrome,sx,s.r,sz,g).rotation.z=Math.PI/2}
 for(const sx of [-s.w*.3,s.w*.3]){box(.38,.14,.08,0xfff6c4,sx,s.ly,l+.1,g);box(.38,.14,.08,0xc62828,sx,s.ly,-l-.1,g)}
 if(k==="ev"){box(s.w*.9,.04,.05,LIGHT_W,0,s.ly+.12,l+.11,g);box(s.w*.9,.05,.05,LIGHT_R,0,s.ly+.2,-l-.11,g)}
 if(k==="super"){box(1.9,.07,.5,0x111111,0,1.2,-2.0,g);for(const sx of [-.7,.7])box(.07,.35,.3,0x111111,sx,1.02,-1.95,g);for(const sx of [-1.02,1.02])box(.06,.2,.9,0x111111,sx,.62,-.5,g)}
 if(k==="hyper"){for(const sx of [-1.05,1.05])box(.04,.12,3.4,top||0xe8c547,sx,.64,0,g);box(1.7,.14,.4,0x111111,0,.42,-2.45,g);for(const sx of [-.75,-.4,.4,.75])mesh(new THREE.CylinderGeometry(.09,.09,.06,10),LIGHT_R,sx,.7,-2.37,g).rotation.x=Math.PI/2}
 return g}
function kekeCar(col){const g=new THREE.Group();
 const body=paint(col);side([[-1.25,.42],[.7,.42],[1.12,.62],[1.05,1.05],[.78,1.12],[-1.25,1.05]],1.34,body,g,[[-.9,.38,.3]]);
 side([[-1.2,1.9],[.95,1.9],[.7,2.08],[-1.05,2.1]],1.42,paint(0xfdd835),g,null,.2);
 box(1.1,.5,.9,0x2b2b2b,0,1.15,-.45,g);for(const sx of [-.64,.64])for(const sz of [-1.12,.82])box(.06,.9,.06,0x222222,sx,1.48,sz,g);
 box(1.26,.82,.06,0x222222,0,1.5,-1.18,g);const ws=box(1.2,.72,.04,glass,0,1.52,.9,g);ws.rotation.x=-.12;box(.07,.6,.07,0x222222,0,.62,1.02,g);
 box(.24,.14,.08,0xfff6c4,0,.88,1.17,g);for(const sx of [-.5,.5])box(.18,.1,.05,0xc62828,sx,.8,-1.36,g);
 for(const [x,z] of [[-.7,-.9],[.7,-.9],[0,1.0]]){mesh(wheelG(.3),0x141414,x,.3,z,g).rotation.z=Math.PI/2;mesh(hubG(.3),CARS.chrome,x,.3,z,g).rotation.z=Math.PI/2}
 sitter(g,0,.15,.05,pick([0x1565c0,0xc62828,0x2e7d32,0xfdd835]));return g}
function okadaBike(col){const g=new THREE.Group();
 for(const z of [-.75,.75]){mesh(wheelG(.4),0x141414,0,.4,z,g).rotation.z=Math.PI/2;const r=mesh(hubG(.4),CARS.chrome,0,.4,z,g);r.rotation.z=Math.PI/2;r.scale.y=.6;
  side([[z-.42,.66],[z-.25,.82],[z+.25,.82],[z+.42,.66],[z+.22,.74],[z-.22,.74]],.3,paint(col),g,null,.08)}
 side([[-.75,.72],[-.2,.55],[.45,.6],[.62,1.02],[.3,1.12],[0,.95],[-.8,.92]],.36,paint(col),g);
 box(.3,.3,.42,CARS.chrome,0,.52,.05,g);box(.34,.12,.8,0x151515,0,.99,-.3,g);mesh(new THREE.CylinderGeometry(.07,.08,.9,10),CARS.chrome,.22,.46,-.55,g).rotation.x=Math.PI/2;
 for(const x of [-.09,.09]){const f=box(.05,.82,.06,CARS.chrome,x,.76,.66,g);f.rotation.x=-.28}
 box(.8,.06,.06,0x222222,0,1.2,.56,g);box(.22,.2,.14,paint(col),0,1.06,.66,g);box(.15,.13,.04,0xfff6c4,0,1.06,.75,g);box(.14,.1,.05,0xc62828,0,.86,-.95,g);
 sitter(g,0,.28,-.2,pick([0xef6c00,0x1565c0,0xc62828,0x00897b]));return g}
const SLOGANS=["GOD DEY","TRUST GOD","SALONE PRIDE","NO CONDITION","FINE FINE","BO - FREETOWN","KENEMA EXPRESS","NA GOD"];
function podaBus(col,slogan){const g=new THREE.Group();
 const body=paint(col);side([[-2.6,.42],[2.6,.42],[2.62,1.2],[2.3,1.45],[-2.6,1.45]],2.0,body,g,[[-1.7,.55,.45],[1.7,.55,.45]]);
 side([[-2.56,1.4],[2.3,1.4],[1.75,2.36],[-2.5,2.4]],1.9,body,g,null,.3);
 side([[-2.3,1.55],[2.14,1.55],[1.74,2.2],[-2.3,2.22]],1.94,glass,g);
 for(const z of [-1.55,-.7,.15,1.0])box(1.96,.72,.09,body,0,1.88,z,g);
 const screen=box(1.6,.85,.04,glass,0,1.91,2.14,g);screen.rotation.x=-.52;box(1.7,.55,.06,glass,0,1.95,-2.64,g);
 CARS.trim(g,{w:2.0,l:2.6,y:.8,m:[2.15,1.55],seams:[-1.05,.55,1.45],top:1.38});
 for(const x of [-.7,.7])box(.06,.1,2.1,0x333333,x,2.55,-.5,g);box(1.5,.35,1.8,0x6b4a2b,0,2.72,-.5,g);
 const sl=textTex([slogan],"#fdd835","#111",512,86);plane(3.6,.6,sl,1.01,.85,-.2,Math.PI/2,g);plane(3.6,.6,sl,-1.01,.85,-.2,-Math.PI/2,g);
 for(const sx of [-.6,.6]){box(.35,.16,.08,0xfff6c4,sx,.8,2.7,g);box(.35,.16,.08,0xc62828,sx,.8,-2.7,g)}
 // the conductor hangs off the side door, waves and calls out the stops
 box(.3,.1,.8,0x555555,1.12,.35,-.8,g);const cd=sitter(g,1.18,.4,-.8,pick([0xc62828,0x1565c0,0x6a1b9a,0xef6c00]),Math.PI/2);cd.userData.leg[0].rotation.x=cd.userData.leg[1].rotation.x=0;cd.userData.knee[0].rotation.x=cd.userData.knee[1].rotation.x=0;
 box(.22,.1,.1,0x2e7d32,0,-.4,0,cd.userData.elbow[0]);cd.userData.arm[0].rotation.x=-2.5;conductors.push(cd);
 for(const sx of [-1,1])for(const sz of [-1.7,1.7]){mesh(wheelG(.45),0x141414,sx,.45,sz,g).rotation.z=Math.PI/2;mesh(hubG(.45),CARS.chrome,sx,.45,sz,g).rotation.z=Math.PI/2}return g}
const MK={
 super:()=>buildCar("super",pick([0xffd400,0xff6a00,0x7cfc00,0xd7263d,0x1e90ff])),
 hyper:()=>buildCar("hyper",pick([0x1b2a78,0x1a1a1a,0xb71c1c]),pick([0xe8c547,0xdddddd])),
 ev:()=>buildCar("ev",pick([0xf5f5f5,0x15181c,0xc62828,0x2457e6]),0x15181c),
 suv:()=>buildCar("suv",pick([0x1b1f24,0xf5f5f5,0xb8bcc2])),
 keke:()=>kekeCar(pick([0x0072c6,0xf2b705,0xc62828])),
 poda:()=>podaBus(pick([0xfdd835,0x1b8f4d,0xc62828,0x0072c6]),pick(SLOGANS)),
 okada:()=>okadaBike(pick([0xc62828,0x1565c0,0x2e7d32,0x555a60])),
 taxi:()=>car(pick([0x1e56c9,0xf2b705]),0xf5f5f5,0,1).g};
// the long road gets fast cars, electric cars, SUVs, keke and poda-poda
for(const [k,x,dir,v] of [["super",11.9,1,12.5],["super",11.9,1,12.5],["hyper",11.9,1,12.5],["ev",14.1,-1,9],["ev",14.1,-1,9],["suv",14.1,-1,9],["suv",14.1,-1,9],["keke",16,-1,5],["keke",10,1,5],["keke",16,-1,5],["poda",10,1,5.5],["poda",16,-1,5.5],["poda",10,1,5.5],["poda",16,-1,5.5],["okada",8,1,8],["okada",8,1,8],["okada",18,-1,8],["okada",18,-1,8]]){
 const g=MK[k]();g.position.set(x,0,rnd(-370,50));g.rotation.y=dir>0?0:Math.PI;scene.add(g);cars.push({g,dir,v,kind:k})}
function parkCar(g,x,z,face){(window.PARKED||=[]).push(g);g.position.set(x,0,z);g.rotation.y=face>0?0:Math.PI;scene.add(g)}

// ---- street details ----
const lampGlow=new THREE.MeshBasicMaterial({color:0xfff2b0});
function lamp(x,z,f){box(.14,6,.14,0x4b5056,x,3,z);box(1.3,.12,.12,0x4b5056,x+f*.65,6,z);box(.6,.14,.3,lampGlow,x+f*1.2,5.93,z)}
function zebra(ox,z){for(let i=0;i<9;i++)box(.7,.02,3,0xf5f1d0,ox+7.9+i*1.25,.07,z)}
for(let z=58;z>END;z-=17)at(z,()=>{lamp(6.6,z,1);lamp(19.4,z-8.5,-1)});
for(const q of PLACES.slice())if(q.z<62&&q.z>END&&q.x!==undefined)at(q.z,()=>zebra(0,q.z));
for(const [z,f] of [[-30,-1],[26,1],[-122,-1],[-205,1],[-278,-1],[-372,1]])at(z,()=>billboard(f<0?23:-3.9,z,f));
for(const [z,f] of [[-12,-1],[-80,-1],[-195,-1],[-320,-1]])at(z,()=>shelter(21.5,z,f));
for(const [z,k,x,f] of [[-15,"super",17.9,-1],[22,"hyper",17.9,-1],[-102,"ev",17.9,-1],[-160,"suv",8,1],[-228,"super",17.9,-1]])at(z,()=>parkCar(MK[k](),x,z,f));

// ---- Freetown's motor park: buses and cars to other towns and beaches ----
place("motor","Eastern Motor Park",-46,false,"#7a3b00","#d9d2c0",5);

// ---- Lumley beach: a bar, fishermen, canoes, a lifeguard tower and waves ----
function hut(x,z,name){
 for(const dx of [-1.5,1.5])for(const dz of [-1,1])box(.15,2.4,.15,0x6b4a2b,x+dx,1.2,z+dz);
 box(3.2,1,.9,0x6b4a2b,x,.5,z+.9);const r=new THREE.Mesh(new THREE.ConeGeometry(2.6,1.4,8),mat(0xb08a3e));r.position.set(x,3.1,z);r.castShadow=true;scene.add(r);
 for(let i=0;i<4;i++)box(.18,.45,.18,pick([0x2e7d32,0xc62828,0xfdd835,0x1565c0]),x-1+i*.65,1.2,z+.9);
 plane(2.6,.5,textTex([name],"#6b4a2b","#fff",256,50),x,2.55,z+1.45,0)}
function canoe(x,z,ry,c){const g=new THREE.Group(),h=mesh(new THREE.CapsuleGeometry(.5,3.4,4,8),c,0,.45,0,g);h.rotation.x=Math.PI/2;h.scale.set(1,1,.7);
 box(.9,.08,2.4,0x8a6a45,0,.62,0,g);box(.3,.06,.3,0xffffff,0,.9,1.7,g);g.position.set(x,0,z);g.rotation.y=ry;scene.add(g)}
const waves=[];
function addWaves(id,ox,n){for(let i=0;i<n;i++){const m=new THREE.Mesh(unit,new THREE.MeshBasicMaterial({color:0xf2fbff,transparent:true,opacity:.7}));m.scale.set(40,.12,.5);scene.add(m);waves.push({m,id,ox,i,n})}}
hut(-1.6,80,"BEACH BAR");
for(const [x,z,r,c] of [[21,96,.4,0xe53935],[23.5,91,-.3,0x1e88e5],[19,99,.2,0xfdd835]])canoe(x,z,r,c);
box(.2,2.2,.2,0xffffff,14,1.1,80);box(.2,2.2,.2,0xffffff,20,1.1,80);box(6,.9,.04,0xf5f5f5,17,1.9,80);
for(const [x,z] of [[-1.4,-1.4],[1.4,-1.4],[-1.4,1.4],[1.4,1.4]])box(.15,1.8,.15,0x6b4a2b,23+x,.9,86+z);box(3.2,1.4,3.2,0xe53935,23,2.5,86);box(3.6,.15,3.6,0xffffff,23,3.3,86);
addWaves("freetown",0,3);
PLACES.push({id:"lbar",name:"Lumley Beach Bar",z:80,x:1.4},{id:"lfish",name:"Lumley Fishermen",z:93,x:19.5},{id:"lswim",name:"Lumley Swim Spot",z:97.6,x:16});
