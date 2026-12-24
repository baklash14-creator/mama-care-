// Salone Life: a small third-person life game on a Freetown-style street.
"use strict";
// Who is playing: set by login.html (accounts are stored in this browser).
const USER=(()=>{try{return JSON.parse(localStorage.getItem("sl:users")||"{}")[sessionStorage.getItem("sl:user")]||null}catch(e){return null}})();
if(!USER){location.replace("login.html");throw new Error("Please log in first")}
const KEY="salonelife:u:"+sessionStorage.getItem("sl:user");
let S={money:500,hp:100,en:80,step:0,job:false,room:false,goods:0,friends:[],trips:0,goals:0,bike:0,ride:null,day:1,hour:8,x:2,z:38,xp:0};
try{S={...S,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
if(S.name===undefined){S.name=USER.name;S.skin=USER.skin;S.made=true;if(S.shirt===undefined)S.shirt=USER.shirt}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// Side streets that branch off the main road (s=1 east, s=-1 west). Used by the world, the hills and streets.js.
const STREETS=[{n:"Pademba Road",z:-112,s:1},{n:"Rawdon Street",z:-142,s:1},{n:"Wellington Street",z:-282,s:1},{n:"Kissy Road",z:-326,s:1},{n:"Wilkinson Road",z:-130,s:-1},{n:"Bathurst Street",z:-194,s:-1},{n:"Circular Road",z:-232,s:-1},{n:"Bai Bureh Road",z:-322,s:-1},{n:"Howe Street",z:-92,s:-1},{n:"Gloucester Street",z:-162,s:-1},{n:"Charlotte Street",z:-176,s:1},{n:"Garrison Street",z:-358,s:-1},{n:"Siaka Stevens Street",z:-368,s:1},{n:"Masiaka Road",z:-420,s:-1},{n:"Bo Road",z:-448,s:1},{n:"Makeni Road",z:-500,s:-1},{n:"Kenema Road",z:-540,s:1},{n:"Koidu Road",z:-590,s:-1},{n:"Port Loko Road",z:-630,s:1},{n:"Kabala Road",z:-680,s:-1},{n:"Moyamba Road",z:-724,s:1},{n:"Bonthe Road",z:-758,s:-1}];
const nearSt=(side,z,pad)=>STREETS.some(t=>t.s===side&&Math.abs(z-t.z)<pad);
const $=s=>document.querySelector(s),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];

const renderer=new THREE.WebGLRenderer({canvas:$("#c"),antialias:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
const scene=new THREE.Scene();scene.background=new THREE.Color(0x8fd0f5);scene.fog=new THREE.Fog(0x8fd0f5,70,190);
const cam=new THREE.PerspectiveCamera(60,1,.1,400);
renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.92;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const sun=new THREE.DirectionalLight(0xfff2d0,.6);sun.position.set(30,60,20);
const sky=new THREE.HemisphereLight(0xffffff,0x6b5a48,.6);scene.add(sun,sky,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-32,right:32,top:32,bottom:-32,near:1,far:150});sun.shadow.bias=-.0006;sun.shadow.normalBias=.04;
function resize(){renderer.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerWidth<innerHeight?72:58;cam.updateProjectionMatrix()}
addEventListener("resize",resize);resize();

const mats={},mat=c=>mats[c]||(mats[c]=new THREE.MeshLambertMaterial({color:new THREE.Color(c).convertSRGBToLinear()}));
const unit=new THREE.BoxGeometry(1,1,1);
function box(w,h,d,c,x,y,z,parent=scene){const m=new THREE.Mesh(unit,typeof c==="object"?c:mat(c));m.scale.set(w,h,d);m.position.set(x,y,z);m.castShadow=h>.3;m.receiveShadow=true;parent.add(m);return m}
function mesh(geo,c,x,y,z,parent=scene){const m=new THREE.Mesh(geo,typeof c==="object"?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m}
const canvasTex=(w,h,draw,rx=1,ry=1)=>{const k=document.createElement("canvas");k.width=w;k.height=h;draw(k.getContext("2d"));const t=new THREE.CanvasTexture(k);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t};
const surface=(base,speck,n,rx,ry,extra)=>new THREE.MeshLambertMaterial({map:canvasTex(256,256,g=>{g.fillStyle=base;g.fillRect(0,0,256,256);for(let i=0;i<n;i++){g.fillStyle=speck[i%speck.length];g.fillRect(rnd(0,256),rnd(0,256),rnd(1,3),rnd(1,3))}extra&&extra(g)},rx,ry)});
function textTex(lines,bg,fg,w=512,h=128){const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d");g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign="center";g.textBaseline="middle";
 lines.forEach((t,i)=>{let s=h/lines.length*.7;do{g.font=`900 ${s}px system-ui,sans-serif`;s-=2}while(g.measureText(t).width>w*.92);g.fillText(t,w/2,h/lines.length*(i+.5))});
 const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return new THREE.MeshBasicMaterial({map:t})}
const plane=(w,h,m,x,y,z,ry,parent=scene)=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);p.position.set(x,y,z);p.rotation.y=ry;parent.add(p);return p};

// ---- street: road along z, pavements each side ----
function redEarth(g){for(let i=0;i<14;i++){const x=rnd(30,226),y=rnd(30,226),r=rnd(14,34),p=g.createRadialGradient(x,y,0,x,y,r);p.addColorStop(0,"#a5572fdd");p.addColorStop(1,"#a5572f00");g.fillStyle=p;g.fillRect(x-r,y-r,2*r,2*r)}}
const LEN=60;
box(120,1,170,surface("#6f8f48",["#5d7c3a","#88a35a","#8a7350"],2600,14,20,redEarth),0,-.56,0);
box(12,.1,150,surface("#45474b",["#35373a","#5a5d62","#6b6b68"],3000,2,24),13,0,0);
const paving=(rx,ry)=>surface("#b9ab97",["#a2937d","#cbbfac","#8f8270"],1800,rx,ry,g=>{g.strokeStyle="#8d806e";g.lineWidth=3;for(let i=0;i<=256;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,256);g.moveTo(0,i);g.lineTo(256,i);g.stroke()}});
box(11,.2,150,paving(3,40),1.5,0,0);box(6,.2,150,paving(2,40),22,0,0);
for(let z=-72;z<72;z+=8)box(.25,.02,3.5,0xf5f1d0,13,.07,z);
for(let z=-70;z<70;z+=5){box(.4,.25,2.5,0xf2c230,7.1,.1,z);box(.4,.25,2.5,0xf2c230,18.9,.1,z)}

