// Hastings, Calaba Town, Bo and Kenema, four more beaches, and the travel app that links them.
"use strict";
if(!S.visited)S.visited=["freetown"];

// ---- shared bits ----
const roadM=surface("#45474b",["#35373a","#5a5d62","#6b6b68"],3000,2,24),payL=paving(3,40),payR=paving(2,40);
function roadSet(ox,len){box(12,.1,len,roadM,ox+13,0,0);box(11,.2,len,payL,ox+1.5,0,0);box(6,.2,len,payR,ox+22,0,0);const h=len/2-5;
 for(let z=-h;z<h;z+=8)box(.25,.02,3.5,0xf5f1d0,ox+13,.07,z);
 for(let z=-h;z<h;z+=5){box(.4,.25,2.5,0xf2c230,ox+7.1,.1,z);box(.4,.25,2.5,0xf2c230,ox+18.9,.1,z)}
 for(let z=-h+8;z<h;z+=17){lamp(ox+6.6,z,1);lamp(ox+19.4,z+8.5,-1)}}
const trunkG=new THREE.CylinderGeometry(.2,.3,3,8),canG=new THREE.SphereGeometry(2.3,10,8);
function mango(x,z){mesh(trunkG,0x6b4a2b,x,1.5,z);const c=mesh(canG,pick([0x2f7d34,0x3a8a3a,0x2a6f30]),x,rnd(4.2,5),z);c.scale.set(1,.8,1)}
function hills(ox,s){for(const [x,z,r,h] of [[-10,115,45,30],[45,105,35,22],[-60,95,30,18]]){
 const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),mat(0x3f7d45));m.position.set(ox+x,h/2-2,s*z);scene.add(m);
 for(let i=0;i<10;i++){const a=rnd(-1.4,1.4),t=rnd(.15,.7),R=r*(1-t);box(2.4,1.8,2,pick([0xffffff,0xf4e3b2,0xf7c9b6]),ox+x+Math.sin(a)*R,h*t-1,s*(z-Math.cos(a)*R))}}}
function arch(ox,text){for(const x of [6,20])box(.8,7,.8,0x3a3a3a,ox+x,3.5,-58);box(15,1.6,.6,0x0d3b7a,ox+13,6.2,-58);
 const m=textTex([text],"#0d3b7a","#fff",1024,128);plane(14.4,1.4,m,ox+13,6.2,-57.68,0);plane(14.4,1.4,m,ox+13,6.2,-58.32,Math.PI)}
function shopHouse(ox,p){house(ox-9,p.z,8,rnd(6,8),13,p.c);plane(11,2,textTex([p.name],p.sign,"#fff"),ox-4.9,4,p.z,Math.PI/2);
 box(2.6,.06,4,0xffd54a,ox-3.4,.13,p.z);const aw=box(1.6,.1,6,pick([0xc62828,0x1565c0,0x2e7d32]),ox-4.3,3.05,p.z);aw.rotation.z=-.22;box(.2,2.8,2.4,0x3b2a20,ox-4.95,1.4,p.z)}
const clockFace=(()=>{const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d");g.fillStyle="#fff";g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle="#222";g.lineWidth=6;g.stroke();
 for(let i=0;i<12;i++){const a=i/12*6.283;g.beginPath();g.moveTo(64+Math.sin(a)*50,64-Math.cos(a)*50);g.lineTo(64+Math.sin(a)*56,64-Math.cos(a)*56);g.stroke()}
 g.lineWidth=7;g.beginPath();g.moveTo(64,64);g.lineTo(64-30,64-20);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(64,64);g.lineTo(64+10,64-44);g.stroke();
 const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return new THREE.MeshBasicMaterial({map:t})})();

