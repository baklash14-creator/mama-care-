// Neighbours: realistic residents on every side street (market women with head baskets and wax-print cloth, school children in uniform,
// students, traders, elders, night watchmen) who follow a daily routine, chat with each other and talk to you,
// plus the things to do in the 10 new places on the 5 new streets, and a Streets app.
"use strict";
(()=>{
const W=9;
if(!S.met)S.met=[];
const F=["Fatmata","Isata","Mariama","Hawa","Kadiatu","Aminata","Zainab","Adama","Memunatu","Jenneh","Sartu","Salamatu","Mabinty","Yabom"];
const M=["Mohamed","Ibrahim","Sorie","Alusine","Abdul","Foday","Lahai","Santigie","Bockarie","Joseph","Samuel","Tamba","Alpha","Sahr"];
const SUR=["Kamara","Sesay","Bangura","Conteh","Koroma","Turay","Jalloh","Mansaray","Kargbo","Sankoh","Bah","Fofanah","Cole","Thomas","Johnson","Macauley"];
const SKIN=[0x6b4330,0x7a4f37,0x55301f,0x4a2a1a];

// ---- wax-print cloth, the kind sold in every market ----
const WAX=[["#c62828","#fdd835","#1b4a2b"],["#1565c0","#fff3c4","#e65100"],["#6a1b9a","#ffd54a","#ffffff"],["#00897b","#fdd835","#b3261e"],["#ef6c00","#1a237e","#ffffff"],["#2e7d32","#fff","#f9a825"]].map(([a,b,c])=>
 new THREE.MeshLambertMaterial({map:canvasTex(128,128,g=>{g.fillStyle=a;g.fillRect(0,0,128,128);
  for(let y=0;y<128;y+=32)for(let x=0;x<128;x+=32){const o=(y/32)%2*16;g.fillStyle=b;g.beginPath();g.arc(x+o+16,y+16,11,0,7);g.fill();g.fillStyle=c;g.beginPath();g.arc(x+o+16,y+16,6,0,7);g.fill();g.fillStyle=a;g.beginPath();g.arc(x+o+16,y+16,2.5,0,7);g.fill()}
  g.strokeStyle=c;g.lineWidth=2;for(let i=0;i<128;i+=32){g.beginPath();g.moveTo(0,i);g.lineTo(128,i);g.stroke()}},2,2)}));
const cloth=()=>pick(WAX);
const plain=c=>new THREE.MeshLambertMaterial({color:c});
const SCHOOL=[0x1b4f9c,0x7a1f1f,0x14532d,0x4a148c];

// ---- the kinds of people ----
// vis: hours of the day when they are out. v: walking speed. lines: what they say when you stop to talk.
const ROLES={
 marketwoman:{label:"market woman",f:1,vis:[[7,19]],v:.9,lines:["“Kushe, my pikin! Fresh pawpaw and mango today.”","“Come buy, come buy! Cheap cheap for you.”","“The sun is hot oh. Drink water, my pikin.”"]},
 schoolgirl:{label:"schoolgirl",f:1,vis:[[6.5,9],[13,15.5]],v:1.5,lines:["“Good morning! I am late for school.”","“We have a test today. I did not read well.”","“Please, do you know the time?”"]},
 schoolboy:{label:"schoolboy",f:0,vis:[[6.5,9],[13,15.5]],v:1.6,lines:["“Good afternoon, sir. I am going home.”","“Did you see the football match? Kallon FC are strong.”","“My teacher is very strict oh.”"]},
 student:{label:"university student",f:0,vis:[[8,20]],v:1.2,lines:["“Kushe! I am going to the library, exams soon.”","“Computer science is hard but I love it.”","“Money is tight, but we move.”"]},
 trader:{label:"trader",f:0,vis:[[8,19]],v:1.0,lines:["“Business is slow today. Come and buy something.”","“I sell the best phone credit on this street.”","“Aw di bodi? Fine day for business.”"]},
 elder:{label:"elder",f:0,vis:[[6,21]],v:.55,lines:["“Ah, young one. Respect your elders and you will go far.”","“I remember when this street was just a footpath.”","“Sit small, listen well.”"]},
 watchman:{label:"night watchman",f:0,vis:[[19,24],[0,6]],v:.7,lines:["“Good evening. Everything is quiet on my street.”","“I watch the shops until the sun comes up.”","“Walk safe. The night is long.”"]}};
const FACTS={
 "Howe Street":["The bakery opens at six. By nine the bread is finished.","The cinema shows a new film every few days."],
 "Gloucester Street":["On Fridays and Sundays this street is full of people going to pray.","Be respectful near the mosque and the cathedral."],
 "Charlotte Street":["Ask for Adama at the tailor. She sews fast and she is fair.","The internet cafe is full of students after lectures."],
 "Garrison Street":["The chop bar is cheap and the food is hot. The library is down the road.","Come early if you want a seat in the library."],
 "Siaka Stevens Street":["The museum is old, but it keeps the best stories of Salone.","Listen to Salone FM in the evening for the news."]};
const GENERIC=["This street is calm, but be careful on the main road.","If you want a job, ask at the market or the bank.","Come back tomorrow, there is always something new.","The poda-poda stop is near the main road."];
const CHAT=["“How di body?” “I de fine, tenki.”","“God willing, tomorrow will be better.”","“Make we meet again soon.”","“Kushe o! Aw di go?”"];

// ---- building a person ----
function build(role,female,kid){
 const shirt=pick([0xc62828,0x1565c0,0x00897b,0xfdd835,0xef6c00,0x6a1b9a,0xffffff,0x2e7d32]);
 const g=person(role==="schoolgirl"||role==="schoolboy"?0xffffff:shirt,role==="schoolboy"?0x1a237e:pick([0x24385e,0x333333,0x5d4037]),pick(SKIN)),u=g.userData;
 const top=g.children.find(c=>c.geometry===chest);
 // every body is a little different: height and build
 const h=rnd(.93,1.07),w=rnd(.92,1.08);g.scale.set(kid?.84*w:w,kid?.86:h,kid?.84*w:w);
 const head=u.head||g,at_=(geo,mat_,x,y,z)=>{const m=new THREE.Mesh(geo,mat_);m.position.set(x,y,z);head.add(m);return m};
 if(role==="marketwoman"||(female&&role==="trader")){
  // lappa skirt and top in wax print, a head tie, and a basket of fruit on the head
  const cl=cloth();if(top)top.material=cl;
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.37,.7,16),cl);sk.position.set(0,.72,0);g.add(sk);
  const tie=at_(new THREE.SphereGeometry(.225,14,10,0,Math.PI*2,0,Math.PI/2.1),cloth(),0,.255,0);tie.rotation.x=-.3;
  if(role==="marketwoman"){const b=at_(new THREE.CylinderGeometry(.3,.24,.14,14),plain(0x8a5a33),0,.52,0);
   for(let i=0;i<7;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.07,8,6),plain(pick([0xf9a825,0xe53935,0x43a047,0xfdd835])));f.position.set(rnd(-.18,.18),.1,rnd(-.18,.18));b.add(f)}}
 }else if(female){
  const cl=cloth();if(top)top.material=cl;
  const sk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,.7,16),role==="schoolgirl"?plain(pick(SCHOOL)):cl);sk.position.set(0,.72,0);g.add(sk);
  if(role!=="schoolgirl"){const tie=at_(new THREE.SphereGeometry(.225,14,10,0,Math.PI*2,0,Math.PI/2.1),cloth(),0,.255,0);tie.rotation.x=-.3}
 }
 if(role==="schoolgirl"||role==="schoolboy"){const bag=new THREE.Mesh(new THREE.BoxGeometry(.34,.4,.16),plain(pick([0x1565c0,0xc62828,0x222222])));bag.position.set(0,1.35,-.22);g.add(bag)}
 if(role==="student"){const bag=new THREE.Mesh(new THREE.BoxGeometry(.32,.38,.14),plain(0x222222));bag.position.set(0,1.35,-.22);g.add(bag)}
 if(role==="trader"&&!female){const cap=at_(new THREE.SphereGeometry(.22,12,8,0,Math.PI*2,0,Math.PI/2),plain(pick([0xffffff,0x1565c0,0x222222])),0,.27,0);at_(new THREE.BoxGeometry(.3,.02,.14),plain(0x222222),0,.27,.2)}
 if(role==="elder"){if(!female){const hr=at_(new THREE.SphereGeometry(.215,14,10,0,Math.PI*2,0,Math.PI/2.1),plain(0xeeeeee),0,.262,0);hr.rotation.x=-.3}
  if(u.elbow)(()=>{const s=new THREE.Mesh(new THREE.BoxGeometry(.035,.95,.035),plain(0x5d4037));s.position.set(0,-.43,.03);u.elbow[1].add(s)})();
  g.scale.set(w*.96,h*.95,w*.96)}
 if(role==="watchman"){if(top)top.material=plain(0xfdd835);const cap=at_(new THREE.SphereGeometry(.22,12,8,0,Math.PI*2,0,Math.PI/2),plain(0x14275a),0,.27,0);at_(new THREE.BoxGeometry(.3,.02,.14),plain(0x14275a),0,.27,.2)}
 return g}