// windows texture
// One storey of a real Freetown building: weathered painted concrete, a window with iron burglar bars, a sill, drip stains and mildew.
// The tile repeats once per floor and per bay, so tall buildings get more floors instead of stretched windows.
const _tiles={};
function facadeTile(c,v){const key=c+v;return _tiles[key]||(_tiles[key]=canvasTex(256,256,g=>{
 g.fillStyle=c;g.fillRect(0,0,256,256);
 for(let i=0;i<2600;i++){g.fillStyle=i%2?"#0000000e":"#ffffff14";g.fillRect(rnd(0,256),rnd(0,256),rnd(1,4),rnd(1,4))}
 // peeling paint and damp patches
 for(let i=0;i<7;i++){g.fillStyle="#6b5a4a"+pick(["18","22","2c"]);g.beginPath();g.ellipse(rnd(0,256),rnd(0,256),rnd(8,30),rnd(6,20),rnd(0,3),0,7);g.fill()}
 // floor slab at the bottom of the tile
 g.fillStyle="#cfc7b6";g.fillRect(0,236,256,20);g.fillStyle="#00000038";g.fillRect(0,252,256,4);
 const wx=v===2?40:62,ww=v===2?176:132,wy=44,wh=118;
 if(v===0||v===2){ // window, one or two panes
  g.fillStyle="#d8d0bf";g.fillRect(wx-8,wy-8,ww+16,wh+16);
  const gl=g.createLinearGradient(wx,wy,wx+ww,wy+wh);gl.addColorStop(0,"#8fb3c9");gl.addColorStop(.5,"#34495c");gl.addColorStop(1,"#17232f");g.fillStyle=gl;g.fillRect(wx,wy,ww,wh);
  g.fillStyle="#e9e4d6";g.fillRect(wx+ww/2-2,wy,4,wh);g.fillRect(wx,wy+wh*.5,ww,3);
  g.strokeStyle="#2a2a2a";g.lineWidth=3; // iron burglar bars
  for(let x=wx+10;x<wx+ww;x+=20){g.beginPath();g.moveTo(x,wy);g.lineTo(x,wy+wh);g.stroke()}
  g.beginPath();g.moveTo(wx,wy+wh*.33);g.lineTo(wx+ww,wy+wh*.33);g.moveTo(wx,wy+wh*.66);g.lineTo(wx+ww,wy+wh*.66);g.stroke();
  g.fillStyle="#bfb7a5";g.fillRect(wx-14,wy+wh+8,ww+28,10); // concrete sill
  g.fillStyle="#3a2a1c40";g.fillRect(wx-6,wy+wh+18,ww+12,34); // rain stain below the sill
 }else if(v===1){ // balcony with railing and a louvred door
  g.fillStyle="#4a3a2c";g.fillRect(84,40,88,150);
  for(let y=48;y<186;y+=9){g.fillStyle="#5a4936";g.fillRect(88,y,80,5)}
  g.fillStyle="#d8d0bf";g.fillRect(8,186,240,16);
  g.strokeStyle="#222";g.lineWidth=3;g.beginPath();g.moveTo(8,150);g.lineTo(248,150);g.stroke();
  for(let x=14;x<248;x+=14){g.beginPath();g.moveTo(x,150);g.lineTo(x,186);g.stroke()}
  g.fillStyle="#5d9b47";g.fillRect(30,128,34,24); // pot plant
  g.fillStyle="#eee";g.fillRect(196,120,22,30); // washing on the line
 }
 // rust streaks running down from the slab above
 for(let i=0;i<5;i++){const x=rnd(0,256),gr=g.createLinearGradient(0,0,0,120);gr.addColorStop(0,"#7a3d1e66");gr.addColorStop(1,"#7a3d1e00");g.fillStyle=gr;g.fillRect(x,0,rnd(3,9),120)}
 // grime at the bottom
 const st=g.createLinearGradient(0,150,0,256);st.addColorStop(0,"#0000");st.addColorStop(1,"#3a2a1c40");g.fillStyle=st;g.fillRect(0,150,256,106);
 },1,1))}
const _fm={};
function facade(c,w=8,h=8,d=8){const v=[0,0,0,1,2][(w*7+h*13+d*3|0)%5],rx=Math.max(1,Math.round(Math.max(w,d)/4.4)),ry=Math.max(1,Math.round(h/3.4)),key=c+v+rx+"_"+ry;
 if(_fm[key])return _fm[key];const t=facadeTile(c,v).clone();t.needsUpdate=true;t.repeat.set(rx,ry);return _fm[key]=new THREE.MeshLambertMaterial({map:t})}
const zinc=()=>new THREE.MeshLambertMaterial({map:canvasTex(256,256,g=>{for(let x=0;x<256;x+=16){g.fillStyle=pick(["#8f4a30","#9c5636","#7d8389","#a3603c"]);g.fillRect(x,0,16,256);g.fillStyle="#0004";g.fillRect(x,0,4,256);g.fillStyle="#fff3";g.fillRect(x+7,0,3,256)}for(let i=0;i<60;i++){g.fillStyle="#5c2a1455";g.fillRect(rnd(0,256),rnd(0,256),rnd(4,18),rnd(4,30))}},2,2)});
const roofGeo=new THREE.ConeGeometry(Math.SQRT1_2,1,4,1,true).rotateY(Math.PI/4).toNonIndexed();roofGeo.computeVertexNormals();
function roof(x,z,w,h,d,m){const rh=1+Math.min(w,d)*.14,r=mesh(roofGeo,m,x,h+.3+rh/2,z);r.scale.set(w+.9,rh,d+.9)}
function building(x,z,w,h,d,color){const m=zinc();box(w,h,d,facade(color,w,h,d),x,h/2,z);box(w+.8,.3,d+.8,0x5d4a37,x,h+.15,z);roof(x,z,w,h,d,m);NATURE.ledges(x,z,w,h,d);box(w+.1,.6,d+.1,0x6e6258,x,.3,z)}
const PLACES=[
 {id:"bank",name:"Salone Bank",z:-30,c:"#dfe6ee",sign:"#0d3b7a"},
 {id:"market",name:"Big Market",z:-10,c:"#f2c46d",sign:"#b3261e"},
 {id:"shop",name:"Mama Sia Cook Shop",z:10,c:"#e8927c",sign:"#136f3a"},
 {id:"home",name:"Peace Guest House",z:30,c:"#9fc9c0",sign:"#5b2a86"},
 {id:"party",name:"Lumley Beach Spot",z:50,c:"#c9b4e4",sign:"#c2185b"}];