// ---- zone definitions ----
const ZONES={},NPC_SHIRTS=[0x222222,0xc62828,0x6a1b9a,0x00897b,0xef6c00,0x1565c0,0xfdd835];
const TOWN_PLACE_IDS=["motor","market","cook","clinic","guest"];
const ZDEF=[
 {id:"hastings",kind:"town",name:"Hastings",ox:1000,ground:["#6f8f48",["#5d7c3a","#88a35a","#8a7350"]],trees:"palm",land:"airfield",
  places:["Hastings Motor Park","Hastings Market","Pa Sorie Cook Shop","Hastings Health Centre","Airfield Guest House"],
  shops:["Phone Credit","Airfield Provisions","Barber Shop","Tailor","Bakery","Hardware","Photo Studio"],folk:["Joseph","Patricia","Emmanuel","Gladys","Samuel","Rebecca"]},
 {id:"calaba",kind:"town",name:"Calaba Town",ox:1400,ground:["#6f8f48",["#5d7c3a","#88a35a","#8a7350"]],trees:"palm",land:"junction",containers:true,
  places:["Calaba Town Motor Park","Calaba Town Market","Junction Chop Bar","Calaba Town Clinic","Waterloo Road Guest House"],
  shops:["FRESH FISH","PHONE REPAIR","COLD WATER","TAILOR","SALON","MONEY TRANSFER","BARBER"],folk:["Victor","Yeabu","Tamba","Zainab","Alpha","Marie"]},
 {id:"bo",kind:"town",name:"Bo",ox:1800,ground:["#a85d3a",["#8f4a2e","#c27a4d","#6e3a22"]],trees:"mango",land:"tower",
  places:["Bo Motor Park","Bo Central Market","Mende Cook Shop","Bo Government Hospital","Bo Guest House"],
  shops:["Phone Credit","Cold Store","Tailor","Bo Pharmacy","Bakery","Hardware","Photo Studio"],folk:["Sahr","Finda","Musa","Jattu","Mohamed K.","Nyuma"]},
 {id:"kenema",kind:"town",name:"Kenema",ox:2200,ground:["#7a8a4a",["#8f4a2e","#6a7a3a","#a07a4a"]],trees:"mango",land:"diamond",
  places:["Kenema Motor Park","Kenema Market","Eastern Cook Shop","Kenema Government Hospital","Hangha Road Guest House"],
  shops:["Diamond Dealers","Gold Buyers","Provisions","Phone Credit","Tailor","Pharmacy","Bakery"],folk:["Alie","Bockarie","Sia","Lahai","Fanta","Kondowa"]},
 {id:"aberdeen",kind:"beach",name:"Aberdeen Beach",ox:2600,sand:["#e3cf9f","#d9bb80","#f4e0b4","#c9ab74"],sea:"#1d7fb0",sign:"#0d6b8a",feat:"aberdeen",
  shops:["Fresh Fish Grill","Beach Provisions","Cold Drinks"],folk:["Peter","Kelfala","Haja","Alimamy"]},
 {id:"river2",kind:"beach",name:"River No. 2 Beach",ox:3000,sand:["#e8d6a8","#d9c590","#f4e6bd","#c9b27c"],sea:"#1f8aa8",sign:"#116b3a",feat:"river2",
  shops:["River Grill","Craft Market","Cold Drinks"],folk:["Mabinty","Amadu","Rugiatu","Abu K."]},
 {id:"tokeh",kind:"beach",name:"Tokeh Beach",ox:3400,sand:["#f7f0de","#ece3cb","#ffffff","#e0d6b8"],sea:"#27c3c7",sign:"#0a7a8a",feat:"tokeh",
  shops:["Palm Bar","Beach Resort Shop","Cold Drinks"],folk:["Sheku","Daniel","Mariatu","Ansu"]},
 {id:"bureh",kind:"beach",name:"Bureh Beach",ox:3800,sand:["#d9c08a","#c8ac74","#e6d09c","#b89a64"],sea:"#17709b",sign:"#0d3b7a",feat:"bureh",
  shops:["Surf Shack","Fresh Fish Grill","Cold Drinks"],folk:["Saidu","Memuna","Josephine","Brima"]},
 {id:"makeni",kind:"town",name:"Makeni",ox:4200,ground:["#a0623a",["#8f4a2e","#c27a4d","#6e3a22"]],trees:"mango",land:"roundabout",
  places:["Makeni Motor Park","Makeni Central Market","Bombali Cook Shop","Makeni Government Hospital","Northern Guest House"],
  shops:["Phone Credit","Cold Store","Tailor","Pharmacy","Bakery","Hardware","Photo Studio"],folk:["Kadiatu","Ibrahim","Aminata","Foday","Isata","Mohamed T."]},
 {id:"portloko",kind:"town",name:"Port Loko",ox:4600,ground:["#7a8a4a",["#5d7c3a","#88a35a","#8a7350"]],trees:"palm",land:"creek",
  places:["Port Loko Motor Park","Port Loko Market","Creek Cook Shop","Port Loko Health Centre","Creekside Guest House"],
  shops:["Fresh Fish","Phone Credit","Tailor","Cold Water","Provisions","Barber Shop","Bakery"],folk:["Mariama","Santigie","Fatmata","Bai","Haja K.","Umaru"]},
 {id:"lakka",kind:"beach",name:"Lakka Beach",ox:5000,sand:["#e3cf9f","#d9bb80","#f4e0b4","#c9ab74"],sea:"#1b86b5",sign:"#b3261e",feat:"lakka",
  shops:["Fish Grill","Beach Provisions","Cold Drinks"],folk:["Tejan","Hawa","Sorie","Mamie"]},
 {id:"banana",kind:"beach",name:"Banana Island",ox:5400,sand:["#fbf4e1","#f0e6c8","#ffffff","#e8dcb8"],sea:"#2ad0cf",sign:"#0a7a8a",feat:"banana",
  shops:["Island Grill","Craft Stall","Coconut Bar"],folk:["Ansu","Kadie","Yusuf","Fatu"]}];
