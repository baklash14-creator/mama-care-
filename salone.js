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
})();