for(const p of PLACES){const h=p.id==="bank"?11:rnd(6,8);building(-9,p.z,8,h,13,p.c,1);
 plane(11,2,textTex([p.name],p.sign,"#fff"),-4.9,4,p.z,Math.PI/2);
 box(2.6,.06,4,0xffd54a,-3.4,.13,p.z);const aw=box(1.6,.1,6,pick([0xc62828,0x1565c0,0x2e7d32]),-4.3,3.05,p.z);aw.rotation.z=-.22;box(.2,2.8,2.4,0x3b2a20,-4.95,1.4,p.z);p.x=-3.4}
for(let z=-56;z<=60;z+=20)building(-9,z+1,7,rnd(5,9),5,pick(["#e7e1d3","#b8d4ea","#f1d6a8"]));
const names=["Phone Credit","Barber Shop","Provisions","Tailor","Bakery","Pharmacy","Photo Studio"];
for(let z=-60,i=0;z<=62;z+=13,i++){const h=rnd(5,10);building(29,z,8,h,11,pick(["#f4e3b2","#cfe3f7","#f7c9b6","#d6efc7","#eee"]));plane(8,1.5,textTex([names[i%names.length]],pick(["#0d3b7a","#b3261e","#136f3a","#111"]),"#fff"),24.9,3,z,-Math.PI/2)}
// hills with houses and a mast
for(const [x,z,r,h] of [[-165,-115,45,30],[165,-105,35,22],[-165,-200,40,24],[170,-300,45,26]]){const m=new THREE.Mesh(NATURE.hill(r,h),NATURE.hillMat);m.position.set(x,h/2-2,z);scene.add(m);
 for(let i=0;i<22;i++){const a=rnd(-1.4,1.4),t=rnd(.15,.7),R=r*(1-t),px=x+Math.sin(a)*R,pz=z+Math.cos(a)*R,py=h*t-1;box(2.4,1.8,2,pick([0xffffff,0xf4e3b2,0xf7c9b6]),px,py,pz);box(2.8,.5,2.4,0xb5472f,px,py+1.1,pz)}}
box(.4,14,.4,0xd23b2f,-75,34,-115);
const leafMat=NATURE.frondMat;
const frond=new THREE.PlaneGeometry(1.9,4,1,8);{const a=frond.attributes.position;for(let i=0;i<a.count;i++){const t=(a.getY(i)+2)/4;a.setXYZ(i,a.getX(i),.9*Math.sin(t*2.4)-t*t*1.1,t*3.8)}frond.computeVertexNormals()}
function palm(x,z){const h=rnd(5,7);mesh(new THREE.CylinderGeometry(.16,.3,h,9),0x8a6f4d,x,h/2,z);for(let i=1;i<9;i++)mesh(new THREE.TorusGeometry(.29-i*.014,.03,5,10),0x6e5538,x,h*i/9,z).rotation.x=Math.PI/2;
 for(let i=0;i<12;i++){const l=mesh(frond,leafMat,x,h-(i%3)*.12,z);l.rotation.y=i*.524+rnd(-.2,.2);l.rotation.x=(i%3)*.22-.18;l.receiveShadow=false}for(let i=0;i<4;i++)mesh(new THREE.SphereGeometry(.17,8,6),0x6b7a2a,x+Math.cos(i*1.6)*.22,h-.28,z+Math.sin(i*1.6)*.22)}
for(let z=-55;z<60;z+=17){palm(6,z+4);palm(24,z)}
function umbrella(x,z){box(.1,2.2,.1,0x555555,x,1.1,z);const m=new THREE.Mesh(new THREE.ConeGeometry(1.5,.6,8),mat(pick([0xe53935,0xfdd835,0x1e88e5,0x43a047])));m.position.set(x,2.4,z);scene.add(m);box(1.8,.8,1,0x8a5a33,x,.5,z);
 for(let i=0;i<8;i++)box(.2,.2,.2,pick([0xe53935,0xfdd835,0x43a047,0xff7043]),x+rnd(-.7,.7),1,z+rnd(-.35,.35))}
for(const z of [-40,-20,0,20,40])umbrella(-2.8+(z%40?0:.3),z+5);
for(const z of [-20,20,-94,-176,-232,-342])for(let x=7.9;x<18.6;x+=1.3)box(.65,.02,3,0xe8e4d8,x,.075,z);
// road sign
box(.25,5.5,.25,0x888888,6.8,2.7,16);plane(3.6,2.6,textTex(["Cotton Tree ↑","Lumley Beach ↑","Aberdeen ↑","Hastings ↑"],"#116b3a","#fff",384,288),6.8,5.4,16.2,0);