for(const d of ZDEF){const ox=d.ox,B=d.kind==="beach"?{x0:ox-3.9,x1:ox+24.5,z0:-40,z1:98}:{x0:ox-3.9,x1:ox+24.5,z0:-60,z1:60};
 const Z={...d,def:d,B,len:d.kind==="beach"?42:55,spawn:d.kind==="beach"?[ox+10,36]:[ox+2,-50],yaw:0,built:false,cars:[],spin:[],places:[]};
 if(d.kind==="town")d.places.forEach((n,i)=>Z.places.push({id:TOWN_PLACE_IDS[i],name:n,z:[-45,-22,0,22,44][i],x:ox-3.4,c:["#d9d2c0","#f2c46d","#e8927c","#e6f2ef","#9fc9c0"][i],sign:["#7a3b00","#b3261e","#136f3a","#0a7a5a","#5b2a86"][i]}));
 else Z.places.push({id:"motor",name:"Taxi Stand",x:ox+3,z:44},{id:"bar",name:"Beach Bar",x:ox+1.4,z:58},{id:"fish",name:"Fishermen",x:ox+19.5,z:85},{id:"swim",name:"Swim in the sea",x:ox+16,z:97.4});
 ZONES[d.id]=Z}

// ---- building a zone ----
function zoneFolk(Z,names){names.forEach((name,i)=>{const g=person(pick(NPC_SHIRTS),pick([0x24385e,0x333333,0x5d4037]),pick([0x6b4330,0x7a4f37,0x55301f]));
 g.position.set(i%3===2?Z.ox+rnd(20,24):Z.ox+rnd(-1,5),.1,rnd(-Z.len,Z.len));folk.push({g,name,dir:Math.random()<.5?1:-1,v:rnd(.8,1.6),stop:0,zone:Z.id})})}
function zoneTraffic(Z){const plan=Z.kind==="beach"?[["poda",10,1,5.5],["super",11.9,1,12],["ev",14.1,-1,9],["keke",16,-1,5],["okada",8,1,8]]:[["poda",10,1,5.5],["taxi",10,1,6],["super",11.9,1,12],["hyper",11.9,1,12],["ev",14.1,-1,9],["suv",14.1,-1,9],["keke",16,-1,5],["taxi",16,-1,6],["okada",8,1,8],["okada",18,-1,8]];
 plan.forEach(([k,x,dir,v],i)=>{const g=MK[k]();g.position.set(Z.ox+x,0,-Z.len+2*Z.len*(i+.5)/plan.length);g.rotation.y=dir>0?0:Math.PI;scene.add(g);Z.cars.push({g,dir,v,kind:k})})}