// ---- who lives where ----
const NEW=["Howe Street","Gloucester Street","Charlotte Street","Garrison Street","Siaka Stevens Street"];
const MIX=["marketwoman","marketwoman","schoolgirl","schoolboy","student","trader","elder","watchman"];
const MIX_OLD=["marketwoman","schoolgirl","student","elder","trader"];
const RES=[];
const used=new Set();
function nameFor(female){let n;do n=pick(female?F:M)+" "+pick(SUR);while(used.has(n));used.add(n);return n}
function spawn(t,key){
 const role=ROLES[key],female=key==="schoolgirl"||key==="marketwoman"||((key==="student"||key==="trader"||key==="elder")&&Math.random()<.5);
 const west=t.s<0,x0=west?-90:31,x1=west?-12:100,sideZ=Math.random()<.5?1:-1,x=rnd(x0,x1);
 let g;at(t.z,()=>{g=build(key,female,key==="schoolgirl"||key==="schoolboy")});
 g.position.set(x,.1,t.z+sideZ*(W/2+1.3));
 const r={g,t,key,role,female,name:nameFor(female),x0,x1,sideZ,mode:"wait",wait:rnd(0,6),tx:x,v:role.v*rnd(.85,1.15),stop:0,on:false,partner:null};
 g.visible=false;RES.push(r);return r}