// ---- people ----
const capsule=(r,len)=>new THREE.CapsuleGeometry(r,len,4,10);
const lathe=(pts,n=14,a,b)=>new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),n,a,b);
const limb=(top,bottom,len)=>lathe([[0,-len/2-bottom*.7],[bottom*.75,-len/2-bottom*.4],[bottom,-len/2],[(top+bottom)/2*1.04,0],[top,len/2],[top*.7,len/2+top*.55],[0,len/2+top*.75]],12);
const {thigh,shin,upper,lower,chest,headGeo}=HUMAN;
const ball=new THREE.SphereGeometry(1,16,12);
const blob=(sx,sy,sz,c,x,y,z,g)=>{const m=mesh(ball,c,x,y,z,g);m.scale.set(sx,sy,sz);return m};
function person(shirt,trousers,skin,number){const g=new THREE.Group(),leg=[],knee=[],arm=[],elbow=[],shoe=number?0x1c1a19:pick([0x222222,0x5d4037,0x222222,0xd8d4cc]);
 const joint=(x,y,parent)=>{const p=new THREE.Group();p.position.set(x,y,0);parent.add(p);return p};
 for(const x of [-.12,.12]){const hip=joint(x,.98,g);mesh(thigh,trousers,0,-.23,0,hip);const k=joint(0,-.46,hip);mesh(shin,trousers,0,-.22,0,k);mesh(HUMAN.shoe,shoe,0,-.455,.01,k);leg.push(hip);knee.push(k)}
 mesh(chest,shirt,0,1.34,0,g).scale.set(1.08,1,.66);mesh(HUMAN.hips,trousers,0,1.0,0,g);
 [-.258,.258].forEach((x,i)=>{const sh=joint(x,1.57,g);sh.rotation.z=x*.3;blob(.062,.052,.064,shirt,-x*.04,-.012,0,sh);mesh(upper,shirt,0,-.17,0,sh);const e=joint(0,-.34,sh);mesh(lower,skin,0,-.17,0,e);mesh(HUMAN.hands[i?0:1],skin,0,-.34,0,e);arm.push(sh);elbow.push(e)});
 mesh(HUMAN.neck,skin,0,1.74,0,g);
 mesh(headGeo,HUMAN.headMat(skin),0,1.942,.008,g);
 mesh(HUMAN.hair[pick(["crop","low","low","crop","afro"])],HUMAN.hairMat,0,1.942,.008,g);
 if(number){const jersey=textTex([typeof number==="string"?number:"SALONE","10"],"#ffffff","#10331d",256,248);plane(.42,.42,jersey,0,1.38,-.2,Math.PI,g);blob(.222,.045,.14,0x1eb53a,0,1.1,0,g);blob(.228,.04,.145,0x0072c6,0,1.04,0,g)}
 g.userData={leg,knee,arm,elbow,t:rnd(0,9)};scene.add(g);return g}
function walk(g,dt,speed){const u=g.userData;u.t+=dt*speed*2.4;const k=speed?Math.min(1,.45+speed/9):0,a=Math.sin(u.t)*.7*k;
 u.leg[0].rotation.x=a;u.leg[1].rotation.x=-a;u.knee[0].rotation.x=Math.max(0,Math.cos(u.t))*1.1*k;u.knee[1].rotation.x=Math.max(0,-Math.cos(u.t))*1.1*k;
 u.arm[0].rotation.x=-a*.75;u.arm[1].rotation.x=a*.75;u.elbow[0].rotation.x=u.elbow[1].rotation.x=-.12-.5*k;g.position.y=.1+Math.abs(Math.cos(u.t))*.04*k}
// a woman: narrower shoulders, long hair and a wrapped lappa
function womanly(g){const u=g.userData,cloth=pick(["#8e24aa","#c62828","#00695c","#1565c0","#ef6c00"]);u.noBelt=true;
 const print=new THREE.MeshLambertMaterial({map:canvasTex(128,128,c=>{c.fillStyle=cloth;c.fillRect(0,0,128,128);for(let y=12;y<128;y+=26)for(let x=12;x<128;x+=26){c.fillStyle="#fdd835";c.beginPath();c.arc(x+(y%52?13:0),y,8,0,7);c.fill();c.fillStyle=cloth;c.beginPath();c.arc(x+(y%52?13:0),y,3.5,0,7);c.fill()}},3,2),side:THREE.DoubleSide});
 mesh(HUMAN.lappa,print,0,1.0,0,g);u.arm[0].position.x=-.235;u.arm[1].position.x=.235;
 const style=HUMAN.hair[pick(["bun","braids"])];for(const c of g.children)if(c.material===HUMAN.hairMat)c.geometry=style}
const hero=person(S.shirt,0x24385e,0x6b4330,S.name.toUpperCase().slice(0,10));hero.position.set(S.x,.1,S.z);
const NAMES=["Aminata","Mohamed","Fatmata","Ibrahim","Isata","Sorie","Mariama","Abdul","Hawa","Alusine","Kadiatu","Foday"];
const folk=NAMES.map((name,i)=>{const g=person(pick([0x222222,0xc62828,0x6a1b9a,0x00897b,0xef6c00,0x1565c0,0xfdd835]),pick([0x24385e,0x333333,0x5d4037]),pick([0x6b4330,0x7a4f37,0x55301f]));
 if(i%2===0)womanly(g);
 const x=i%4===3?rnd(20,24):rnd(-1,5);g.position.set(x,.1,rnd(-LEN,LEN));return {g,name,dir:Math.random()<.5?1:-1,v:rnd(.8,1.6),stop:0}});

// ---- traffic ----
const paint=c=>new THREE.MeshPhongMaterial({color:new THREE.Color(c).convertSRGBToLinear(),shininess:90,specular:0x666666});
const glass=new THREE.MeshPhongMaterial({color:0x0a1620,shininess:120,specular:0x99bbdd});
function side(pts,width,material,parent,arches,soft){const sh=CARS.shape(pts,arches,soft);
 const geo=new THREE.ExtrudeGeometry(sh,{depth:width-.24,bevelEnabled:true,bevelThickness:.12,bevelSize:.1,bevelSegments:4,curveSegments:8});geo.translate(0,0,-(width-.24)/2);geo.rotateY(-Math.PI/2);return mesh(geo,material,0,0,0,parent)}
const tyre=CARS.tyre(.42),hub=CARS.rim(.42);
function car(body,top,x,dir,bus){const g=new THREE.Group(),L=bus?5.6:4.3,l=L/2;
 if(bus){side([[-l,.5],[l,.5],[l,1.25],[l-.5,2.3],[-l,2.3]],2.05,paint(top),g);side([[-l-.02,.48],[l+.02,.48],[l+.02,1.15],[-l-.02,1.15]],2.12,paint(body),g);for(let i=0;i<5;i++)box(2.14,.55,.8,glass,0,1.68,-l+.65+i*.98,g)}
 else{side([[-l,.45],[l,.45],[l,.95],[l-1,1.08],[-l+.7,1.12],[-l,1]],1.9,paint(body),g,[[-l+.8,.52,.42],[l-.8,.52,.42]]);CARS.trim(g,{w:1.9,l,y:.82,m:[.95,1.12],seams:[-1.2,0,1],top:1.02});box(1.74,.56,.09,paint(top),0,1.4,-.2,g);side([[-1.35,1.08],[1.05,1.05],[.45,1.72],[-.85,1.74]],1.66,paint(top),g);side([[-1.18,1.16],[.82,1.13],[.4,1.6],[-.8,1.62]],1.72,glass,g);box(1.75,.5,.09,paint(top),0,1.38,-.2,g)}
 for(const sx of [-.9,.9])for(const sz of [-l+.8,l-.8]){mesh(tyre,0x141414,sx,.42,sz,g).rotation.z=Math.PI/2;mesh(hub,CARS.chrome,sx,.42,sz,g).rotation.z=Math.PI/2}
 for(const sx of [-.6,.6]){box(.35,.18,.08,0xfff6c4,sx,.82,l+.1,g);box(.35,.18,.08,0xc62828,sx,.82,-l-.1,g)}
 if(!bus){box(.75,.24,.3,0xfdd835,0,1.92,-.2,g);for(const [z,r] of [[-.04,0],[-.36,Math.PI]])plane(.7,.2,textTex(["TAXI"],"#fdd835","#111",128,40),0,1.92,z,r,g)}
 g.position.set(x,0,rnd(-370,60));g.rotation.y=dir>0?0:Math.PI;scene.add(g);return {g,dir,v:rnd(5,8)}}