function buildTown(Z){const ox=Z.ox,d=Z.def;
 box(120,1,170,surface(d.ground[0],d.ground[1],2600,14,20),ox,-.56,0);roadSet(ox,150);hills(ox,1);arch(ox,"WELCOME TO "+d.name.toUpperCase());
 Z.places.forEach((p,i)=>{shopHouse(ox,p);zebra(ox,p.z);if(i<4)house(ox-9,(p.z+Z.places[i+1].z)/2+1,7,rnd(5,9),5,pick(colours))});
 for(let z=-56,i=0;z<=56;z+=13,i++){
  if(d.containers){const col=pick([0xc62828,0x1565c0,0x2e7d32,0xf2b705,0x6a1b9a]);box(2.6,2.7,6,col,ox+27,1.35,z);if(i%3===1)box(2.6,2.7,6,pick([0x0072c6,0xe65100,0x455a64]),ox+27,4.05,z);plane(5,.9,textTex([d.shops[i%d.shops.length]],"#111","#fff",256,50),ox+25.69,1.5,z,-Math.PI/2)}
  else{house(ox+29,z,8,rnd(5,10),11,pick(colours));plane(8,1.5,textTex([d.shops[i%d.shops.length]],pick(["#0d3b7a","#b3261e","#136f3a","#111"]),"#fff"),ox+24.9,3,z,-Math.PI/2)}
  if(d.trees==="palm"){palm(ox+6,z+4);palm(ox+24,z)}else{mango(ox+5,z+4);mango(ox+24,z+1)}}
 for(const z of [-35,-10,15,38])umbrella(ox-2.8,z+5);
 billboard(ox+23,-33,-1);billboard(ox+3.2,30,1);shelter(ox+21.5,-8,-1);
 parkCar(MK.super(),ox+17.9,40,-1);parkCar(MK[pick(["ev","suv"])](),ox+8,-30,1);
 if(d.land==="airfield"){box(18,7,22,0x9aa3ab,ox-16,3.5,64);box(18.4,.6,22.4,0x6f7880,ox-16,7.3,64);plane(10,1.6,textTex(["HASTINGS AIRFIELD"],"#0d3b7a","#fff",1024,160),ox-16,5,52.8,0);
  mesh(new THREE.CylinderGeometry(.6,.6,6,12),0xffffff,ox-34,1.1,50,undefined).rotation.x=Math.PI/2;box(9,.15,1.3,0xe0e0e0,ox-34,1.6,50.6);box(.15,1.5,1.1,0x0072c6,ox-34,2,47.4);
  box(.15,5,.15,0x888888,ox+26,2.5,40);const w=mesh(new THREE.ConeGeometry(.35,1.6,8),0xff7a1a,ox+26.8,4.6,40);w.rotation.z=-Math.PI/2}
 if(d.land==="junction"){for(const x of [6,20])box(.5,6.5,.5,0x555a60,ox+x,3.25,62);box(15,2.6,.4,0x116b3a,ox+13,6.4,62);const m=textTex(["Waterloo →   ← Freetown"],"#116b3a","#fff",1024,160);plane(14.4,2.2,m,ox+13,6.4,61.78,Math.PI);plane(14.4,2.2,m,ox+13,6.4,62.22,0)}
 if(d.land==="tower"){mesh(new THREE.CylinderGeometry(5,5.4,.8,24),0xcfc7b4,ox+13,.4,64);box(2.6,10,2.6,0xe8e0cf,ox+13,5.8,64);box(3.4,2.8,3.4,0xe8e0cf,ox+13,12.2,64);
  mesh(new THREE.ConeGeometry(2.6,2.4,4),0x8a3b2b,ox+13,14.8,64).rotation.y=Math.PI/4;
  for(const [dx,dz,ry] of [[0,1.72,0],[0,-1.72,Math.PI],[1.72,0,Math.PI/2],[-1.72,0,-Math.PI/2]])plane(2.2,2.2,clockFace,ox+13+dx,12.2,64+dz,ry);
  plane(6,1,textTex(["BO TOWN"],"#14532d","#fff",512,90),ox+13,2.4,62.4,0)}
 if(d.land==="diamond"){mesh(new THREE.CylinderGeometry(3,3.4,2,20),0xcfc7b4,ox+13,1,64);const dm=new THREE.Mesh(new THREE.OctahedronGeometry(2.6),new THREE.MeshPhongMaterial({color:0x9fe3ff,shininess:150,specular:0xffffff,flatShading:true}));dm.scale.y=1.4;dm.position.set(ox+13,5.6,64);scene.add(dm);Z.spin.push(dm);
  plane(7,1,textTex(["KENEMA · DIAMOND COUNTRY"],"#0d3b7a","#fff",1024,140),ox+13,2.4,61.5,0)}
 zoneFolk(Z,d.folk);zoneTraffic(Z)}
