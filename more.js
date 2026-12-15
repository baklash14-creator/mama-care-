// More Salone Life: parcel deliveries, awards, lucky finds, landmarks for the new towns and beaches,
// a living sky (sunset, stars, clouds, birds), a graphics setting and phone comfort. Loads last.
"use strict";
(()=>{
for(const [k,v] of Object.entries({parcel:null,delivered:0,ach:{},quality:"auto",vib:true,found:0}))if(S[k]===undefined)S[k]=v;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const vib=n=>{if(S.vib)try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const roomFree=()=>!inside||!!ZONES[inside];                 // out in the open: street, town or beach
const zoneKey=()=>ZONES[inside]?inside:"freetown";
const zoneLabel=k=>ZONES[k]?ZONES[k].name:"Freetown";
const spots=()=>typeof zonePlaces==="function"?zonePlaces():PLACES;

// ================= parcel deliveries =================
TASKS.parcel=["Deliver a parcel",1];
const pMark=new THREE.Mesh(new THREE.ConeGeometry(.6,1.2,4),new THREE.MeshBasicMaterial({color:0x35d26a}));
pMark.rotation.x=Math.PI;pMark.visible=false;scene.add(pMark);
function takeParcel(){
 if(S.parcel)return toast("You already carry a parcel.");
 if(!roomFree())return toast("Step outside first.");
 if(tired(8))return;
 const p=hero.position,list=spots().filter(q=>Math.hypot(q.x-p.x,q.z-p.z)>14);
 if(!list.length)return toast("Nowhere to deliver to from here.");
 const q=pick(list),dist=Math.hypot(q.x-p.x,q.z-p.z);
 S.parcel={zone:zoneKey(),name:q.name,x:q.x,z:q.z,t0:Date.now(),limit:Math.round(dist/4.2*1.5+12),reward:Math.round((45+dist*1.1)/5)*5};
 toast("📦 Deliver this parcel to "+q.name+" for "+le(S.parcel.reward)+".")}
function deliver(){
 const q=S.parcel;if(!q)return;
 const fast=(Date.now()-q.t0)/1000<=q.limit,pay_=fast?Math.round(q.reward*1.5):q.reward;
 S.parcel=null;S.en=Math.max(0,S.en-6);S.money+=pay_;S.xp+=15;S.delivered++;
 if(typeof count==="function")count("parcel");
 SFX.cash&&SFX.cash();vib([20,40,20]);
 toast("📦 Delivered! +"+le(pay_)+(fast?" (fast bonus)":""))}
VIEWS.parcel=b=>{
 line(b,"Carry parcels between places for cash. Be quick for a 50% bonus.");
 line(b,"Delivered so far: "+S.delivered);
 if(S.parcel){const q=S.parcel,left=Math.max(0,q.limit-(Date.now()-q.t0)/1000);
  line(b,"Now: take the parcel to "+q.name+(q.zone!==zoneKey()?" in "+zoneLabel(q.zone):"")+".");
  line(b,left>0?"Bonus time left: "+Math.ceil(left)+" seconds":"Bonus time is over, but you still earn "+le(q.reward)+".");
  act(b,"Cancel this parcel",()=>{S.parcel=null;toast("Parcel returned.")})}
 else act(b,"Take a parcel (free)",leave(takeParcel))};

const nearBase=extraNear;
extraNear=p=>{const q=S.parcel;
 if(q&&!paused&&roomFree()&&q.zone===zoneKey()&&Math.hypot(p.x-q.x,p.z-q.z)<3.2)return{label:"Deliver parcel to "+q.name,fn:deliver};
 return nearBase(p)};
const hudBase=hud;
hud=function(){hudBase();const q=S.parcel;if(!q)return;
 const here=q.zone===zoneKey(),d=Math.round(Math.hypot(hero.position.x-q.x,hero.position.z-q.z)),left=Math.max(0,Math.ceil(q.limit-(Date.now()-q.t0)/1000));
 $("#mission").innerHTML+="<br><b style=\"margin-top:6px\">📦 Parcel</b>"+q.name+(here?" · "+d+" m"+(left?" · ⏱ "+left+"s":""):" · in "+zoneLabel(q.zone))};

// ================= awards =================
const total=()=>S.money+S.bank,shiftsAll=()=>Object.values(S.work||{}).reduce((a,b)=>a+b,0);
const dests=()=>DEST.map(d=>d.key||d.zone||"freetown");
const ACH=[
 ["lv3","🌱","Getting started","Reach level 3",()=>level()>=3,200],
 ["lv10","⭐","Big in Salone","Reach level 10",()=>level()>=10,1000],
 ["sav","💰","Saver","Hold Le 10,000 (cash and bank)",()=>total()>=10000,500],
 ["rich","🤑","Big money","Hold Le 100,000 (cash and bank)",()=>total()>=100000,3000],
 ["exp","🧭","Explorer","Visit 4 places",()=>S.visited.length>=4,300],
 ["all","🗺️","Salone traveller","Visit every place in the Travel app",()=>dests().every(k=>S.visited.includes(k)),1500],
 ["d5","📦","Runner","Deliver 5 parcels",()=>S.delivered>=5,200],
 ["d25","🚚","Express","Deliver 25 parcels",()=>S.delivered>=25,800],
 ["wk","💼","Hard worker","Work 10 shifts",()=>shiftsAll()>=10,400],
 ["biz","🏪","Boss","Open your own business",()=>!!S.biz,300],
 ["fr","👥","Popular","Make 5 friends",()=>S.friends.length>=5,250],
 ["pre","🏛️","Mr or Madam President","Win the election",()=>!!S.president,2000]];
APPS.push(["parcel","📦","Deliveries"],["awards","🏆","Awards"]);
VIEWS.awards=b=>{const n=ACH.filter(a=>S.ach[a[0]]).length;line(b,n+" of "+ACH.length+" awards won.");
 for(const [id,ic,name,desc,,rw] of ACH)line(b,(S.ach[id]?"✔ ":"○ ")+ic+" "+name+" – "+desc+(S.ach[id]?"":" (+"+le(rw)+")"))};
setInterval(()=>{if(paused)return;
 for(const [id,ic,name,,ok,rw] of ACH){if(S.ach[id])continue;let done=false;try{done=ok()}catch(e){}
  if(done){S.ach[id]=1;S.money+=rw;S.xp+=50;SFX.promote&&SFX.promote();vib([30,50,30]);toast("🏆 Award: "+name+"! +"+le(rw));save();break}}},2500);

// ================= lucky finds on the road =================
let findT=rnd(120,240);
// ================= landmarks for the new towns and beaches =================
const flagMat=new THREE.MeshBasicMaterial({side:THREE.DoubleSide,map:canvasTex(64,48,g=>{g.fillStyle="#1eb53a";g.fillRect(0,0,64,16);g.fillStyle="#fff";g.fillRect(0,16,64,16);g.fillStyle="#0072c6";g.fillRect(0,32,64,16)})});
const waterM=()=>new THREE.MeshPhongMaterial({color:new THREE.Color("#2a8fb0").convertSRGBToLinear(),shininess:100,specular:0x88bbcc});
const LAND={
 makeni(Z){const ox=Z.ox;
  mesh(new THREE.CylinderGeometry(7,7.4,.6,28),0xcfc7b4,ox+13,.3,64);mesh(new THREE.CylinderGeometry(5.6,5.6,.7,28),0x3f7d45,ox+13,.45,64);
  box(1.6,9,1.6,0xe8e0cf,ox+13,5,64);box(4,.8,4,0xe8e0cf,ox+13,9.6,64);box(.12,2.4,.12,0x444444,ox+13,11.2,64);plane(2.6,1.5,flagMat,ox+14.3,11.9,64,0);
  plane(8,1,textTex(["MAKENI · THE NORTH"],"#14532d","#fff",1024,140),ox+13,2.6,60.6,0);
  for(const [x,z] of [[-2,66],[28,66],[-4,58],[30,58]])mango(ox+x,z)},
 creek(Z){const ox=Z.ox;
  box(90,.2,26,waterM(),ox+13,-.02,76);box(4,.35,24,0x8a6a45,ox+13,.4,70);for(let z=60;z<=80;z+=5)for(const x of [11.2,14.8])box(.25,1.1,.25,0x6b4a2b,ox+x,.1,z);
  for(const [x,z,r,c] of [[4,72,.2,0xe53935],[22,76,-.3,0x1e88e5],[13,84,.1,0xfdd835],[30,70,.4,0x43a047]])canoe(ox+x,z,r,c);
  plane(8,1,textTex(["PORT LOKO · THE CREEK"],"#0d3b7a","#fff",1024,140),ox+13,2.6,60.6,0);
  for(const [x,z] of [[-3,64],[29,64],[-6,72]])palm(ox+x,z)},
 lakka(Z){const ox=Z.ox;
  for(let i=0;i<7;i++)canoe(ox-3+i*4.2,80+(i%2)*6,rnd(-.3,.3),[0xe53935,0x1e88e5,0xfdd835,0x43a047,0xfb8c00][i%5]);
  for(const x of [6,12,18]){box(.2,2.2,.2,0x6b4a2b,ox+x,1.1,64);box(.2,2.2,.2,0x6b4a2b,ox+x+3.5,1.1,64);box(3.7,.12,.12,0x6b4a2b,ox+x+1.75,2.1,64);
   for(let k=0;k<5;k++)box(.15,.5,.05,0xc9d3d9,ox+x+.5+k*.65,1.75,64)}
  hut(ox+10,56,"FISH MARKET");plane(10,1.2,textTex(["LAKKA · FRESH FISH DAILY"],"#b3261e","#fff",1024,120),ox+8,5.2,74,Math.PI)},
 banana(Z){const ox=Z.ox;
  for(const [x,z] of [[22,52],[22,62],[22,72],[-1,66],[-1,78],[8,58]])thatch(ox+x,z);
  for(const [x,z] of [[-8,58],[-6,68],[-9,80],[27,60],[28,74],[27,92],[12,90],[2,88]])palm(ox+x,z);
  box(2.4,.35,34,0x8a6a45,ox+26,.45,116);for(let z=100;z<=130;z+=6)for(const x of [24.9,27.1])box(.25,1.2,.25,0x6b4a2b,ox+x,.1,z);
  for(const [x,z] of [[14,70],[17,74],[12,76]])box(.8,.25,2,0xffffff,ox+x,.35,z);
  plane(10,1.2,textTex(["BANANA ISLAND · WELCOME"],"#0a7a8a","#fff",1024,120),ox+8,5.2,74,Math.PI)}};
const zoneBuildBase=zoneBuild;
zoneBuild=function(Z){zoneBuildBase(Z);const f=LAND[Z.def.land]||LAND[Z.def.feat];if(!f)return;
 const n=scene.children.length;try{f(Z)}catch(e){console.warn("landmark",e)}for(const c of scene.children.slice(n))Z.g.add(c)};

// ================= living sky =================
const skyGroup=new THREE.Group();scene.add(skyGroup);
// sunrise and sunset glow on the horizon
const glowMat=new THREE.MeshBasicMaterial({side:THREE.BackSide,transparent:true,opacity:0,depthWrite:false,fog:false,
 map:canvasTex(8,256,g=>{const l=g.createLinearGradient(0,0,0,256);l.addColorStop(0,"#ff8a3d00");l.addColorStop(.38,"#ff7a3b55");l.addColorStop(.5,"#ffb25bcc");l.addColorStop(.56,"#ff6f91aa");l.addColorStop(1,"#ff6f9100");g.fillStyle=l;g.fillRect(0,0,8,256)})});
const glowDome=new THREE.Mesh(new THREE.SphereGeometry(296,24,12),glowMat);glowDome.renderOrder=1;skyGroup.add(glowDome);
// stars and moon
const starPos=new Float32Array(450*3);for(let i=0;i<450;i++){const a=rnd(0,6.283),e=Math.acos(rnd(.05,1)),r=280;starPos[i*3]=Math.sin(e)*Math.cos(a)*r;starPos[i*3+1]=Math.cos(e)*r;starPos[i*3+2]=Math.sin(e)*Math.sin(a)*r}
const starGeo=new THREE.BufferGeometry();starGeo.setAttribute("position",new THREE.BufferAttribute(starPos,3));
const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,transparent:true,opacity:0,depthWrite:false,fog:false}));skyGroup.add(stars);
const moon=new THREE.Mesh(new THREE.CircleGeometry(9,24),new THREE.MeshBasicMaterial({color:0xfff6d8,transparent:true,opacity:0,fog:false,depthWrite:false}));moon.position.set(-120,170,-190);moon.lookAt(0,0,0);skyGroup.add(moon);
// clouds drift across the sky
const puff=(()=>{const k=document.createElement("canvas");k.width=256;k.height=96;const g=k.getContext("2d");
 for(const [x,y,r] of [[60,56,34],[100,44,40],[146,50,42],[190,58,32],[120,64,36],[80,66,26],[170,68,26]]){const q=g.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,"#fff");q.addColorStop(.6,"#ffffffcc");q.addColorStop(1,"#fff0");g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
 const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;return t})();