const cars=[car(0x1e56c9,0xf5f5f5,10,1),car(0x1e56c9,0xf5f5f5,16,-1),car(0x1b8f4d,0xf5f5f5,10,1,true),car(0x1e56c9,0xf5f5f5,16,-1),...[10,16,10,16,10,16].map((x,i)=>car(pick([0x1e56c9,0xc62828,0x1b8f4d,0x555a60]),0xf5f5f5,x,i%2?-1:1,i%3===0))];

// ---- sky ----
const skyMat=new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,depthWrite:false,map:canvasTex(1024,512,g=>{const l=g.createLinearGradient(0,0,0,300);l.addColorStop(0,"#2f79c8");l.addColorStop(.7,"#8cc4ee");l.addColorStop(1,"#d8ecf6");g.fillStyle=l;g.fillRect(0,0,1024,512);
 for(let c=0;c<26;c++){const x=rnd(0,1024),y=rnd(120,250);for(let i=0;i<22;i++){const r=rnd(8,26),cx=x+rnd(-50,50),cy=y+rnd(-9,9),p=g.createRadialGradient(cx,cy,0,cx,cy,r);p.addColorStop(0,"#ffffffb0");p.addColorStop(1,"#ffffff00");g.fillStyle=p;g.fillRect(cx-r,cy-r,2*r,2*r)}}})});
const dome=new THREE.Mesh(new THREE.SphereGeometry(300,32,16),skyMat);scene.add(dome);

// ---- Lumley beach, football and the okada ----
const MAXZ=98,OUTDOORS={x0:-3.9,x1:24.5,z0:-1585,z1:98},BOUNDS={...OUTDOORS};
box(60,.24,30,surface("#e8cf9a",["#d9bb80","#f4e0b4","#c9ab74"],2500,10,5),8,0,87);
const sea=box(220,.2,80,new THREE.MeshPhongMaterial({color:new THREE.Color("#1d7fb0").convertSRGBToLinear(),shininess:120,specular:0x88bbcc}),0,-.02,142);
box(60,.26,1.2,0xf2fbff,8,0,101.6);
plane(9,1.6,textTex(["LUMLEY BEACH"],"#0d6b8a","#fff"),18,3.4,74,Math.PI);box(.2,3,.2,0x8a6a45,14,1.5,74.1);box(.2,3,.2,0x8a6a45,22,1.5,74.1);
for(const [x,z] of [[-6,76],[-8,90],[20,82],[24,94],[-2,97]])palm(x,z);
for(const [x,z] of [[-3,82],[19,90],[22,77]])umbrella(x,z);
for(const x of [4.4,11.6])box(.18,2.4,.18,0xffffff,x,1.2,96);box(7.4,.18,.18,0xffffff,8,2.4,96);
for(let x=4.4;x<=11.6;x+=.6)box(.03,2.3,.03,0xdddddd,x,1.2,96.9);
const fball=mesh(new THREE.SphereGeometry(.32,16,12),0xffffff,8,.44,86),ballV={x:0,z:0};
const resetBall=()=>{fball.position.set(8,.44,86);ballV.x=ballV.z=0};
function football(dt,p,fast){const b=fball.position,dx=b.x-p.x,dz=b.z-p.z,d=Math.hypot(dx,dz);
 if(d<.8&&d>.01){const k=fast?15:9;ballV.x=dx/d*k;ballV.z=dz/d*k}
 const oz=b.z;b.x+=ballV.x*dt;b.z+=ballV.z*dt;const f=Math.pow(.3,dt);ballV.x*=f;ballV.z*=f;fball.rotation.x+=ballV.z*dt*3;fball.rotation.z-=ballV.x*dt*3;
 if(oz<96&&b.z>=96&&Math.abs(b.x-8)<3.5){S.goals++;S.money+=20;S.xp+=10;S.en=Math.max(0,S.en-3);toast("GOAL! +Le 20");SFX.goal();advance(9);resetBall()}
 else if(b.z>100||b.z<73||b.x<-10||b.x>28)resetBall()}

const bike=new THREE.Group();
for(const z of [-.75,.75])mesh(new THREE.TorusGeometry(.36,.1,10,20),0x141414,0,.45,z,bike).rotation.y=Math.PI/2;
box(.32,.34,1.3,0xc62828,0,.78,0,bike);box(.34,.12,.8,0x151515,0,1,-.25,bike);box(.12,.7,.12,0xb8bcc2,0,.85,.7,bike);box(.8,.08,.08,0x222222,0,1.2,.66,bike);box(.2,.18,.12,0xfff6c4,0,1.02,.84,bike);
bike.visible=false;scene.add(bike);
const rider=person(0xef6c00,0x333333,0x55301f);rider.visible=false;
const riding=()=>S.bike===S.day;
const stopAt=id=>{const q=PLACES.find(q=>q.id===id);return {x:q.x+1.4,z:q.z+2.6,name:q.name}};
function newRide(){const from=pick(PLACES).id;let to;do to=pick(PLACES).id;while(to===from);S.ride={from,to,on:false}}
function rentBike(){if(S.money<100)return toast("You need Le 100.");S.money-=100;S.bike=S.day;newRide();toast("Okada rented. Follow the arrow to your passenger.")}
function okada(p){
 bike.visible=riding();if(!riding()){rider.visible=false;return null}
 if(!S.ride)newRide();
 bike.position.set(p.x,p.y,p.z);bike.rotation.y=hero.rotation.y;
 const u=hero.userData;u.leg[0].rotation.x=u.leg[1].rotation.x=-1.25;u.knee[0].rotation.x=u.knee[1].rotation.x=1.3;u.arm[0].rotation.x=u.arm[1].rotation.x=-.9;u.elbow[0].rotation.x=u.elbow[1].rotation.x=-.3;hero.position.y=.22;
 const a=stopAt(S.ride.from),b=stopAt(S.ride.to);rider.visible=true;
 if(!S.ride.on){rider.position.set(a.x,.1,a.z);return a}
 const h=hero.rotation.y;rider.position.set(p.x-Math.sin(h)*.55,.35,p.z-Math.cos(h)*.55);rider.rotation.y=h;
 const v=rider.userData;v.leg[0].rotation.x=v.leg[1].rotation.x=-1.25;v.knee[0].rotation.x=v.knee[1].rotation.x=1.3;
 if(Math.hypot(p.x-b.x,p.z-b.z)<3.5){const fare=30+Math.round(Math.abs(a.z-b.z));S.money+=fare;S.trips++;S.xp+=15;S.en=Math.max(0,S.en-4);toast("Passenger dropped. +Le "+fare);if(S.trips>=3)advance(8);newRide()}
 return b}