function thatch(x,z){box(3,1.8,3,0xe8dcc0,x,.9,z);const r=new THREE.Mesh(new THREE.ConeGeometry(2.6,1.8,8),mat(0xb08a3e));r.position.set(x,2.7,z);r.castShadow=true;scene.add(r);box(.9,1.4,.1,0x6b4a2b,x,.7,z+1.52)}
function buildBeach(Z){const ox=Z.ox,d=Z.def;
 box(120,1,170,surface("#6f8f48",["#5d7c3a","#88a35a","#8a7350"],2600,14,20),ox,-.56,0);roadSet(ox,90);hills(ox,-1);
 box(70,.24,60,surface(d.sand[0],d.sand.slice(1),2500,10,5),ox+8,0,70);
 box(220,.2,80,new THREE.MeshPhongMaterial({color:new THREE.Color(d.sea).convertSRGBToLinear(),shininess:120,specular:0x88bbcc}),ox,-.02,142);box(60,.26,1.2,0xf2fbff,ox+8,0,101.6);
 plane(9,1.6,textTex([d.name.toUpperCase()],d.sign,"#fff"),ox+18,3.4,74,Math.PI);box(.2,3,.2,0x8a6a45,ox+14,1.5,74.1);box(.2,3,.2,0x8a6a45,ox+22,1.5,74.1);
 [[-15,0],[5,1],[25,2]].forEach(([z,i])=>{const p={name:d.shops[i],z,c:pick(colours),sign:pick(["#0d3b7a","#b3261e","#136f3a","#7a3b00"])};shopHouse(ox,p);zebra(ox,z)});
 for(let z=-30,i=0;z<=30;z+=20,i++){house(ox+29,z,8,rnd(5,8),11,pick(colours));plane(8,1.5,textTex([["Phone Credit","Provisions","Barber Shop","Bakery"][i%4]],pick(["#0d3b7a","#b3261e","#136f3a"]),"#fff"),ox+24.9,3,z,-Math.PI/2)}
 for(const [x,z] of [[-6,56],[-8,72],[20,66],[24,80],[-2,92],[26,50],[-5,46],[26,92]])palm(ox+x,z);
 for(const [x,z] of [[-3,66],[19,74],[22,62],[-3,84]])umbrella(ox+x,z);
 hut(ox-1.6,58,"BEACH BAR");
 box(.3,3,.3,0x6b4a2b,ox+3,1.5,45);plane(2.6,.8,textTex(["TAXI STAND"],"#fdd835","#111",256,80),ox+3,3.3,45,Math.PI);shelter(ox+4.2,38,1);billboard(ox+23,-20,-1);
 parkCar(MK.super(),ox+17.9,10,-1);
 for(const [x,z,r,c] of [[19,88,.3,0xe53935],[22,84,-.2,0x1e88e5],[17,92,.1,0xfdd835]])canoe(ox+x,z,r,c);
 if(d.feat==="aberdeen"){for(const [x,z,r,c] of [[-1,80,1.4,0x43a047],[2,90,1.5,0xfb8c00],[6,94,1.6,0xe53935],[11,98,1.5,0x1e88e5]])canoe(ox+x,z,r,c);
  box(2.4,.35,34,0x8a6a45,ox+26,.45,116);for(let z=100;z<=130;z+=6)for(const x of [24.9,27.1])box(.25,1.2,.25,0x6b4a2b,ox+x,.1,z);
  house(ox+29,22,8,6,11,"#cfe3f7");plane(8,1.5,textTex(["Aberdeen Fish Market"],"#0d6b8a","#fff"),ox+24.9,3,22,-Math.PI/2)}
 if(d.feat==="river2"){box(7,.1,64,new THREE.MeshPhongMaterial({color:new THREE.Color("#2a8fb0").convertSRGBToLinear(),shininess:100}),ox-9,.14,72);box(8,.2,2.4,0x8a6a45,ox-9,.3,70);
  const m=new THREE.Mesh(new THREE.ConeGeometry(25,18,12),mat(0x3f7d45));m.position.set(ox+48,7,70);scene.add(m);for(const [x,z] of [[30,60],[34,76],[-14,50]])mango(ox+x,z)}
 if(d.feat==="tokeh"){for(const [x,z] of [[22,56],[22,66],[-1,70],[-1,80]])thatch(ox+x,z);for(const [x,z] of [[14,70],[17,74],[12,76],[6,70],[3,76]])box(.8,.25,2,0xffffff,ox+x,.35,z);for(const [x,z] of [[-8,60],[28,76],[27,96]])palm(ox+x,z)}
 if(d.feat==="bureh"){for(const [x,z,c] of [[1,78,0xe53935],[2.2,78.4,0x1e88e5],[3.4,78,0xfdd835],[4.6,78.4,0x43a047]]){const b=box(.5,3,.1,c,ox+x,1.5,z);b.rotation.z=.12}
  hut(ox+5,60,"SURF SHACK");canoe(ox+12,92,.2,0xfb8c00)}
 addWaves(Z.id,ox,d.feat==="bureh"?5:3);zoneFolk(Z,d.folk);zoneTraffic(Z)}
