// Street life: homeless men you can help, thieves who snatch money, and the President's Tesla motorcade.
(()=>{
const HOME=[["Pa Alie",-2.6,-30],["Sorie",23.4,-75],["Bubu",-2.7,-130],["Tamba",23.5,-170],["Santigie",-2.6,-215],["Pa Moses",23.4,-262],["Foday",-2.7,-305],["Alhaji Kamara",23.5,-345]];
const poor=[];
for(const [name,x,z] of HOME)at(z,()=>{
 const g=person(pick([0x6d6d6d,0x7b5e3b,0x4a4a4a]),0x3a3a3a,pick([0x6b4330,0x55301f,0x7a4f37]));g.position.set(x,.1,z);
 g.rotation.y=x<10?Math.PI/2:-Math.PI/2;sit(g);g.scale.setScalar(.92);scene.add(g);
 const mat=box(1.3,.08,.9,0xb08d57,x+(x<10?.9:-.9),.05,z+.2);mat.rotation.y=.2;box(.5,.04,.4,0x8d6e63,x+(x<10?-.6:.6),.04,z-.6);
 poor.push({g,name,x,z,helped:0,gone:false})});
// "Kush corner": an awareness scene. Nobody can buy or use drugs here. You help people recover and report the dealer.
const KUSH=[["Boy Mohamed",23.3,-246],["Idrissa",23.6,-250.5],["Lahai",22.9,-254]],dealer={g:null,x:23.8,z:-258,gone:false};
at(-250,()=>{
 box(2.4,1.3,.08,0x2b2b2b,23.8,1.5,-244);const t=plane(2.2,1.1,textTex(["KUSH CORNER","Danger. Help is free."],"#2b2b2b","#ffd54f",512,256),23.8,1.5,-243.94,0,scene);
 for(const [name,x,z] of KUSH){const g=person(0x555555,0x333333,pick([0x6b4330,0x55301f]));g.position.set(x,.1,z);g.rotation.y=-Math.PI/2;sit(g);g.scale.set(.9,.85,.9);g.rotation.z=.25;scene.add(g);
  poor.push({g,name,x,z,helped:0,gone:false,kush:true})}
 const d=person(0x1c1c1c,0x1c1c1c,0x55301f);box(.27,.1,.28,0x111111,0,2.11,0,d);d.position.set(dealer.x,.1,dealer.z);d.rotation.y=Math.PI;scene.add(d);dealer.g=d});
function reportDealer(){if(dealer.gone)return;dealer.gone=true;dealer.g.visible=false;S.money+=50;S.xp+=40;S.kindness+=2;SFX&&SFX.mission&&SFX.mission();
 toast("👮 You reported the dealer. Police took him away. Reward Le 50, +40 XP.")}
function rehab(q){if(S.money<100){toast("Rehab costs Le 100. Kush destroys young lives, so get help early.");return}
 S.money-=100;q.gone=true;q.g.visible=false;S.sheltered++;S.kindness+=5;S.xp+=60;SFX&&SFX.mission&&SFX.mission();
 toast("🏥 "+q.name+" went to rehab to recover. +60 XP. Say no to drugs!")}
S.kindness=S.kindness||0;S.sheltered=S.sheltered||0;
function helpPoor(q){
 if(q.helped===0){if(S.money<10){toast("You need Le 10 to help "+q.name+".");return}
  S.money-=10;q.helped=1;S.kindness++;S.xp+=5;SFX&&SFX.spend&&SFX.spend();toast(q.name+": \"God bless you, my pikin! Tenki!\"  (-Le 10)")}
 else{if(S.money<50){toast("A bed at the shelter costs Le 50.");return}
  S.money-=50;S.sheltered++;S.kindness+=3;S.xp+=30;q.gone=true;q.g.visible=false;SFX&&SFX.mission&&SFX.mission();
  toast("🏠 "+q.name+" now has a bed at the shelter. Salone needs people like you! +30 XP")}}

// thieves
const thieves=[];
const NT=3;
function spawnThief(t,fresh){
 const x=pick([-2,23]),z=Math.max(-370,Math.min(80,hero.position.z+(fresh?pick([-1,1])*rnd(40,90):rnd(-300,60))));
 t.g.position.set(x,.1,z);t.g.visible=true;t.mode="patrol";t.dir=pick([-1,1]);t.loot=0;t.t=0}
for(let i=0;i<NT;i++){const g=person(0x111111,0x1c1c1c,pick([0x6b4330,0x55301f]));box(.27,.1,.28,0x111111,0,2.11,0,g);scene.add(g);
 const t={g,mode:"patrol",dir:1,loot:0,t:0};thieves.push(t);spawnThief(t)}
let cool=40,warned=0;
function thiefFrame(dt,p){
 cool-=dt;warned-=dt;
 const busy=paused||inside||riding()||(typeof trip==="object"&&trip)||S.president;
 for(const t of thieves){const g=t.g,q=g.position;
  const d=Math.hypot(p.x-q.x,p.z-q.z);
  if(t.mode==="patrol"){
   if(!busy&&d<16&&S.money>=30&&cool<=0){t.mode="hunt";if(warned<=0){warned=20;toast("⚠️ A thief is watching you! Keep your money safe.")}}
   q.z+=t.dir*2*dt;if(q.z>85||q.z<-375)t.dir=-t.dir;g.rotation.y=t.dir>0?0:Math.PI;walk(g,dt,3)}
  else if(t.mode==="hunt"){
   if(busy||d>26){t.mode="patrol";continue}
   const a=Math.atan2(p.x-q.x,p.z-q.z);q.x+=Math.sin(a)*5.2*dt;q.z+=Math.cos(a)*5.2*dt;g.rotation.y=a;walk(g,dt,6);
   if(d<1.3){const loot=Math.min(S.money,Math.max(20,Math.round(S.money*.15)));S.money-=loot;t.loot=loot;t.mode="flee";t.t=14;cool=50;
    toast("🕵️ A thief snatched Le "+loot+"! Run after him and catch him!");SFX&&SFX.cough&&SFX.cough()}}
  else if(t.mode==="flee"){
   t.t-=dt;if(t.t<=0||busy){t.mode="gone";t.g.visible=false;t.t=70;toast("The thief got away with Le "+t.loot+".");continue}
   const a=Math.atan2(q.x-p.x,q.z-p.z);q.x=Math.max(-3,Math.min(24,q.x+Math.sin(a)*7*dt));q.z=Math.max(-380,Math.min(90,q.z+Math.cos(a)*7*dt));g.rotation.y=a;walk(g,dt,8)}
  else if(t.mode==="gone"){t.t-=dt;if(t.t<=0)spawnThief(t,true)}}}
function catchThief(t){S.money+=t.loot;S.xp+=25;S.kindness++;toast("👮 You caught the thief! Le "+t.loot+" back, and the police paid you Le 20.");S.money+=20;
 t.mode="gone";t.g.visible=false;t.t=90;SFX&&SFX.goal&&SFX.goal()}


// Military vehicles in the traffic: jeeps, canvas trucks and armoured carriers (original designs)
(()=>{const wheelG=new THREE.CylinderGeometry(.5,.5,.4,12),wm=new THREE.MeshLambertMaterial({color:0x1c1c1c}),olive=0x4b5320,dark=0x3a4219,tan=0x8a7f4a;
 const wheel=(g,x,z,r=1)=>{const w=new THREE.Mesh(wheelG,wm);w.rotation.z=Math.PI/2;w.scale.setScalar(r);w.position.set(x,.5*r,z);g.add(w)};
 const star=(g,x,y,z,ry)=>{const m=box(.5,.5,.04,0xf5f5f5,x,y,z,g);m.rotation.y=ry||0};
 const jeep=()=>{const g=buildCar("suv",olive,dark);box(.12,1.2,.12,0x222222,.8,2.3,-1.3,g);box(1.4,.04,.6,dark,0,1.95,.5,g);return g};
 const truck=()=>{const g=new THREE.Group();box(2.2,.35,7,dark,0,.8,0,g);box(2.1,1.4,1.8,olive,0,1.7,2.4,g);box(1.9,.55,.06,0x9fd0e0,0,2.1,3.32,g);
  box(2.2,1.9,4.2,tan,0,2.05,-1.2,g);box(2.0,1.6,4.0,0x6b6b3a,0,2.2,-1.2,g);for(const z of [2.6,.2,-2.2,-3.0])for(const x of [-1.1,1.1])wheel(g,x,z,1.1);
  box(1.8,.12,.5,0x222222,0,.55,3.6,g);star(g,1.12,1.6,2.4,Math.PI/2);star(g,-1.12,1.6,2.4,Math.PI/2);return g};
 const apc=()=>{const g=new THREE.Group();box(2.5,.9,5.6,olive,0,1.0,0,g);box(2.2,.7,3.0,dark,0,1.8,-.6,g);box(1.4,.5,1.4,olive,0,2.4,-.6,g);box(.14,.14,2.0,0x222222,0,2.45,.9,g);
  for(const z of [2,.7,-.7,-2])for(const x of [-1.3,1.3])wheel(g,x,z,.9);star(g,1.27,1.2,0,Math.PI/2);star(g,-1.27,1.2,0,Math.PI/2);return g};
 const B={jeep,truck,apc};
 const plan=[["jeep",11.9,1,10],["jeep",14.1,-1,10],["jeep",11.9,1,10],["jeep",14.1,-1,10],["jeep",11.9,1,10],["truck",10,1,6.5],["truck",16,-1,6.5],["truck",10,1,6.5],["truck",16,-1,6.5],["apc",14.1,-1,7],["apc",11.9,1,7],["apc",14.1,-1,7],["jeep",16,-1,9],["truck",10,1,6.5]];
 for(const [k,x,dir,v] of plan){const g=B[k]();g.position.set(x,0,rnd(-370,50));g.rotation.y=dir>0?0:Math.PI;scene.add(g);cars.push({g,dir,v,kind:"army"})}
 // a parked military post near the toll gate
 at(-236,()=>{for(const [k,x,z] of [["truck",-2.6,-228],["jeep",-2.6,-236],["apc",-2.6,-243]]){const g=B[k]();g.position.set(x,0,z);g.rotation.y=Math.PI/2*0+0;scene.add(g)}
  box(3,1.4,3,0x6b6b3a,-6,.7,-236);plane(2.6,.7,textTex(["ARMY POST","Republic of Sierra Leone"],"#4b5320","#fff",512,140),-4.45,1.4,-236,Math.PI/2*-1,scene)});
})();

// Cabinet: the President appoints ministers. Skilled, honest ministers help every day; dishonest ones can cause scandals.
(()=>{const MIN=[["fin","Finance","Collects tax: Le {n} a day"],["edu","Education","Raises approval with schools"],["health","Health","Raises approval with clinics"],["def","Defence","Keeps the country safe: fewer thieves"],["for","Foreign Affairs","Brings aid: Le {n} a day"],["info","Information","Spreads good news"],["works","Works and Transport","Better roads: raises approval"],["agri","Agriculture","Cheaper food: raises approval"]];
 const FIRST=["Dr. Aminata","Alhaji Sorie","Hon. Fatmata","Prof. Ibrahim","Mr. Foday","Mrs. Isata","Barr. Mohamed","Dr. Kadiatu","Eng. Alusine","Hon. Mariama","Mr. Abdul","Mrs. Hawa"],LAST=["Sesay","Kamara","Bangura","Conteh","Koroma","Turay","Jalloh","Mansaray","Sankoh","Bah","Kanu","Samura"];
 S.cabinet=S.cabinet||{};if(S.cabDay===undefined)S.cabDay=S.day;
 const stars=n=>"★".repeat(n)+"☆".repeat(3-n),cand=()=>({name:pick(FIRST)+" "+pick(LAST),skill:1+Math.floor(Math.random()*3),honest:Math.random()>.3});
 window.cabinetAppoint=()=>{const rows=MIN.map(([k,n,d])=>{const m=S.cabinet[k];return[n+": "+(m?m.name+" "+stars(m.skill)+(m.honest?"":" ⚠️"):"empty (tap to appoint)"),()=>pickFor(k)]});
  panel("Cabinet ministers",["Appoint a minister for each ministry. ⚠️ means a minister who may steal and cause a scandal."],rows)};
 function pickFor(k){const [,n,d]=MIN.find(m=>m[0]===k),cur=S.cabinet[k],list=[cand(),cand(),cand()];
  const rows=list.map(c=>[c.name+" "+stars(c.skill)+" · "+(c.honest?"honest":"rumoured corrupt"),()=>{S.cabinet[k]=c;S.xp+=15;S.approval=Math.min(92,S.approval+1);SFX&&SFX.mission&&SFX.mission();toast(c.name+" is now Minister of "+n+".");window.cabinetAppoint()}]);
  if(cur)rows.push(["Sack "+cur.name,()=>{delete S.cabinet[k];toast("You sacked "+cur.name+".");window.cabinetAppoint()}]);
  rows.push(["Back",()=>window.cabinetAppoint()]);
  panel("Minister of "+n,[d.replace("{n}","50-150"),"Choose one of three candidates."],rows)}
 function dayTick(){if(!S.president||S.day<=S.cabDay){if(!S.president)S.cabDay=S.day;return}
  const days=Math.min(5,S.day-S.cabDay);S.cabDay=S.day;let note=[];
  for(let i=0;i<days;i++)for(const [k,n] of MIN){const m=S.cabinet[k];if(!m)continue;
   if(k==="fin"){const g=m.skill*50;S.money+=g;note.push("tax Le "+g)}
   else if(k==="for"){const g=m.skill*50;S.money+=g;note.push("aid Le "+g)}
   else S.approval=Math.min(92,S.approval+m.skill*.7);
   if(!m.honest&&Math.random()<.15){S.approval=Math.max(10,S.approval-8);delete S.cabinet[k];toast("📰 Scandal! Minister "+m.name+" ("+n+") stole money. Approval falls. You must appoint a new one.")}}
  if(note.length&&!document.querySelector("#toast").textContent)toast("Ministers brought in: "+note.slice(0,2).join(", "))}
 const f1=extraFrame;extraFrame=(dt,p)=>{f1(dt,p);dayTick()};
})();

// The Cabinet room: a meeting room where you can see your ministers around the table
(()=>{const OX=4600,NAMES=[["fin","Finance"],["edu","Education"],["health","Health"],["def","Defence"],["for","Foreign Affairs"],["info","Information"],["works","Works"],["agri","Agriculture"]];
 const COL=[0x1565c0,0x6a1b9a,0x00897b,0x4b5320,0x37474f,0xef6c00,0x8d6e63,0x2e7d32];let G=null;
 function build(){if(G)scene.remove(G);G=new THREE.Group();scene.add(G);
  box(24,.2,28,0x6b3f26,OX,-.1,0,G);for(const [w,d,x,z] of [[24,.4,0,-14],[24,.4,0,14],[.4,28,-12,0],[.4,28,12,0]])box(w,3.6,d,0xf0e6d2,OX+x,1.8,z,G);
  box(3.2,.25,13,0x3e2723,OX,1,0,G);box(.3,1,.3,0x3e2723,OX,.5,-5,G);box(.3,1,.3,0x3e2723,OX,.5,5,G);
  plane(4,1.2,textTex(["CABINET ROOM","State House · Sierra Leone"],"#0b3d2e","#ffd54f",640,200),OX,2.6,-13.75,0,G);
  box(.9,.9,.06,0x1eb53a,OX-3,2.5,-13.7,G);box(.9,.3,.06,0xffffff,OX-3,2.5,-13.69,G);box(.9,.3,.06,0x0072c6,OX-3,2.2,-13.69,G);
  const pres=person(0x111111,0x111111,0x6b4330);pres.position.set(OX,.4,-9.4);pres.rotation.y=0;sit(pres);G.add(pres);box(1,.5,1,0x5d4037,OX,.25,-9.4,G);
  plane(2.6,.7,textTex(["PRESIDENT",(S.name||"You").toUpperCase()],"#1b5e20","#fff",512,140),OX,2.5,-9.4,0,G);
  NAMES.forEach(([k,n],i)=>{const side=i%2?1:-1,z=-4.5+Math.floor(i/2)*3,x=OX+side*2.5,m=S.cabinet&&S.cabinet[k],ry=side<0?Math.PI/2:-Math.PI/2;
   box(.9,.5,.9,0x5d4037,OX+side*2.9,.25,z,G);
   if(m){const q=person(COL[i],0x222222,pick([0x6b4330,0x55301f,0x7a4f37]));q.position.set(OX+side*2.9,.4,z);q.rotation.y=ry;sit(q);G.add(q)}
   plane(2.4,.9,textTex([n,m?m.name:"VACANT"],m?"#" + COL[i].toString(16).padStart(6,"0"):"#555","#fff",512,180),OX+side*2.9,2.5,z,ry,G)});
  box(2.4,3,.3,0x4e342e,OX,1.5,13.8,G);return G}
 const B={x0:OX-11,x1:OX+11,z0:-13.2,z1:13.2};
 window.cabinetRoom=()=>{if(M.on)return;build();if(!inside)back={x:hero.position.x,z:hero.position.z};inside="cabinet";Object.assign(BOUNDS,B);hero.position.set(OX,.1,5);hero.rotation.y=Math.PI;yaw=Math.PI;toast("Your cabinet. Appoint ministers from the President's office.")};
 const n2=extraNear;extraNear=p=>{if(inside==="cabinet"){const d=Math.hypot(p.x-OX,p.z-12.5);if(d<3)return{label:"Leave the cabinet room",fn:()=>{leaveRoom();hero.position.set(22.4,.1,-94)}};if(Math.hypot(p.x-OX,p.z+7)<5)return{label:"Appoint ministers",fn:()=>window.cabinetAppoint()};return null}return n2(p)};
})();
// the President's Tesla motorcade
const M={on:false,tesla:null,cars:[],bikes:[],army:[],trail:[],s:0,prevBike:null,horn:0,flash:0,lights:[],ready:false,frozen:0};
function lightbar(parent,x,y,z){const a=new THREE.Mesh(new THREE.BoxGeometry(.28,.1,.2),new THREE.MeshBasicMaterial({color:0xff2020})),b=new THREE.Mesh(new THREE.BoxGeometry(.28,.1,.2),new THREE.MeshBasicMaterial({color:0x2040ff}));
 a.position.set(x-.17,y,z);b.position.set(x+.17,y,z);parent.add(a,b);M.lights.push([a,b])}
function build(){if(M.ready)return;M.ready=true;
 M.tesla=buildCar("ev",0xf5f5f5,0x15181c);M.tesla.position.set(19.2,0,-98);scene.add(M.tesla);
 box(.9,.3,.05,0x12e6a0,0,1.0,-2.45,M.tesla);
 for(let i=0;i<3;i++){const b=okadaBike(0x1c3d7a);lightbar(b,0,1.25,0);b.visible=false;scene.add(b);M.bikes.push(b)}
 for(let i=0;i<10;i++){const police=i>=8,c=police?buildCar("suv",0x1c3d7a,0xf5f5f5):buildCar(i%2?"suv":"ev",0x101214);if(police)lightbar(c,0,1.95,.3);c.visible=false;scene.add(c);M.cars.push(c);if(window.crewCar)crewCar(c,police||i<2?"police":i%2?"army":"guard")}
 if(window.crewCar)crewCar(M.tesla,"pres");
 for(let i=0;i<3;i++){const c=ARMY.pickup();c.visible=false;scene.add(c);M.army.push(c)}}
function pointAt(s){const T=M.trail;let i=T.length-1;while(i>0&&T[i].s>s)i--;const a=T[i],b=T[Math.min(i+1,T.length-1)],k=b.s>a.s?(s-a.s)/(b.s-a.s):0;
 return{x:a.x+(b.x-a.x)*k,z:a.z+(b.z-a.z)*k,r:Math.atan2(b.x-a.x,b.z-a.z)}}
function start(){build();M.on=true;window.CONVOY=true;M.prevBike=S.bike;S.bike=S.day;const p=hero.position,sg=p.z>20?-1:1;
 M.trail=[];for(let j=70;j>=0;j--)M.trail.push({x:p.x,z:p.z+sg*j,s:70-j});M.s=70;
 M.tesla.visible=true;for(const v of [...M.bikes,...M.cars,...M.army])v.visible=true;M.fresh=true;M.dir=sg;
 toast("🚔 You drive your car. Police, soldiers and the convoy follow you.");SFX&&SFX.horn&&SFX.horn()}
function stop(){M.on=false;window.CONVOY=false;sirenOff();for(const c of cars)c.g.visible=true;for(const g of window.PARKED||[])g.visible=true;S.bike=M.prevBike===S.day?undefined:M.prevBike;if(S.bike===S.day)S.bike=undefined;
 for(const v of [...M.bikes,...M.cars,...M.army])v.visible=false;M.tesla.position.set(hero.position.x+(hero.position.x>12?-3:3),0,hero.position.z);hero.visible=true;
 toast("You got out of the Tesla. The motorcade stands by.")}
function motorFrame(dt,p){
 if(!S.president){if(M.ready&&!M.on)M.tesla.visible=false;return}
 build();if(!M.placed&&!inside&&!M.on){M.placed=true;M.tesla.position.set(p.x+(p.x>12?-3.5:3.5),0,p.z-2);M.tesla.rotation.y=0;setTimeout(()=>toast("🚔 Your presidential Tesla is parked next to you. Walk to it and tap Get in."),1500)}if(inside&&M.on)stop();
 if(!M.on){M.tesla.visible=!inside;return}
 hero.visible=false;if(typeof van!=="undefined")van.visible=false;if(typeof bike!=="undefined")bike.visible=false;if(typeof rider!=="undefined")rider.visible=false;
 const L=M.trail[M.trail.length-1],dd=Math.hypot(p.x-L.x,p.z-L.z);
 if(dd>.4){M.trail.push({x:p.x,z:p.z,s:L.s+dd});M.s=L.s+dd;if(M.trail.length>900)M.trail.splice(0,300)}
 M.tesla.position.set(p.x,0,p.z);M.tesla.rotation.y=hero.rotation.y;
 const h=hero.rotation.y,fz=Math.cos(h);
 // the escort in front stays on the road: turning your own car does not swing them around
 if(dd>.4&&Math.abs(fz)>.6)M.dir=Math.sign(fz);const way=M.dir||-1;
 const fr=(d,off)=>({x:13+off,z:p.z+way*d,r:way>0?0:Math.PI});
 const pl=[[M.bikes[0],fr(9,-1.1)],[M.bikes[1],fr(12,1.1)],[M.bikes[2],fr(15,-1.1)],[M.army[0],fr(22,0)],[M.cars[0],fr(29,0)],[M.cars[1],fr(36,0)],
  ...M.cars.slice(2).map((c,i)=>{const q=pointAt(Math.max(0,M.s-(7+i*6)));return[c,{x:q.x,z:q.z,r:q.r}]})];
 [55,62].forEach((d,i)=>{const q=pointAt(Math.max(0,M.s-d));pl.push([M.army[i+1],q])});
  const ease=M.fresh?1:Math.min(1,dt*12);M.fresh=false;
 // each driver steers itself smoothly towards its place in the convoy
 for(const [v,q] of pl){const tx=Math.max(-3,Math.min(24,q.x));v.position.x+=(tx-v.position.x)*ease;v.position.z+=(q.z-v.position.z)*ease;v.rotation.y+=Math.atan2(Math.sin(q.r-v.rotation.y),Math.cos(q.r-v.rotation.y))*ease}
 paidUntil=performance.now()+1500;M.flash+=dt;const f=Math.floor(M.flash*5)%2;for(const [a,b] of M.lights){a.material.color.setHex(f?0xff2020:0x300000);b.material.color.setHex(f?0x000030:0x2040ff)}
 M.horn-=dt;if(M.horn<=0&&Math.hypot(move.x,move.y)>.1){M.horn=3.2;SFX&&SFX.horn&&SFX.horn()}
 // the road is cleared: no other vehicle in front of the convoy, beside it or behind it
 for(const c of cars)c.g.visible=false;for(const g of window.PARKED||[])g.visible=false;
 siren3(S.sound&&!paused&&!document.hidden)}
// a police siren that wails up and down for as long as the convoy moves
let wail=null;
function siren3(on){if(!ac)return;if(!wail){if(!on)return;const out=ac.createGain(),o=ac.createOscillator(),o2=ac.createOscillator(),sweep=ac.createOscillator(),depth=ac.createGain();
  o.type="sawtooth";o2.type="square";o.frequency.value=850;o2.frequency.value=854;sweep.type="triangle";sweep.frequency.value=.55;depth.gain.value=330;
  sweep.connect(depth);depth.connect(o.frequency);depth.connect(o2.frequency);o.connect(out);o2.connect(out);out.connect(master);o.start();o2.start();sweep.start();wail={out,all:[o,o2,sweep]}}
 wail.out.gain.value=on?.07:0}
function sirenOff(){if(!wail)return;for(const o of wail.all)o.stop();wail.out.disconnect();wail=null}
window.TESLA={on:()=>M.on,call(){build();const p=hero.position;M.placed=true;M.tesla.position.set(p.x+(p.x>12?-3.5:3.5),0,p.z);M.tesla.visible=true;toast("🚔 Your Tesla is here. Tap Get in.")}};
const n0=extraNear;extraNear=p=>{
 const base=n0(p);
 if(!S.president||inside||paused||(typeof trip==="object"&&trip))return base;
 if(M.on)return{label:"Get out of the Tesla",fn:stop};
 if(M.ready&&Math.hypot(p.x-M.tesla.position.x,p.z-M.tesla.position.z)<5)return{label:"Get in your Tesla · motorcade",fn:start};
 return base};
const f0=extraFrame;extraFrame=(dt,p)=>{f0(dt,p);thiefFrame(dt,p);motorFrame(dt,p)};
// street people and thieves use the same "near" label
const n1=extraNear;extraNear=p=>{const base=n1(p);if(M.on||paused||inside)return base;
 for(const t of thieves)if(t.mode==="flee"&&Math.hypot(p.x-t.g.position.x,p.z-t.g.position.z)<2.2)return{label:"Catch the thief! Get Le "+t.loot+" back",fn:()=>catchThief(t)};
 if(base&&base.label.startsWith("Enter"))return base;
 if(!dealer.gone&&dealer.g&&Math.hypot(p.x-dealer.x,p.z-dealer.z)<2.6)return{label:"Report the dealer to police",fn:reportDealer};
 for(const q of poor)if(q.kush&&!q.gone&&Math.hypot(p.x-q.x,p.z-q.z)<2.4)return{label:"Take "+q.name+" to rehab · Le 100",fn:()=>rehab(q)};
 for(const q of poor)if(!q.gone&&Math.hypot(p.x-q.x,p.z-q.z)<2.4)return{label:q.helped?"Take "+q.name+" to the shelter · Le 50":"Give Le 10 to "+q.name+" (homeless)",fn:()=>helpPoor(q)};
 return base};
})();
