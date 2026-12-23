// Crew for convoy cars: soldiers, police and guards sit inside the vehicles. Loads before convoy.js.
"use strict";
(()=>{
const CAMO=0x4b5320,PBLUE=0x1c3d7a;
const helmet=(g,c=0x3b4a22)=>mesh(new THREE.SphereGeometry(.2,12,8,0,Math.PI*2,0,Math.PI/2),c,0,2.02,0,g);
const cap=g=>{mesh(new THREE.CylinderGeometry(.2,.21,.1,12),PBLUE,0,2.14,0,g);box(.3,.03,.18,0x0b1430,0,2.1,.2,g)};
const hat=(g,c)=>{mesh(new THREE.SphereGeometry(.21,12,8,0,Math.PI*2,0,Math.PI/2),c,0,2.02,0,g);box(.5,.03,.5,c,0,2.02,0,g)};
// ---- crew inside cars: soldiers, police, guards ----
const CREW={army:[[.5,.3,CAMO,"h"],[-.5,.3,CAMO,"h"],[-.5,-.7,CAMO,"h"]],police:[[.5,.3,PBLUE,"c"],[-.5,.3,PBLUE,"c"]],
 guard:[[.5,.3,0x111111],[-.5,-.7,0x111111]],pres:[[-.5,.3,null],[.5,-.7,0x111111]],fire:[[.5,.3,0xd32f2f,"f"],[-.5,.3,0xd32f2f,"f"]]};
window.crewCar=(car,kind)=>{for(const [x,z,shirt,k] of CREW[kind]||[]){const s=sitter(car,x,-.1,z,shirt??S.shirt??0xffffff,0);
 if(k==="h")helmet(s);else if(k==="c")cap(s);else if(k==="f")hat(s,0xffd54a)}};
})();