function zoneBuild(Z){const n=scene.children.length,g=new THREE.Group();scene.add(g);(Z.kind==="beach"?buildBeach:buildTown)(Z);for(const c of scene.children.slice(n+1))g.add(c);g.visible=false;Z.g=g}

// ---- going there ----
function enterZone(id,x,z){const Z=ZONES[id];if(!Z.built){Z.built=true;zoneBuild(Z)}
 if(!inside)back={x:hero.position.x,z:hero.position.z};
 inside=id;S.bike=0;S.ride=null;Object.assign(BOUNDS,Z.B);hero.position.set(x??Z.spawn[0],.1,z??Z.spawn[1]);hero.rotation.y=yaw=Z.yaw;Z.g.visible=true}
const DEST=[
 {name:"Freetown",fare:40,h:1},{name:"Lumley Beach",fare:30,h:1,lumley:true,key:"lumley"},
 {name:"Hastings",zone:"hastings",fare:60,h:1},{name:"Calaba Town",zone:"calaba",fare:50,h:1},
 {name:"Aberdeen Beach",zone:"aberdeen",fare:40,h:1},{name:"River No. 2 Beach",zone:"river2",fare:120,h:2},
 {name:"Tokeh Beach",zone:"tokeh",fare:150,h:2},{name:"Bureh Beach",zone:"bureh",fare:180,h:3},
 {name:"Bo",zone:"bo",fare:300,h:4},{name:"Kenema",zone:"kenema",fare:450,h:6},
 {name:"Lakka Beach",zone:"lakka",fare:70,h:1},{name:"Banana Island",zone:"banana",fare:220,h:3},
 {name:"Port Loko",zone:"portloko",fare:260,h:4},{name:"Makeni",zone:"makeni",fare:380,h:5}];
const here=()=>ZONES[inside]?ZONES[inside].name:(inside?"":hero.position.z>72?"Lumley Beach":"Freetown");
function travel(d){
 if(S.money<d.fare)return toast("You need Le "+d.fare+" for the fare.");
 if(S.en<d.h*3+3)return toast("You are too tired for the trip. Eat or sleep first.");
 S.money-=d.fare;S.en=Math.max(0,S.en-d.h*3);pass(d.h);
 if(d.zone)enterZone(d.zone);
 else{if(inside)leaveRoom();S.bike=0;S.ride=null;if(d.lumley){hero.position.set(8,.1,78);yaw=0}else{hero.position.set(2,.1,-40);yaw=Math.PI}hero.rotation.y=yaw}
 const key=d.key||d.zone||"freetown";
 if(!S.visited.includes(key)){S.visited.push(key);S.xp+=40;toast("Welcome to "+d.name+"! +40 XP")}else toast("You arrived in "+d.name+".")}
const destList=()=>DEST.filter(d=>d.name!==here());
function travelMenu(){panel("Motor Park",["Poda-poda and cars to other towns and beaches. Fares are one way, long trips tire you out.","You are in "+here()+"."],destList().map(d=>[d.name+" · Le "+d.fare+" · "+d.h+"h",()=>travel(d)]))}
APPS.push(["travel","🚌","Travel"]);
VIEWS.travel=b=>{line(b,"You are in "+here()+". Fares are one way.");for(const d of destList())act(b,d.name+" · "+le(d.fare)+" · "+d.h+"h",leave(()=>travel(d)))};
const baseContacts=VIEWS.contacts;
VIEWS.contacts=b=>{if(!S.friends.length)return line(b,"No friends yet.");for(const f of S.friends){const who=folk.find(x=>x.name===f);if(!who)continue;
 act(b,"Visit "+f+(who.zone?" ("+ZONES[who.zone].name+")":""),leave(()=>{if(!pay(20))return;
  if(who.zone)enterZone(who.zone,who.g.position.x+1,who.g.position.z);else{if(inside)leaveRoom();hero.position.set(who.g.position.x+1,.1,who.g.position.z)}who.stop=8;toast("You met "+f+".")}))}};