// ---- panels and messages ----
let paused=false,toastT;
function toast(m){$("#toast").textContent=m;clearTimeout(toastT);toastT=setTimeout(()=>$("#toast").textContent="",2600)}
function panel(title,text,choices){paused=true;const p=$("#panel");p.classList.remove("phone");p.innerHTML="";const h=document.createElement("h2");h.textContent=title;p.append(h);
 for(const line of [].concat(text)){const e=document.createElement("p");e.textContent=line;p.append(e)}
 for(const [label,fn] of [...choices,["Close",null]]){const b=document.createElement("button");b.type="button";b.textContent=label;if(!fn)b.className="alt";b.onclick=()=>{$("#sheet").hidden=true;paused=false;if(fn)fn();save();hud()};p.append(b)}
 $("#sheet").hidden=false}
const STEPS=[
 ["Get a job at the bank","Walk to Salone Bank and talk to the manager.","bank"],
 ["Do your first shift","Work at Salone Bank to earn your first pay.","bank"],
 ["Eat something","Buy food at Mama Sia Cook Shop.","shop"],
 ["Get a room","Rent a room at Peace Guest House (Le 600).","home"],
 ["Sleep","Sleep in your room to get your energy back.","home"],
 ["Start a hustle","Buy goods at Big Market, then sell them to people.","market"],
 ["Make 3 friends","Greet people on the street.",null],
 ["Throw a party","Go to Lumley Beach Spot with Le 1,000.","party"],
 ["Be an okada rider","Rent an okada at Big Market and finish 3 trips.","market"],
 ["Score a goal","Kick the ball into the net at Lumley Beach.",null],
 ["You made it in Salone","Keep working, riding, selling and playing.",null]];
function advance(n){if(S.step!==n)return;S.step++;S.xp+=50;SFX.mission();toast("Mission done! "+STEPS[S.step][0]+" next.")}
const pass=h=>{S.hour+=h;while(S.hour>=24){S.hour-=24;S.day++}};
const tired=need=>S.en<need&&(toast("You are too tired. Eat or sleep first."),true);
const ACTIONS={
 bank:()=>S.job?panel("Salone Bank",["A shift takes 4 hours and uses 30 energy.",jobLine()],[["Work a shift",()=>workShift()]])
  :panel("Bank manager","“Good morning. We need a hard worker at the front desk. Can you start today?”",[["Yes, I want the job",()=>{S.job=true;toast("You got the job!");advance(0)}]]),
 shop:()=>panel("Mama Sia Cook Shop","“Come eat, my pikin!”",[["Rice and cassava leaf, Le 100",()=>buy(100,45,15)],["Ginger drink, Le 30",()=>buy(30,15,0)]]),
 home:()=>S.room?panel("Your room","Sleeping takes you to the next morning.",[["Sleep",()=>{S.en=100;S.hp=100;S.day++;S.hour=7;toast("Good morning! Day "+S.day);advance(4)}]])
  :panel("Peace Guest House","A room of your own costs Le 600.",[["Rent the room, Le 600",()=>{if(S.money<600)return toast("You need Le 600.");S.money-=600;S.room=true;toast("The room is yours.");advance(3)}]]),
 market:()=>panel("Big Market",["Buy goods to sell to people on the street.","You have "+S.goods+" item(s)."],[["Rent an okada for today, Le 100",()=>riding()?toast("You already have an okada today."):rentBike()],["Buy 5 items, Le 200",()=>{if(S.money<200)return toast("You need Le 200.");S.money-=200;S.goods+=5;toast("Now greet people and sell.")}]]),
 party:()=>panel("Lumley Beach Spot","A party costs Le 1,000. Friends make it lively.",[["Throw a party, Le 1,000",()=>{if(S.money<1000)return toast("You need Le 1,000.");if(S.friends.length<3)return toast("Make 3 friends first.");S.money-=1000;S.en=Math.max(0,S.en-20);S.xp+=100;pass(5);toast("What a party! "+S.friends.length+" friends came.");advance(7)}]])};
function buy(cost,energy,health){if(S.money<cost)return toast("You do not have enough money.");S.money-=cost;S.en=Math.min(100,S.en+energy);S.hp=Math.min(100,S.hp+health);toast("Sweet! +"+energy+" energy.");advance(2)}
function meet(f){f.stop=6;const friend=S.friends.includes(f.name);
 const choices=[[friend?"Chat":"Greet and make friends",()=>{if(!friend){S.friends.push(f.name);S.xp+=10;toast(f.name+" is now your friend.");if(S.friends.length>=3)advance(6)}else toast(f.name+": “How di body?”")}]];
 if(S.goods>0)choices.push(["Sell an item for Le 80",()=>{if(Math.random()<.7){S.goods--;S.money+=80;S.xp+=5;toast(f.name+" bought one. +Le 80");advance(5)}else toast(f.name+": “Not today.”")}]);
 panel(f.name,pick(["“Kushe! Aw di go?”","“How di body?”","“The sun hot today oh!”","“You see the football yesterday?”"]),choices)}