for(const t of STREETS){const n=NEW.includes(t.n)?8:3,mix=NEW.includes(t.n)?MIX:MIX_OLD;for(let i=0;i<n;i++)spawn(t,mix[i%mix.length])}

const showNow=r=>r.role.vis.some(([a,b])=>S.hour>=a&&S.hour<b);
const turn=(g,want,dt)=>{let d=Math.atan2(Math.sin(want-g.rotation.y),Math.cos(want-g.rotation.y));g.rotation.y+=d*Math.min(1,dt*6)};
let clock=0;
const frame1=extraFrame;
extraFrame=(dt,p)=>{frame1(dt,p);clock+=dt;
 if(paused)return;
 for(const r of RES){const g=r.g,par=g.parent;if(!par||!par.visible)continue;
  const show=showNow(r);if(!show){g.visible=false;r.on=false;continue}
  if(!r.on){r.on=true;g.visible=true;g.position.x=rnd(r.x0,r.x1);r.mode="wait";r.wait=rnd(1,4)}
  const zz=r.t.z+r.sideZ*(W/2+1.3);g.position.z+=(zz-g.position.z)*Math.min(1,dt*2);
  const dx=p.x-g.position.x,dz=p.z-g.position.z,d=Math.hypot(dx,dz),u=g.userData;
  if(r.stop>0){r.stop-=dt;turn(g,Math.atan2(dx,dz),dt);walk(g,dt,0);continue}
  if(r.mode==="wait"){r.wait-=dt;walk(g,dt,0);
   if(d<4)turn(g,Math.atan2(dx,dz),dt);
   else if(r.partner&&r.partner.g.visible){const o=r.partner.g.position;turn(g,Math.atan2(o.x-g.position.x,o.z-g.position.z),dt);
    if(u.arm){u.arm[1].rotation.x=-.7+Math.sin(clock*3+u.t)*.35;u.elbow[1].rotation.x=-1.2}}
   else turn(g,r.sideZ>0?Math.PI:0,dt);
   if(r.wait<=0){
    r.partner=null;const others=RES.filter(o=>o!==r&&o.t===r.t&&o.on&&o.g.visible);
    if(others.length&&Math.random()<.4){const o=pick(others);r.partner=o;r.sideZ=o.sideZ;r.tx=Math.max(r.x0,Math.min(r.x1,o.g.position.x+(Math.random()<.5?-1.2:1.2)))}
    else r.tx=rnd(r.x0,r.x1);
    r.mode="walk"}
   continue}
  const dir=Math.sign(r.tx-g.position.x)||1;g.position.x+=dir*r.v*dt;turn(g,dir>0?Math.PI/2:-Math.PI/2,dt);walk(g,dt,r.v*1.6);
  if(Math.abs(r.tx-g.position.x)<.25){r.mode="wait";r.wait=r.partner?rnd(8,16):rnd(4,12)}}
};

