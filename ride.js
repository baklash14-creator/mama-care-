// Hail a poda-poda, keke or okada from the road and ride to a stop. The poda-poda has a conductor.
"use strict";
const HAIL={poda:{name:"poda-poda",fare:5,v:12,toll:5,hi:"Conductor: “Where you de go? Enter, enter!”"},keke:{name:"keke",fare:15,v:10,toll:10,hi:"Driver: “Where to, my friend?”"},okada:{name:"okada",fare:10,v:16,toll:10,hi:"Rider: “Hop on! Hold me well.”"}};
const roadCars=()=>ZONES[inside]?ZONES[inside].cars:(inside?[]:cars);
let rideNow=null,shoutT=5;
function rideStops(kind,p){const Z=ZONES[inside];
 if(kind==="poda"&&!Z)return STOPS.map(([n,z])=>({name:n+" stop",x:4.4,z:z+1}));
 const ox=Z?Z.ox:0,src=(Z?Z.places:PLACES).map(q=>({name:q.name,x:q.x+(q.x-ox>10?-1.5:1.5),z:q.z}));
 return src.filter(d=>Math.hypot(d.x-p.x,d.z-p.z)>12).sort((a,b)=>Math.abs(a.z-p.z)-Math.abs(b.z-p.z)).slice(0,9)}
function rideFare(kind,p,d){const h=HAIL[kind],tolled=!ZONES[inside]&&(p.z-TOLL)*(d.z-TOLL)<0;return h.fare+(tolled?h.toll:0)+Math.round(Math.abs(d.z-p.z)/60)}
function boardMenu(c){const h=HAIL[c.kind],p=hero.position;
 panel("Take a "+h.name,[h.hi,"Fares are paid when you get on. The toll gate costs extra."],rideStops(c.kind,p).map(d=>[d.name+" · Le "+rideFare(c.kind,p,d),()=>startRide(c,d)]))}
function startRide(c,d){const p=hero.position,h=HAIL[c.kind],fare=rideFare(c.kind,p,d);if(!pay(fare))return;
 const dir=Math.sign(d.z-p.z)||1;rideNow={c,d,dir,h,from:p.z};c.ride=true;paused=true;S.xp+=3;
 if(!ZONES[inside]&&(p.z-TOLL)*(d.z-TOLL)<0)paidUntil=performance.now()+(Math.abs(d.z-p.z)/h.v+4)*1000;
 c.g.position.z=p.z;c.g.rotation.y=dir>0?0:Math.PI;yaw=dir>0?0:Math.PI;hero.rotation.y=yaw;
 if(c.kind==="poda")toast("Conductor: “"+d.name+"! "+d.name+"! Pay your money!”")}
const en3=extraNear;
extraNear=p=>{if(rideNow)return null;
 for(const c of roadCars()){const h=HAIL[c.kind];if(h&&!c.ride&&Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z)<6)return {label:"Take "+h.name+" · from Le "+h.fare,fn:()=>boardMenu(c)}}
 return en3(p)};
const frame3=extraFrame;
let radioOn=false;
extraFrame=(dt,p)=>{frame3(dt,p);const now=performance.now();
 const want=!!rideNow||riding();
 if(want!==radioOn&&SFX.radio(want)===want){radioOn=want;if(want)toast("🎵 Radio: Salone highlife");if(typeof master==="object"&&master&&ac)master.gain.setTargetAtTime(want?.1:.6,ac.currentTime,.3)}
 else if(!want&&radioOn){radioOn=false;SFX.radio(false);if(typeof master==="object"&&master&&ac)master.gain.setTargetAtTime(.6,ac.currentTime,.3)}
 conductors.forEach((q,i)=>{const u=q.userData;u.arm[0].rotation.x=-2.5+Math.sin(now/170+i)*.4;u.elbow[0].rotation.x=-.3+Math.sin(now/170+i)*.25});
 if(rideNow){const r=rideNow,c=r.c,nz=c.g.position.z+r.dir*r.h.v*dt;hero.visible=false;
  if((r.d.z-nz)*r.dir<=0){c.g.position.z=r.d.z;c.ride=false;c.g.rotation.y=c.dir>0?0:Math.PI;hero.visible=true;hero.position.set(r.d.x,.1,r.d.z);
   const hrs=Math.max(.2,Math.abs(r.d.z-r.from)/(r.h.v*20));rideNow=null;paused=false;pass(hrs);
   toast(c.kind==="poda"?"Conductor: “"+r.d.name+"! Last stop, come down, come down!”":"You arrived at "+r.d.name+".")}
  else{c.g.position.z=nz;hero.position.set(c.g.position.x,.1,nz)}
  return}
 // they slow down for you when you stand near the road
 for(const c of roadCars()){if(!HAIL[c.kind]||c.ride)continue;if(c.v0===undefined)c.v0=c.v;
  const lat=Math.abs(c.g.position.x-p.x),ahead=(p.z-c.g.position.z)*c.dir;c.v+=((lat<11&&ahead>-2&&ahead<7?0:c.v0)-c.v)*Math.min(1,dt*2.5)}
 // the conductor calls out
 if(!paused&&(shoutT-=dt)<0)for(const c of roadCars())if(c.kind==="poda"&&Math.hypot(c.g.position.x-p.x,c.g.position.z-p.z)<15){
  const Z=ZONES[inside],n=Z?pick(Z.places).name:pick(STOPS)[0];shoutT=9;toast("Conductor: “"+n+"! "+n+"! Enter, enter, one more!”");break}};