function taxi(){panel("Take a taxi","The fare is Le 20, plus Le 10 if you pass the toll gate.",PLACES.map(p=>[p.name,()=>{const fare=20+(typeof TOLL==="number"&&(hero.position.z-TOLL)*(p.z-TOLL)<0?10:0);if(S.money<fare)return toast("You need Le "+fare+" for the fare.");S.money-=fare;hero.position.set(p.x+2,.1,p.z);pass(1);toast("You reached "+p.name+".")}]))}
function phone(){panel("My phone",["Day "+S.day+" · Level "+level(),"Money: Le "+S.money.toLocaleString("en-US"),"Job: "+(S.job?"Salone Bank":"none")+" · Home: "+(S.room?"Peace Guest House":"none"),"Goods to sell: "+S.goods,"Friends: "+(S.friends.join(", ")||"none yet"),"Okada trips: "+S.trips+" · Goals: "+S.goals],
 [...(riding()?[["Return the okada",()=>{S.bike=0;S.ride=null}]]:[]),["Start a new life",()=>panel("Start again?","This deletes your saved game.",[["Yes, start again",()=>{try{localStorage.removeItem(KEY)}catch(e){}S.gone=true;location.reload()}]])]])}
const level=()=>1+(S.xp/150|0);

// ---- controls ----
const move={x:0,y:0},keys={};let running=false,near=null,yaw=0,drag=null,stickId=null;
const stick=$("#stick"),knob=$("#knob");
function stickAt(e){const r=stick.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/40,y=(e.clientY-r.top-r.height/2)/40;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}move.x=x;move.y=y;knob.style.transform=`translate(${x*38}px,${y*38}px)`}
stick.addEventListener("pointerdown",e=>{stickId=e.pointerId;stick.setPointerCapture(stickId);stickAt(e)});
stick.addEventListener("pointermove",e=>e.pointerId===stickId&&stickAt(e));
for(const n of ["pointerup","pointercancel"])stick.addEventListener(n,()=>{stickId=null;move.x=move.y=0;knob.style.transform=""});
const cv=$("#c");cv.addEventListener("pointerdown",e=>{drag={id:e.pointerId,x:e.clientX};cv.setPointerCapture(e.pointerId)});
cv.addEventListener("pointermove",e=>{if(drag&&e.pointerId===drag.id){yaw-=(e.clientX-drag.x)*.007;drag.x=e.clientX}});
for(const n of ["pointerup","pointercancel"])cv.addEventListener(n,()=>drag=null);
$("#run").onclick=()=>{running=!running;$("#run").classList.toggle("on",running)};
$("#ride").onclick=taxi;$("#phone").onclick=phone;
$("#act").onclick=()=>{if(near)near.fn()};
addEventListener("keydown",e=>{keys[e.code]=true;if(e.code==="KeyE"&&near&&!paused)near.fn()});addEventListener("keyup",e=>keys[e.code]=false);
addEventListener("blur",()=>{for(const k in keys)keys[k]=false});

// ---- loop ----
let stamina=100,last=performance.now(),hudT=0;
function hud(){$("#hp").style.setProperty("--v",S.hp+"%");$("#en").style.setProperty("--v",S.en+"%");$("#st").style.setProperty("--v",stamina+"%");
 $("#money").textContent="Le "+S.money.toLocaleString("en-US");$("#lv").textContent=S.name+" · Level "+level()+(S.sick?" · "+(S.sick==="malaria"?"Malaria":"Cold"):"");
 $("#clock").textContent=(typeof zoneName==="function"?zoneName():"Freetown")+" · Day "+S.day+" · "+String(S.hour|0).padStart(2,"0")+":00";
 $("#mission").innerHTML="<b>Current mission</b>"+STEPS[S.step][0]+"<br>"+STEPS[S.step][1]}
const map=$("#map").getContext("2d");
function drawMap(){const k=2.6,p=hero.position,ox=typeof zoneOx==="function"?zoneOx():0,X=x=>110+(x-p.x)*k,Y=z=>110+(z-p.z)*k;
 map.fillStyle="#31463a";map.fillRect(0,0,220,220);map.fillStyle="#666b73";map.fillRect(X(ox+7),0,12*k,220);map.fillStyle="#a99c8a";map.fillRect(X(ox-4),0,11*k,220);if(typeof drawStreets==="function"&&!ox)drawStreets(map,X,Y,k);
 const goal=STEPS[S.step][2];for(const q of (typeof zonePlaces==="function"?zonePlaces():PLACES)){if(q.id!==goal&&Math.abs(Y(q.z)-110)>104)continue;map.fillStyle=q.id===goal?"#ffd54a":"#fff";const x=Math.max(10,Math.min(210,X(q.x))),y=Math.max(14,Math.min(206,Y(q.z)));map.beginPath();map.arc(x,y,q.id===goal?11:7,0,7);map.fill();map.fillStyle="#111";map.font="bold 12px sans-serif";map.textAlign="center";map.fillText(q.name[0],x,y+4)}
 if(S.bike===S.day&&S.ride){const m=stopAt(S.ride.on?S.ride.to:S.ride.from);map.fillStyle="#ff5252";map.beginPath();map.arc(Math.max(10,Math.min(210,X(m.x))),Math.max(10,Math.min(210,Y(m.z))),9,0,7);map.fill()}
 map.fillStyle="#35d26a";map.beginPath();map.arc(110,110,8,0,7);map.fill();map.strokeStyle="#fff";map.lineWidth=3;map.stroke()}
// sound: footsteps, cash, traffic and beach ambience, horns, coughing when sick
let audPh=0,audMoney=S.money,audHorn=5,audCough=8;
function sfxTick(dt,p,moving,fast){
 if(S.money>audMoney)SFX.cash();else if(S.money<audMoney)SFX.spend();audMoney=S.money;
 const ph=Math.floor(hero.userData.t/Math.PI);if(moving&&!riding()&&ph!==audPh)SFX.step(fast,p.z>74);audPh=ph;
 let nearest=99;for(const c of cars){const d=Math.hypot(p.x-c.g.position.x,p.z-c.g.position.z);if(d<nearest)nearest=d}
 SFX.ambience(Math.max(0,1-nearest/45),Math.max(0,Math.min(1,(p.z-70)/15)));
 if(!paused){if((audHorn-=dt)<0&&nearest<7){SFX.horn();audHorn=rnd(6,12)}if(S.sick&&(audCough-=dt)<0){SFX.cough();audCough=rnd(10,20)}}}