// ---- talking to them ----
const once=(k,fn)=>()=>{const key="n_"+k;if(S[key]===S.day)return toast("Already done today.");S[key]=S.day;fn()};
function talk(r){
 r.stop=10;const first=!S.met.includes(r.name),k=r.key;
 const ch=[[first?"Greet "+r.name:"Chat with "+r.name,()=>{if(first){S.met.push(r.name);S.xp+=10;toast("You met "+r.name+". +10 xp")}else toast(pick(CHAT))}],
  ["Ask about "+r.t.n,()=>panel(r.t.n,"“"+pick((FACTS[r.t.n]||[]).concat(GENERIC))+"”",[])]];
 if(k==="marketwoman"||(k==="trader"&&r.female))ch.push(["Buy fruit, Le 30",()=>{if(pay(30)){S.en=Math.min(100,S.en+12);S.hp=Math.min(100,S.hp+2);toast("Sweet and fresh!")}}]);
 if(k==="trader"&&!r.female)ch.push(["Buy cold water, Le 10",()=>{if(pay(10)){S.en=Math.min(100,S.en+8);toast("Cold and good.")}}]);
 if(k==="schoolgirl"||k==="schoolboy")ch.push(["Help with homework",once("hw",()=>{if(tired(5))return;S.en-=5;pass(1);S.xp+=20;toast(r.name+" says tenki! +20 xp")})]);
 if(k==="student")ch.push(["Study together",once("study",()=>{if(tired(10))return;S.en-=10;pass(2);S.xp+=30;toast("You learned a lot. +30 xp")})]);
 if(k==="elder")ch.push(["Listen to a story",once("story",()=>{pass(1);S.xp+=30;toast("A wise story about patience. +30 xp")})]);
 if(k==="watchman")ch.push(["Give a small tip, Le 10",()=>{if(pay(10)){S.xp+=10;toast("“God bless you, my friend.”")}}]);
 panel(r.name+" · "+r.role.label,pick(r.role.lines),ch)}
const near1=extraNear;
extraNear=p=>{const r=near1(p);if(inside||riding())return r;
 let best=null,bd=2;for(const q of RES){if(!q.on||!q.g.visible||!q.g.parent||!q.g.parent.visible)continue;const d=Math.hypot(p.x-q.g.position.x,p.z-q.g.position.z);if(d<bd){bd=d;best=q}}
 return best?{label:"Talk to "+best.name+" ("+best.role.label+")",fn:()=>talk(best)}:r};