const clouds=[];for(let i=0;i<16;i++){const m=new THREE.SpriteMaterial({map:puff,transparent:true,depthWrite:false,fog:false,opacity:.9});const s=new THREE.Sprite(m);
 const w=rnd(60,110);s.scale.set(w,w*.36,1);clouds.push({s,x:rnd(-250,250),z:rnd(-250,250),y:rnd(55,95),v:rnd(1.2,3)});skyGroup.add(s)}
// a few birds in the daytime
const wingM=new THREE.MeshBasicMaterial({color:0x2b2b2b,side:THREE.DoubleSide,fog:false});
const birds=[];for(let i=0;i<7;i++){const g=new THREE.Group(),w1=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.5),wingM),w2=w1.clone();w1.position.x=-.75;w2.position.x=.75;
 const l=new THREE.Group(),r=new THREE.Group();l.add(w1);r.add(w2);g.add(l,r);g.scale.setScalar(1.3);skyGroup.add(g);birds.push({g,l,r,a:rnd(0,6.283),R:rnd(30,95),y:rnd(22,38),v:rnd(.12,.28)*(Math.random()<.5?1:-1),f:rnd(6,10)})}
const warm=new THREE.Color(1,.55,.32),tmp=new THREE.Color();
const bump=(x,c,w)=>Math.exp(-(((x-c)/w)**2));
let tSky=0;
function skyFx(dt){
 tSky+=dt;const p=hero.position,h=S.hour,wetNow=typeof wet==="number"?wet:0,clear=1-wetNow;
 skyGroup.position.set(p.x,0,p.z);
 const glow=clamp(bump(h,5.7,1.0)+bump(h,18.3,1.25),0,1)*clear;
 glowMat.opacity=.85*glow;
 if(glow>.02){scene.fog.color.lerp(warm,glow*.35);sun.color.setRGB(1,1-.32*glow,1-.55*glow)}else sun.color.setRGB(1,.95,.82);
 const d=Math.sin((h-5)/15*Math.PI),night=clamp(.35-d*2,0,1)*clear;
 stars.material.opacity=night*.9;stars.visible=night>.02;moon.material.opacity=night;moon.visible=night>.02;
 const day=clamp(d*1.6,.3,1);
 for(const c of clouds){c.x+=c.v*dt;const dx=((c.x-p.x+260)%520+520)%520-260,dz=((c.z-p.z+260)%520+520)%520-260;c.s.position.set(dx,c.y,dz);
  c.s.material.opacity=clamp(.55+wetNow*.4,.4,.95)*(inside&&!ZONES[inside]?0:1);
  tmp.setScalar(.3+.7*day);tmp.lerp(new THREE.Color(.45,.48,.52),wetNow*.7);if(glow>.02)tmp.lerp(warm,glow*.5);c.s.material.color.copy(tmp)}
 const birdsOn=h>6.2&&h<17.8&&wetNow<.2&&roomFree();
 for(const b of birds){b.g.visible=birdsOn;if(!birdsOn)continue;b.a+=b.v*dt;b.g.position.set(Math.cos(b.a)*b.R,b.y+Math.sin(tSky*.7+b.R)*2,Math.sin(b.a)*b.R);b.g.rotation.y=-b.a+(b.v>0?0:Math.PI);
  const f=Math.sin(tSky*b.f)*.7;b.l.rotation.z=f;b.r.rotation.z=-f}}