// ---- what you can do in a zone ----
const ZACT={
 motor:travelMenu,
 market:Z=>panel(Z.name+" market",["Traders from the whole district sell here.","You have "+S.goods+" item(s)."],[["Buy 10 items, Le 280",spend(280,()=>{S.goods+=10;toast("10 items bought. Sell them to people.")})],["Sell all your items, Le 75 each",()=>{if(!S.goods)return toast("You have nothing to sell.");const m=S.goods*75;S.money+=m;S.goods=0;S.xp+=15;toast("Sold! +Le "+m)}]]),
 cook:()=>panel("Cook shop","“Come eat, my pikin!”",[["Rice and cassava leaf, Le 100",()=>buy(100,45,15)],["Ginger drink, Le 30",()=>buy(30,15,0)]]),
 clinic:()=>app("care"),
 guest:()=>ACTIONS.home(),
 bar:()=>panel("Beach Bar","Cold drinks and grilled fish by the sea.",[["Grilled fish and plantain, Le 90",()=>buy(90,35,10)],["Fresh coconut, Le 25",()=>buy(25,12,2)]]),
 fish:()=>panel("Fishermen","“Fresh from the boat!”",[["Buy 5 fresh fish, Le 120",spend(120,()=>{S.goods+=5;toast("Now sell the fish to people.")})]]),
 swim:()=>panel("The sea","A swim cools you down and clears your head.",[["Swim for an hour",()=>{if(S.swim===S.day)return toast("You already swam today.");if(tired(10))return;S.swim=S.day;S.en-=10;S.hp=Math.min(100,S.hp+20);S.xp+=10;pass(1);toast("Refreshing! +20 health")}]])};
Object.assign(ACTIONS,{motor:travelMenu,lbar:ZACT.bar,lfish:ZACT.fish,lswim:ZACT.swim});
const en2=extraNear;
extraNear=p=>{const Z=ZONES[inside];if(!Z)return en2(p);
 if(p.z<Z.B.z0+1.5)return {label:"Back to Freetown",fn:leaveRoom};
 for(const q of Z.places)if(Math.hypot(p.x-q.x,p.z-q.z)<3)return {label:"Enter "+q.name,fn:()=>ZACT[q.id](Z)};
 return null};
const zoneName=()=>here(),zoneOx=()=>ZONES[inside]?ZONES[inside].ox:0,zonePlaces=()=>ZONES[inside]?ZONES[inside].places:PLACES;

// ---- every frame ----
const frame2=extraFrame;
extraFrame=(dt,p)=>{frame2(dt,p);
 const now=performance.now();
 for(const id in ZONES){const Z=ZONES[id];if(Z.g)Z.g.visible=inside===id}
 for(const w of waves){if(w.id==="freetown"?!!inside:inside!==w.id)continue;const t=(now/2600+w.i/w.n)%1;w.m.position.set(w.ox+8,.1,103+t*9);w.m.material.opacity=.75*(1-t);w.m.scale.x=40+t*10}
 const Z=ZONES[inside];if(!Z)return;
 for(const s of Z.spin)s.rotation.y=now/900;
 let near=99;for(const c of Z.cars){const d=Math.hypot(p.x-c.g.position.x,p.z-c.g.position.z);if(d<near)near=d}
 SFX.ambience(Math.max(0,1-near/45),Z.kind==="beach"?Math.max(0,Math.min(1,(p.z-70)/15)):0);
 if(paused)return;
 for(const c of Z.cars){const cz=c.g.position.z,ahead=(p.z-cz)*c.dir;if(!(Math.abs(p.x-c.g.position.x)<1.8&&ahead>0&&ahead<6))c.g.position.z+=c.dir*c.v*dt;if(Math.abs(c.g.position.z)>Z.len)c.g.position.z=-Z.len*c.dir}};