// yellow arrow above the mission target
const arrow=new THREE.Mesh(new THREE.ConeGeometry(.7,1.4,4),new THREE.MeshBasicMaterial({color:0xffd54a}));arrow.rotation.x=Math.PI;scene.add(arrow);
// slower phones: drop shadows and sharpness so the game stays smooth
let slow=0,frames=0,light=false;
function frame(now){requestAnimationFrame(frame);const raw=(now-last)/1000,dt=Math.min(raw,.1);last=now;
 if(!light&&raw<1){slow+=raw;if(++frames===90){if(slow/frames>.04){light=true;sun.castShadow=false;renderer.setPixelRatio(1);resize()}slow=frames=0}}const p=hero.position;
 let moving=false,fastNow=false;
 if(!paused){
  let mx=move.x+(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0),my=move.y+(keys.KeyS||keys.ArrowDown?1:0)-(keys.KeyW||keys.ArrowUp?1:0);
  const mag=typeof trip==="object"&&trip?0:Math.min(1,Math.hypot(mx,my)),fast=(running||keys.ShiftLeft)&&stamina>1&&mag>.1;
  if(mag>.1){const a=Math.atan2(-mx,-my)+yaw,v=(window.CONVOY?(fast?32:24):riding()?(fast?15:10):(fast?8.5:4.2))*mag*(typeof wade==="number"?wade:1);p.x=Math.max(BOUNDS.x0,Math.min(BOUNDS.x1,p.x+Math.sin(a)*v*dt));p.z=Math.max(BOUNDS.z0,Math.min(BOUNDS.z1,p.z+Math.cos(a)*v*dt));hero.rotation.y=a;walk(hero,dt,v*.8);moving=true;fastNow=fast}else walk(hero,dt,0);
  stamina=Math.max(0,Math.min(100,stamina+(fast?-18:12)*dt));
  S.hour+=dt/20;if(S.hour>=24){S.hour-=24;S.day++}
  S.en=Math.max(0,S.en-dt*(S.sick?.3:.12));if(S.en<=0)S.hp=Math.max(20,S.hp-dt*.5);
  for(const f of folk){if(f.stop>0){f.stop-=dt;walk(f.g,dt,0);continue}f.g.position.z+=f.dir*f.v*dt;if(Math.abs(f.g.position.z)>LEN)f.dir=-Math.sign(f.g.position.z);f.g.rotation.y=f.dir>0?0:Math.PI;walk(f.g,dt,f.v*1.6)}
  for(const c of cars){const cz=c.g.position.z,ahead=(p.z-cz)*c.dir;const blocked=[p,...(typeof animals==="object"?animals.map(a=>a.g.position):[])].some(o=>{const q=(o.z-cz)*c.dir;return Math.abs(o.x-c.g.position.x)<1.8&&q>0&&q<6})||(typeof TOLL==="number"&&!gateOpen()&&(TOLL-cz)*c.dir>2&&(TOLL-cz)*c.dir<4&&(c.wait=(c.wait||0)+dt)<2);
   if(!blocked){c.g.position.z+=c.dir*c.v*dt}if(typeof TOLL==="number"&&Math.abs(TOLL-cz)>8)c.wait=0;if(c.g.position.z>70)c.g.position.z=-1585;else if(c.g.position.z<-1585)c.g.position.z=70}
 }
 if(!paused)football(dt,p,running);
 sfxTick(dt,p,moving,fastNow);
 const job=okada(p);
 near=null;let best=3;
 for(const q of PLACES){const d=Math.hypot(p.x-q.x,p.z-q.z);if(d<best){best=d;near={label:"Enter "+q.name,fn:ACTIONS[q.id]}}}
 for(const f of folk){const d=Math.hypot(p.x-f.g.position.x,p.z-f.g.position.z);if(d<Math.min(best,2)){best=d;near={label:(S.goods?"Talk or sell to ":"Greet ")+f.name,fn:()=>meet(f)}}}
 if(job&&S.ride&&!S.ride.on&&Math.hypot(p.x-job.x,p.z-job.z)<3)near={label:"Pick up passenger",fn:()=>{S.ride.on=true;toast("Take me to "+stopAt(S.ride.to).name+"!")}};
 // a mistake in one extra must not stop the picture from being drawn
 if(typeof extraNear==="function")try{near=extraNear(p)||near;extraFrame(dt,p)}catch(e){console.error(e)}
 if(typeof trip==="object"&&trip)near=null;
 $("#act").hidden=!near||paused;if(near&&$("#act").textContent!==near.label)$("#act").textContent=near.label;
 const goal=PLACES.find(q=>q.id===STEPS[S.step][2]);const mark=job||goal||(S.step===9?{x:8,z:92}:null);arrow.visible=!!mark;if(mark){arrow.position.set(mark.x,4+Math.sin(now/250)*.3,mark.z);arrow.rotation.y=now/500}
 if(!(typeof rideCam==="function"&&rideCam())){const dist=5.6;cam.position.set(p.x-Math.sin(yaw)*dist,3.5,p.z-Math.cos(yaw)*dist);cam.lookAt(p.x,1.55,p.z)}
 // evenings are darker
 const day=Math.max(.3,Math.min(1,Math.sin((S.hour-5)/15*Math.PI)*1.6));sun.intensity=1.15*day;sky.intensity=.22+.33*day;skyMat.color.setScalar(day);scene.fog.color.setRGB(.62*day,.76*day,.86*day+.02);dome.position.copy(p);sun.position.set(p.x+18,34,p.z+14);sun.target.position.copy(p);
 if((hudT+=dt)>.25){hudT=0;if(p.x<100){S.x=p.x;S.z=p.z}hud();drawMap();if(!S.gone)save()}
 if(typeof weatherLight==="function")weatherLight(dt);
 renderer.render(scene,cam)}
yaw=Math.PI;hero.rotation.y=Math.PI;hud();drawMap();
// start only after every script has loaded: some frames use things that later files define
addEventListener("DOMContentLoaded",()=>requestAnimationFrame(frame));
if(!S.job&&S.step===0)panel("Welcome, "+S.name+"!",["You have just arrived in Freetown with Le 500.","Move with the round stick. Drag the screen to look around. Follow the yellow arrow."],[]);