const wlBase=weatherLight;
weatherLight=function(dt){wlBase(dt);skyFx(dt)};

// ================= every frame: parcel marker, lucky finds =================
const frameBase=extraFrame;
extraFrame=(dt,p)=>{frameBase(dt,p);
 const q=S.parcel,on=!!q&&roomFree()&&q.zone===zoneKey();pMark.visible=on;
 if(on){pMark.position.set(q.x,4.2+Math.sin(performance.now()/260)*.3,q.z);pMark.rotation.y=performance.now()/500}
 if(!paused&&roomFree()&&!riding()&&(findT-=dt)<0){findT=rnd(150,300);const m=Math.round(rnd(20,70)/5)*5;S.money+=m;S.found++;SFX.cash&&SFX.cash();toast("💰 You found "+le(m)+" on the road!")}};

// ================= graphics setting =================
const QN={auto:"Auto",low:"Low (battery saver)",high:"High"};
if(S.lite&&S.quality==="auto")S.quality="low";          // the old fast/pretty switch becomes "Low"
function applyQuality(){const q=S.quality||"auto";S.lite=q==="low";
 sun.castShadow=q!=="low";sun.shadow.mapSize.set(q==="high"?2048:1024,q==="high"?2048:1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}
 renderer.setPixelRatio(q==="low"?1:Math.min(devicePixelRatio,q==="high"?2:1.6));light=q!=="auto";frames=0;slow=0;resize()}
