// Government convoys. Now and then a convoy with police outriders drives down the main road.
// While it passes, every vehicle on the road must stop. If you ride or drive past it you are arrested
// (a fine, your vehicle returned, and a few hours lost). The President is exempt. Loads after crowd.js.
"use strict";
(()=>{
// the President riding in the Tesla motorcade (crime.js hides the hero then): the convoy does not run
const motorcade=()=>!!S.president&&!hero.visible;
const CAMO0=0x4b5320,SPAN=34,X=13,SPEED=16;
const flash=[];
function bar(parent,y,z){const a=new THREE.Mesh(new THREE.BoxGeometry(.28,.1,.2),new THREE.MeshBasicMaterial({color:0xff2020})),
 b=new THREE.Mesh(new THREE.BoxGeometry(.28,.1,.2),new THREE.MeshBasicMaterial({color:0x2040ff}));
 a.position.set(-.17,y,z);b.position.set(.17,y,z);parent.add(a,b);flash.push([a,b])}
let C=null; // the convoy that is on the road, if any
function build(){
 const parts=[],add=(g,off,lights)=>{g.rotation.y=Math.PI;g.visible=false;scene.add(g);parts.push({g,off});if(lights)bar(g,lights[0],lights[1])};
 for(const [x,off] of [[-1.2,0],[1.2,3]]){const b=okadaBike(0x1c3d7a);add(b,off,[1.25,0]);b.userData.dx=x}
 const p1=buildCar("suv",0x1c3d7a,0xf5f5f5);add(p1,9,[1.95,.3]);crewCar(p1,"police");
 const min=buildCar("ev",0x101214,0x15181c);add(min,16);crewCar(min,"pres");
 // a small Sierra Leone flag on the minister's car
 for(const [i,c] of [0x1eb53a,0xffffff,0x0072c6].entries())box(.34,.07,.03,c,.55,1.5-i*.07,.9,min);
 const g3=buildCar("suv",CAMO0,0x2b2f1a);add(g3,23);crewCar(g3,"army");
 const p2=buildCar("suv",0x1c3d7a,0xf5f5f5);add(p2,30,[1.95,.3]);crewCar(p2,"police");
 return parts}
let parts=null,clock=0,next=40,warned=false,horn=0,arrestWait=0;

function spawn(p){if(!parts)parts=build();
 C={z:Math.min(90,p.z+130),warned:false};for(const q of parts)q.g.visible=true;
 toast("🚨 A government convoy is coming. All vehicles must stop!");SFX&&SFX.horn&&SFX.horn()}
function end(){C=null;if(parts)for(const q of parts)q.g.visible=false;for(const c of cars)c.hz=undefined;next=clock+rnd(80,140)}

function arrest(p){
 const fine=Math.min(S.money,300);S.money-=fine;S.arrests=(S.arrests||0)+1;
 S.bike=0;S.ride=null;S.van=false;pass(3);
 const cop=PLACES.find(q=>q.id==="police");hero.position.set(cop?cop.x-1.6:20.8,.1,cop?cop.z-3:-133);yaw=Math.PI;
 panel("🚔 Arrested",["You rode past the government convoy. No vehicle may pass while it goes by.",fine?"You paid a fine of Le "+fine+". Your vehicle was returned.":"Your vehicle was returned.","The police released you at Police Headquarters 3 hours later."],[])}

const f0=extraFrame;
extraFrame=(dt,p)=>{f0(dt,p);
 if(paused)return;clock+=dt;
 const trip0=typeof trip==="object"&&trip;
 if(!C){if(clock>=next&&!inside&&!motorcade()&&!trip0&&p.z<70&&p.z>-340)spawn(p);return}
 if(inside||motorcade()){end();return}
 C.z-=SPEED*dt;
 const zlo=C.z,zhi=C.z+SPAN;
 parts.forEach(q=>{q.g.position.set(X+(q.g.userData.dx||0),0,C.z+q.off)});
 const t=performance.now()/200|0;for(const [a,b] of flash){a.material.color.setHex(t%2?0xff2020:0x300000);b.material.color.setHex(t%2?0x000030:0x2040ff)}
 // every vehicle on the road waits until the convoy is gone
 for(const c of cars){const z=c.g.position.z;
  if(z>zlo-34&&z<zhi+16){if(c.hz===undefined)c.hz=z;c.g.position.z=c.hz}else c.hz=undefined}
 horn-=dt;if(horn<=0&&Math.abs(p.z-C.z)<90){horn=3;SFX&&SFX.horn&&SFX.horn()}
 // the player on a vehicle
 if(riding()&&!S.president&&!trip0){
  if(!C.warned&&p.z<zhi+80&&p.z>zlo-80){C.warned=true;toast("🚨 Government convoy! Stop your vehicle and wait, or you will be arrested.")}
  const moving=Math.hypot(move.x,move.y)>.1;
  if(moving&&p.z>zlo-10&&p.z<zhi+8&&Math.abs(p.x-X)<14){arrest(p);end();return}
  // sitting still in its path: the convoy goes round you, but a rider who then moves is arrested
 }
 if(C.z+SPAN<-385||C.z<p.z-190)end()};
})();
