// Side streets: cross streets with corners, shops, offices, schools, banks, markets, stops, police, hawkers, traffic and an ambulance.
"use strict";
(()=>{
const WX0=-150,WX1=-4,EX0=25,EX1=160,W=9;
const base={x0:BOUNDS.x0,x1:BOUNDS.x1,z0:BOUNDS.z0,z1:BOUNDS.z1};
const band=(z,pad)=>STREETS.find(t=>Math.abs(z-t.z)<=pad);
// walk limits: the main road corridor, plus the street you are standing on
Object.defineProperty(BOUNDS,"x0",{get(){if(inside)return base.x0;const t=band(hero.position.z,4.4);return t&&t.s<0?WX0:base.x0},set(v){base.x0=v}});
Object.defineProperty(BOUNDS,"x1",{get(){if(inside)return base.x1;const t=band(hero.position.z,4.4);return t&&t.s>0?EX1:base.x1},set(v){base.x1=v}});
const onSide=x=>x<OUTDOORS.x0-.01||x>OUTDOORS.x1+.01;
Object.defineProperty(BOUNDS,"z0",{get(){if(inside||!onSide(hero.position.x))return base.z0;const t=band(hero.position.z,4.6);return t?t.z-4.4:base.z0},set(v){base.z0=v}});
Object.defineProperty(BOUNDS,"z1",{get(){if(inside||!onSide(hero.position.x))return base.z1;const t=band(hero.position.z,4.6);return t?t.z+4.4:base.z1},set(v){base.z1=v}});

// ---- ground beyond the old edge of the world ----
for(let z=80;z>-1620;z-=40)at(z,()=>{box(150,1,40,grass,132,-.57,z);box(150,1,40,grass,-132,-.57,z)});

// ---- named buildings on the streets: [street name, side of street (+1 or -1), distance from the main road, id, name, sign colour, wall colour, height] ----
const SPOTS=[
 ["Pademba Road",1,22,"finance","Ministry of Finance","#0d3b7a","#e9e2cf",9],
 ["Pademba Road",-1,48,"annie","Annie Walsh Memorial School","#7a1f1f","#f1d6a8",7],
 ["Rawdon Street",1,22,"scbank","Sierra Leone Commercial Bank","#3b2a86","#d8dde6",10],
 ["Rawdon Street",-1,48,"connaught","Connaught Hospital","#b3261e","#dfeef2",8],
 ["Wellington Street",1,22,"health","Ministry of Health","#136f3a","#e9e2cf",9],
 ["Wellington Street",-1,50,"kissypol","Kissy Police Station","#0b2a5b","#9fb7d8",6],
 ["Kissy Road",1,22,"kmarket","Kissy Road Market","#b3261e","#f2c46d",6],
 ["Kissy Road",-1,50,"kgrammar","Sierra Leone Grammar School","#0d3b7a","#f4e3b2",7],
 ["Wilkinson Road",1,22,"stlodge","State Lodge Office","#14532d","#f4f1ea",8],
 ["Wilkinson Road",-1,48,"milton","Milton Margai University","#5b2a86","#c98b6b",9],
 ["Bathurst Street",1,22,"ecobank","Ecobank","#0d3b7a","#d8dde6",10],
 ["Bathurst Street",-1,48,"gtbank","GT Bank","#e65100","#f7f4ea",9],
 ["Circular Road",1,22,"clinic","Freetown Maternity Clinic","#b3261e","#dfeef2",7],
 ["Circular Road",-1,50,"eduannex","Ministry of Education Annex","#0d3b7a","#e9e2cf",8],
 ["Bai Bureh Road",1,22,"wmarket","Waterloo Road Market","#b3261e","#f2c46d",6],
 ["Bai Bureh Road",-1,50,"wpolice","Waterloo Police Post","#0b2a5b","#9fb7d8",6],
 ["Howe Street",1,22,"n_bakery","Mama Kadi Bakery","#8d4a12","#f7e0b5",6],
 ["Howe Street",-1,48,"n_cinema","Cotton Tree Cinema","#6a1b9a","#e6d5f0",8],
 ["Gloucester Street",1,22,"n_mosque","Central Mosque","#14532d","#f4f1ea",9],
 ["Gloucester Street",-1,48,"n_church","St George's Cathedral","#5b2a86","#e9e2cf",10],
 ["Charlotte Street",1,22,"n_tailor","Adama Tailoring","#b3261e","#f1d6a8",6],
 ["Charlotte Street",-1,50,"n_internet","NetPoint Internet Cafe","#0d3b7a","#d8dde6",7],
 ["Garrison Street",1,22,"n_chop","Garrison Chop Bar","#e65100","#f7c9b6",6],
 ["Garrison Street",-1,48,"n_library","Freetown Public Library","#0d3b7a","#f4e3b2",8],
 ["Siaka Stevens Street",1,22,"n_museum","Sierra Leone National Museum","#7a1f1f","#f4e3b2",8],
 ["Siaka Stevens Street",-1,50,"n_radio","Salone FM Radio","#c2185b","#d8dde6",7]];
const colours2=["#e7e1d3","#b8d4ea","#f1d6a8","#f4e3b2","#f7c9b6","#d6efc7"];
const tarM=tar,walkM=walkL;
const mid=[];
for(const t of STREETS){
 const west=t.s<0,x0=west?WX0:EX0,x1=west?WX1:EX1,cx=(x0+x1)/2,len=x1-x0,z=t.z,xAt=d=>west?-8-d:28+d;
 at(z,()=>{
  box(len,.12,W,tarM,cx,.06,z);
  for(const o of [-1,1])box(len,.16,2.6,walkM,cx,.08,z+o*(W/2+1.3));
  for(let d=3;d<Math.abs(len)-3;d+=6)box(2.6,.02,.22,0xf5f1d0,xAt(d),.13,z);
  for(const o of [-1,1])for(let d=2;d<Math.abs(len);d+=5)box(2.4,.02,.2,0xf2c230,xAt(d),.13,z+o*(W/2-.2));
  for(let d=14;d<len-2;d+=18)for(const o of [-1,1])lamp(xAt(d),z+o*(W/2+2.4),-o*.0001);
  // street name boards at the main road and at the far end
  for(const d of [3,len-4]){const px=xAt(d);box(.12,3,.12,0x555555,px,1.5,z-W/2-2);plane(5.4,.9,textTex([t.n.toUpperCase()],"#116b3a","#fff",768,128),px,3.2,z-W/2-1.9,Math.PI);plane(5.4,.9,textTex([t.n.toUpperCase()],"#116b3a","#fff",768,128),px,3.2,z-W/2-2.1,0)}
  // zebra crossing at the corner
  for(let i=0;i<7;i++)box(.7,.02,1.2,0xf5f1d0,xAt(6),.14,z-3.6+i*1.2);
  box(.5,.02,W,0xffffff,xAt(8),.14,z);
  // houses along both sides, with gaps for side lanes
  for(let d=12,n=0;d<len-8;d+=13,n++){for(const o of [-1,1]){
    if(SPOTS.some(q=>q[0]===t.n&&q[1]===o&&Math.abs(q[2]-d)<12))continue;
    house(xAt(d),z+o*(W/2+2.6+5.6),10,rnd(4,8),9,pick(colours2));
    if(n%3===0)palm(xAt(d+5),z+o*(W/2+2.6+1.2))}}
 });
}
for(const [sn,o,d,id,name,sign,wall,h] of SPOTS){
 const t=STREETS.find(q=>q.n===sn),west=t.s<0,x=west?-8-d:28+d,zb=t.z+o*(W/2+2.6+6),zf=zb-o*5.6;
 at(t.z,()=>{house(x,zb,11,h,10,wall);plane(10,1.7,textTex([name],sign,"#fff",1024,170),x,3.7,zf-o*.05,o>0?Math.PI:0);box(2.6,.06,4,0xffd54a,x,.17,t.z+o*(W/2+1.3));
  const aw=box(5,.1,1.8,pick([0xc62828,0x1565c0,0x2e7d32]),x,3,zf-o*.9);aw.rotation.x=o*.2});
 PLACES.push({id,name,z:t.z+o*(W/2+1.3),x});
}

// ---- what you can do on the side streets ----
const bank=()=>app("bank");
const office=(title,say,job,energy,hours,pay)=>()=>panel(title,say,[[job,work(energy,hours,pay,"Done.")]]);
const school=(title,say)=>()=>panel(title,say,[["Join a lesson (15 energy)",()=>{if(tired(15))return;S.en-=15;pass(2);S.xp+=40;toast("You learned something new. +40 xp")}],["Teach a class for the day",work(20,3,120,"The pupils clapped for you.")]]);
const police2=title=>()=>panel(title,"“Good day. What is your matter?”",[["Report a problem",()=>toast("The officer wrote it down.")],["Work a patrol shift",work(30,4,320,"Patrol done.")]]);
Object.assign(ACTIONS,{
 finance:office("Ministry of Finance","Taxes, budgets and salaries are handled here.","Work as an office clerk",25,4,260),
 health:office("Ministry of Health","Clinics and vaccines are planned here.","Help with vaccine records",20,3,200),
 eduannex:()=>ACTIONS.education(),
 stlodge:()=>panel("State Lodge Office","Offices of the President's staff. Visitors wait outside.",[["Take a photo from outside",()=>{S.xp+=5;toast("Nice photo!")}]]),
 annie:school("Annie Walsh Memorial School","Girls in school uniform study here."),
 kgrammar:school("Sierra Leone Grammar School","One of the oldest schools in West Africa."),
 milton:()=>panel("Milton Margai University","Lectures here count toward your degree. Each costs Le 100, 3 hours and 25 energy.",[["Attend a lecture, Le 100",()=>{if(tired(25)||!pay(100))return;S.en-=25;pass(3);S.lectures=(S.lectures||0)+1;S.xp+=30;if(S.lectures>=5&&!S.degree){S.degree=true;toast("You graduated! Congratulations!")}else toast("Lecture done.")}]]),
 scbank:bank,ecobank:bank,gtbank:bank,
 connaught:()=>panel("Connaught Hospital","The ambulance leaves from here to the bridges and back.",[["See the doctor, Le 50",()=>{if(pay(50)){S.hp=100;S.en=Math.min(100,S.en+20);pass(2);toast("You feel better.")}}]]),
 clinic:ward,
 kissypol:police2("Kissy Police Station"),wpolice:police2("Waterloo Police Post"),
 kmarket:()=>trade("abacha"),wmarket:()=>trade("waterloo")});

// ---- people on the streets ----
for(const t of STREETS){const west=t.s<0,xAt=d=>west?-8-d:28+d;
 hawker(xAt(30),t.z+W/2+1.2);extras[extras.length-1].walk=0;hawker(xAt(62),t.z-W/2-1.2);extras[extras.length-1].walk=0;
 stall(xAt(36),t.z-W/2-1.6,false,west?"waterloo":"abacha");stall(xAt(70),t.z+W/2+1.6,true,west?"abacha":"waterloo");
 police(xAt(10),t.z+W/2+1.2,false);
 for(let i=0;i<4;i++)body(pick([0x222222,0xc62828,0x1565c0,0xfdd835,0xef6c00]),0x333333,xAt(18+i*16),t.z+(i%2?W/2+1.4:-W/2-1.4),{walk:0,ry:i%2?Math.PI:0});
 // poda-poda stop on each street
 at(t.z,()=>{const sx=xAt(14),sz=t.z+W/2+2.3;for(const o of [-1.6,1.6])box(.12,2.6,.12,0x555555,sx+o,1.3,sz+1);box(4,.15,1.6,0x1b8f4d,sx,2.65,sz+1);plane(3.4,.7,textTex(["PODA-PODA · "+t.n],"#fdd835","#111",768,128),sx,3.1,sz+1.5,Math.PI)});
 t.stop={x:xAt(14),z:t.z+W/2+2.3};
}

// ---- traffic along the streets ----
const traffic=[];
for(const t of STREETS){const west=t.s<0,x0=west?WX0:EX0,x1=west?WX1:EX1;
 for(let i=0;i<2;i++){const dir=i?1:-1,c=car(pick([0x1e56c9,0xc62828,0x1b8f4d,0x555a60]),0xf5f1d0,0,1,i===1&&t.s>0);c.g.rotation.y=dir>0?Math.PI/2:-Math.PI/2;
  c.g.position.set(rnd(x0+8,x1-8),0,t.z+(dir>0?1.9:-1.9));c.dir=dir;c.x0=x0;c.x1=x1;c.v=rnd(4,7);traffic.push(c)}}

// ---- ambulance on the main road: it crosses the Congo Cross and Jui bridges ----
const amb=new THREE.Group(),sirenR=new THREE.MeshBasicMaterial({color:0xff3030}),sirenB=new THREE.MeshBasicMaterial({color:0x3060ff});
box(2,1.5,3.2,0xffffff,0,1.35,-.4,amb);box(2,1,1.2,0xffffff,0,1.1,1.75,amb);box(1.8,.45,.08,glass,0,1.55,2.34,amb);
for(const x of [-1.02,1.02]){box(.04,.22,3.2,0xd32f2f,x,1.2,-.4,amb);for(const q of [-1.4,1.6])mesh(tyre,0x141414,x,.42,q,amb).rotation.z=Math.PI/2}
box(.1,.9,.3,0xd32f2f,1.02,1.6,-.4,amb);box(.1,.3,.9,0xd32f2f,1.02,1.6,-.4,amb);box(.1,.9,.3,0xd32f2f,-1.02,1.6,-.4,amb);box(.1,.3,.9,0xd32f2f,-1.02,1.6,-.4,amb);
const lightA=box(.6,.22,.3,sirenR,-.4,2.22,.2,amb),lightB=box(.6,.22,.3,sirenB,.4,2.22,.2,amb);
amb.position.set(16,0,60);amb.rotation.y=Math.PI;scene.add(amb);(window.PARKED||=[]).push(amb);let ambHeard=false;

// ---- every frame ----
const frame1=extraFrame;
extraFrame=(dt,p)=>{frame1(dt,p);
 const t=performance.now();lightA.visible=(t/220|0)%2===0;lightB.visible=!lightA.visible;amb.visible=!inside&&!window.CONVOY;
 if(paused)return;
 amb.position.z-=14*dt;if(amb.position.z<-785){amb.position.z=70;ambHeard=false}
 if(!inside&&!ambHeard&&Math.abs(amb.position.z-p.z)<25&&Math.abs(p.x-amb.position.x)<30){ambHeard=true;toast("Ambulance coming! Make way.");if(typeof SFX==="object"&&SFX.horn)SFX.horn()}
 for(const c of traffic){c.g.visible=!inside&&Math.abs(c.g.position.z-p.z)<130;if(inside)continue;
  const ahead=Math.abs(p.z-c.g.position.z)<2.2&&(p.x-c.g.position.x)*c.dir>0&&(p.x-c.g.position.x)*c.dir<6;
  if(!ahead)c.g.position.x+=c.dir*c.v*dt;
  if(c.g.position.x>c.x1-2)c.g.position.x=c.x0+4;else if(c.g.position.x<c.x0+2)c.g.position.x=c.x1-4}};

// ---- poda-poda stops on the side streets ----
const near1=extraNear;
extraNear=p=>{if(!inside)for(const q of STREETS)if(q.stop&&Math.hypot(p.x-q.stop.x,p.z-q.stop.z-1)<2.6)return {label:"Poda-poda stop",fn:()=>podapoda(q.n)};return near1(p)};

// ---- streets on the map ----
drawStreets=(g,X,Y,k)=>{g.fillStyle="#666b73";for(const t of STREETS){const x0=t.s<0?WX0:EX0,x1=t.s<0?WX1:EX1;g.fillRect(X(x0),Y(t.z-W/2),(x1-x0)*k,W*k)}};
Object.assign(KRIO,{"Poda-poda stop":"Poda-poda stɔp"});
})();
var drawStreets;