if(S.quality!=="auto")applyQuality();
const settingsBase=VIEWS.settings;
VIEWS.settings=b=>{
 settingsBase(b);
 [...b.querySelectorAll("button.do")].find(x=>/^Graphics: (pretty|fast)/.test(x.textContent))?.remove();   // replaced by the 3-way choice below
 const first=b.querySelector("button.do");
 const add=(label,fn)=>{const n=b.children.length;act(b,label,fn);const el_=b.children[n];if(first)b.insertBefore(el_,first)};
 add("Graphics: "+QN[S.quality||"auto"]+" (tap to change)",()=>{S.quality=S.quality==="auto"?"low":S.quality==="low"?"high":"auto";applyQuality();toast("Graphics: "+QN[S.quality])});
 add("Vibration: "+(S.vib?"on":"off"),()=>{S.vib=!S.vib;if(S.vib)vib(30)})};

// ================= phone comfort =================
// floating stick: touch the left side of the screen and the stick appears under your thumb
const stickEl=$("#stick"),canvas=$("#c"),coarse=matchMedia("(pointer: coarse)").matches;
if(coarse)addEventListener("pointerdown",e=>{
 if(e.target!==canvas||e.pointerType==="mouse"||stickId!==null||paused)return;
 if(e.clientX>innerWidth*.45||e.clientY<innerHeight*.3)return;
 e.stopImmediatePropagation();
 stickEl.style.left=clamp(e.clientX-64,4,innerWidth-132)+"px";stickEl.style.bottom=clamp(innerHeight-e.clientY-64,4,innerHeight-132)+"px";
 stickId=e.pointerId;try{stickEl.setPointerCapture(e.pointerId)}catch(err){}stickAt(e)},true);
for(const n of ["pointerup","pointercancel"])stickEl.addEventListener(n,()=>{stickEl.style.left=stickEl.style.bottom=""});
// buzz a little on important moments, and when pressing the action button
$("#act").addEventListener("click",()=>vib(12));
const toastBase=toast;
toast=function(m){toastBase(m);if(/^(Daily task|PROMOTED|📦 Delivered|🏆)/.test(m))vib([20,40,20])};
// keep the screen on while playing, save when the app is hidden, quiet the sound when it is
let wake=null;
async function keepAwake(){try{if("wakeLock"in navigator&&!document.hidden&&!wake){wake=await navigator.wakeLock.request("screen");wake.addEventListener("release",()=>wake=null)}}catch(e){}}
addEventListener("pointerdown",keepAwake,{once:true});
document.addEventListener("visibilitychange",()=>{
 if(document.hidden){save();try{if(typeof ac!=="undefined"&&ac&&ac.suspend)ac.suspend()}catch(e){}}
 else{try{if(typeof ac!=="undefined"&&ac&&ac.resume)ac.resume()}catch(e){}keepAwake()}});
addEventListener("pagehide",()=>save());
})();