// ---- the new places ----
const sitQuiet=name=>once("quiet",()=>{S.en=Math.min(100,S.en+10);pass(1);S.xp+=10;toast("You sat quietly in "+name+". You feel calm.")});
const give=name=>()=>{if(pay(20)){S.xp+=15;toast("Thank you. May you be blessed.")}};
Object.assign(ACTIONS,{
 n_bakery:()=>panel("Mama Kadi Bakery","“Fresh bread, hot hot!”",[["Bread and tea, Le 60",()=>buy(60,30,5)],["Help in the bakery (20 energy)",work(20,3,140,"The oven was hot but you did well.")]]),
 n_cinema:()=>panel("Cotton Tree Cinema","A new film is showing today.",[["Watch a film, Le 80",()=>{if(!pay(80))return;S.en=Math.min(100,S.en+10);pass(2);S.xp+=20;toast("What a film! +20 xp")}],["Sell tickets (15 energy)",work(15,3,130,"All tickets sold.")]]),
 n_mosque:()=>panel("Central Mosque","A calm place in the middle of the city. Please be respectful.",[["Sit quietly for a while",sitQuiet("the mosque")],["Give to charity, Le 20",give("mosque")]]),
 n_church:()=>panel("St George's Cathedral","An old cathedral, quiet and cool inside.",[["Sit quietly for a while",sitQuiet("the cathedral")],["Give to the collection, Le 20",give("church")]]),
 n_tailor:()=>panel("Adama Tailoring","“Bring me cloth and I will make you shine.”",[["Choose a new shirt",()=>app("boutique")],["Sew for the day (25 energy)",work(25,4,220,"You finished three dresses.")]]),
 n_internet:()=>panel("NetPoint Internet Cafe","Fast internet, cold fans.",[["Study online, Le 20",()=>{if(tired(15)||!pay(20))return;S.en-=15;pass(2);S.xp+=35;toast("You learned something new. +35 xp")}],["Freelance typing job (20 energy)",work(20,3,150,"Typing done.")]]),
 n_chop:()=>panel("Garrison Chop Bar","“Rice and fish, hot from the pot.”",[["Grilled fish and plantain, Le 90",()=>buy(90,40,10)],["Wash dishes (15 energy)",work(15,2,90,"The dishes are clean.")]]),
 n_library:()=>panel("Freetown Public Library","Shelves of books, and a quiet corner for you.",[["Read a book (10 energy)",()=>{if(tired(10))return;S.en-=10;pass(2);S.xp+=30;toast("You finished a chapter. +30 xp")}],["Help the librarian (15 energy)",work(15,3,110,"The shelves are tidy.")]]),
 n_museum:()=>panel("Sierra Leone National Museum","Old photographs, masks and stories of Salone.",[["See the exhibition, Le 30",()=>{if(pay(30)){pass(1);S.xp+=25;toast("You learned about our history. +25 xp")}}],["Work as a guide (20 energy)",work(20,3,170,"The visitors loved your tour.")]]),
 n_radio:()=>panel("Salone FM Radio","The red light is on. They need a voice.",[["Read the news on air",once("radio",()=>{if(tired(10))return;S.en-=10;pass(1);S.money+=120;S.xp+=40;toast("Great voice! +Le 120 and 40 xp")})],["Request a song, Le 20",()=>{if(pay(20)){S.xp+=5;toast("Your song is on the radio!")}}]])});

// ---- the Streets app ----
VIEWS.streets=b=>{
 line(b,"People you have met: "+S.met.length);
 for(const t of STREETS){const west=t.s<0,here=PLACES.filter(q=>Math.abs(q.z-t.z)<7&&(west?q.x<-8:q.x>28)).map(q=>q.name);
  line(b,t.n+(here.length?": "+here.join(", "):""));
  act(b,"Taxi to "+t.n+", Le 25",leave(()=>{if(!pay(25))return;hero.position.set(west?-14:32,.1,t.z);pass(1);toast("Taxi to "+t.n)}))}};
APPS.push(["streets","📍","Streets"]);
})();
