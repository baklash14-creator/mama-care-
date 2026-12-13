// Sounds, your character, new places, Krio, businesses, daily tasks and the poda-poda job.
"use strict";
const DEF2={name:"",woman:false,skin:0x6b4330,hairStyle:"short",lang:"en",sound:true,biz:null,daily:null,van:false,made:false};
for(const k in DEF2)if(S[k]===undefined)S[k]=DEF2[k];

// ---- sounds: made in the browser, nothing to download ----
let ac=null,master=null;
function tone(f,dur,type="sine",vol=.2,when=0){if(!ac||!S.sound)return;const t=ac.currentTime+when,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur)}
function startSound(){if(ac)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();master=ac.createGain();master.gain.value=.6;master.connect(ac.destination);
 // street hum
 const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){v=(v+(Math.random()*2-1)*.04)*.985;d[i]=v}
 const n=ac.createBufferSource(),ng=ac.createGain();n.buffer=buf;n.loop=true;ng.gain.value=.25;n.connect(ng);ng.connect(master);n.start();
 startMusic()}
// an original tune in the style of Salone palm-wine and gumbay music
let musicGain=null;
function note(f,t,dur,type,vol){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(musicGain);o.start(t);o.stop(t+dur+.02)}
function drum(t,f,vol,dur){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(f*1.8,t);o.frequency.exponentialRampToValueAtTime(f,t+.07);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(musicGain);o.start(t);o.stop(t+dur+.02)}
function startMusic(){musicGain=ac.createGain();musicGain.connect(master);
 const noise=ac.createBuffer(1,ac.sampleRate*.05,ac.sampleRate),d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length);
 const hp=ac.createBiquadFilter();hp.type="highpass";hp.frequency.value=6000;hp.connect(musicGain);
 const hz=m=>440*Math.pow(2,(m-69)/12),chords=[[55,59,62],[60,64,67],[62,66,69],[55,59,62]];
 // two four-bar phrases: the guitar calls, then answers (0 = rest)
 const tune=[[74,0,71,74,0,76,74,0,71,0,67,0,69,71,0,0],[76,0,72,76,0,79,76,0,72,0,67,0,69,72,0,0],[78,0,74,78,0,81,78,0,76,0,74,0,72,69,0,0],[74,0,71,0,69,67,0,0,0,0,62,64,67,0,0,0],
  [79,79,0,76,74,0,71,0,74,0,76,74,0,71,0,0],[79,0,76,72,0,76,79,0,81,79,0,76,0,72,0,0],[81,0,78,74,0,78,81,0,83,81,0,78,0,74,0,0],[79,0,0,74,0,71,0,69,67,0,0,0,0,0,0,0]];
 let step=0,next=ac.currentTime+.1;const s16=60/112/4;
 setInterval(()=>{if(!ac||ac.state!=="running")return;if(next<ac.currentTime)next=ac.currentTime+.05;
  while(next<ac.currentTime+.2){const bar=(step/16|0)%8,i=step%16,c=chords[bar%4],t=next+(i%2?s16*.12:0);
   if(S.sound&&S.music&&!document.hidden){const m=tune[bar][i];if(m){note(hz(m),t,.32,"triangle",.11);note(hz(m+12),t,.12,"sine",.03)}
    if(i%4===2||i===7||i===15)c.forEach((n,k)=>note(hz(n+12),t+k*.012,.16,"triangle",.035));
    if(i===0||i===6||i===10||i===12)note(hz((i===10?c[2]:c[0])-12),t,.3,"sine",.22);
    if(i===0||i===8)drum(t,62,.35,.22);if(i===3||i===11||i===14)drum(t,150,.13,.12);
    if(i===0||i===3||i===6||i===10||i===12)note(2100,t,.035,"square",.02);
    const n=ac.createBufferSource(),g=ac.createGain();n.buffer=noise;g.gain.value=i%4===2?.09:.04;n.connect(g);g.connect(hp);n.start(t)}
   next+=s16;step++}},40)}
addEventListener("pointerdown",()=>{startSound();if(ac&&ac.state==="suspended")ac.resume()});
document.addEventListener("visibilitychange",()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
const sfx={coin:()=>{tone(988,.08,"square",.1);tone(1319,.18,"square",.1,.08)},goal:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.25,"sawtooth",.1,i*.1)),done:()=>[659,880].forEach((f,i)=>tone(f,.2,"triangle",.2,i*.12))};
let heard=S.money;setInterval(()=>{if(S.money>heard)sfx.coin();heard=S.money},300);

// ---- your character ----
hero.traverse(m=>{if(m.material===mat(0x6b4330))m.userData.skin=true;if(m.material===mat(0x15100d))m.userData.hair=true});
const longHair=mesh(new THREE.CapsuleGeometry(.17,.25,4,10),0x15100d,0,1.82,-.14,hero);longHair.scale.set(1.25,1,.6);
const bun=mesh(new THREE.SphereGeometry(.13,12,10),0x15100d,0,2.27,-.06,hero);
const skirt=mesh(new THREE.CylinderGeometry(.27,.42,.55,14),0x6a1b9a,0,.82,0,hero);
function look(){hero.traverse(m=>{if(m.userData.skin)m.material=mat(S.skin);if(m.userData.hair)m.visible=S.hairStyle!=="bald"});
 longHair.visible=S.hairStyle==="long";bun.visible=S.hairStyle==="bun";skirt.visible=S.woman}
function creator(){panel("Your character",["Make yourself. Change it any time from the Me app on your phone."],[]);
 const P=$("#panel"),close=P.lastChild;
 const pickRow=(title,key,options)=>{const h=document.createElement("p");h.textContent=title;const row=document.createElement("div");row.className="chips";
  for(const [label,val] of options){const b=document.createElement("button");b.type="button";b.textContent=label;if(S[key]===val)b.classList.add("sel");b.onclick=()=>{S[key]=val;[...row.children].forEach(c=>c.classList.toggle("sel",c===b));look();save()};row.append(b)}
  P.insertBefore(h,close);P.insertBefore(row,close)};
 const input=document.createElement("input");input.maxLength=16;input.placeholder="Your name";input.value=S.name;input.setAttribute("aria-label","Your name");input.oninput=()=>{S.name=input.value.trim();save()};P.insertBefore(input,close);
 pickRow("I am a","woman",[["Man",false],["Woman",true]]);
 pickRow("Skin","skin",[["Light brown",0x9a6a48],["Brown",0x6b4330],["Dark",0x4a2b1c]]);
 pickRow("Hair","hairStyle",[["Short","short"],["Long","long"],["Bun","bun"],["None","bald"]]);
 close.textContent="Done";S.made=true;save()}

// ---- new places you can walk into ----
const rooms={},exits=[];
function room(id,i,w,d,floor,title,furnish){const cx=200+i*70,g=new THREE.Group();g.position.set(cx,0,0);scene.add(g);
 box(w+2,.2,d+2,floor,0,0,0,g);for(const [bw,bd,x,z] of [[w,.3,0,d/2],[.3,d,-w/2,0],[.3,d,w/2,0]])box(bw,2.2,bd,0xf0e2c4,x,1.1,z,g);
 plane(Math.min(w,8),1.4,textTex([title],"#0d3b7a","#fff"),0,2.9,d/2-.1,Math.PI,g);box(3,.06,1.6,0xffd54a,0,.13,-d/2+1,g);furnish(g,w,d);
 rooms[id]={cx,d,B:{x0:cx-w/2+.6,x1:cx+w/2-.6,z0:-d/2+.4,z1:d/2-.6}}}
room("school",0,14,16,0xb98e5a,"SALONE SCHOOL",(g,w,d)=>{box(7,1.6,.15,0x1f4d36,0,1.4,d/2-.4,g);for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){box(1.6,.1,.8,0x8a5a33,i*4,.8,j*2.6-2,g);box(.1,.75,.1,0x444444,i*4,.4,j*2.6-2,g);box(.7,.5,.5,0x2e6da4,i*4,.35,j*2.6-3,g)}});
room("hospital",1,14,16,0xdfe9ee,"GOVERNMENT HOSPITAL",(g)=>{for(const x of [-4.5,4.5])for(let j=0;j<3;j++){box(1.4,.5,2.4,0xffffff,x,.45,j*3.6-2,g);box(1.4,.15,.6,0x7fc4e8,x,.77,j*3.6-1.1,g)}box(.3,1.2,.1,0xd32f2f,0,1.6,7.6,g);box(1.2,.3,.1,0xd32f2f,0,1.6,7.6,g)});
room("stadium",2,26,30,0x3f9a3a,"NATIONAL STADIUM",(g,w,d)=>{for(const x of [-w/2-1,w/2+1])for(let s=0;s<4;s++){box(1,1+s*.8,d,0x9aa3ad,x+Math.sign(x)*s,.5+s*.4,0,g);for(let i=0;i<14;i++)box(.5,.6,.5,pick([0x1eb53a,0xffffff,0x0072c6]),x+Math.sign(x)*s,1.3+s*.8,-d/2+1+i*2,g)}
 for(let z=-d/2+2;z<d/2-1;z+=d-4){box(7,.15,.15,0xffffff,0,2.4,z,g);for(const x of [-3.5,3.5])box(.15,2.4,.15,0xffffff,x,1.2,z,g)}box(w-2,.02,.15,0xffffff,0,.12,0,g)});
let inside=null,back=null;
function enter(id){const r=rooms[id];inside=id;back={x:hero.position.x,z:hero.position.z};Object.assign(BOUNDS,r.B);hero.position.set(r.cx,.1,-r.d/2+3);hero.rotation.y=0;yaw=0;toast("Welcome")}
function leaveRoom(){inside=null;Object.assign(BOUNDS,OUTDOORS);hero.position.set(back.x,.1,back.z);yaw=Math.PI}
function extraNear(p){if(!inside)return null;const r=rooms[inside];
 if(p.z<-r.d/2+2)return {label:"Go outside",fn:leaveRoom};
 if(p.z>r.d/2-4&&inside==="school")return {label:"Join the class",fn:()=>panel("Class","One lesson takes 2 hours and uses 15 energy.",[["Study",()=>{if(tired(15))return;S.en-=15;S.xp+=40;pass(2);toast("Good lesson! +40 experience")}]])};
 if(inside==="hospital")return {label:"See the doctor",fn:()=>panel("Doctor","“How you de feel today?”",[["Treatment, Le 50",()=>{if(!pay(50))return;S.hp=100;pass(1);toast("You feel strong again")}],["Volunteer for 3 hours",()=>{if(tired(20))return;S.en-=20;pass(3);S.xp+=60;toast("The nurses thank you")}]])};
 if(inside==="stadium")return {label:"Football match",fn:()=>panel("National Stadium","Play for your side or watch from the stands.",[["Play a match",()=>{if(tired(30))return;S.en-=30;pass(2);const win=Math.random()<.6;S.money+=win?120:20;S.xp+=30;if(win){S.goals++;sfx.goal()}toast(win?"You won! +Le 120":"You lost. +Le 20")}],["Watch a match, Le 50",()=>{if(!pay(50))return;S.en=Math.min(100,S.en+20);pass(2);toast("What a game!")}]])};
 return null}
for(const [id,name,z,c] of [["cotton","Cotton Tree",-45,"#2e7d32"],["school","Salone School",-19,"#0d3b7a"],["hospital","Hospital",7,"#b3261e"],["stadium","National Stadium",33,"#6a1b9a"]]){
 PLACES.push({id,name,z,x:22.4});box(2.6,.06,4,0xffd54a,22.4,.13,z);plane(5,1.2,textTex([name],c,"#fff"),24.6,3.2,z,-Math.PI/2);
 if(id!=="cotton")ACTIONS[id]=()=>enter(id)}
// Cotton Tree
mesh(new THREE.CylinderGeometry(.8,1.5,9,12),0x8d7a63,24.6,4.5,-45);for(let i=0;i<7;i++)mesh(new THREE.SphereGeometry(rnd(2,3),10,8),pick([0x2e7d32,0x388e3c,0x1b5e20]),24.6+rnd(-2.5,2.5),rnd(9,11.5),-45+rnd(-3,3));
ACTIONS.cotton=()=>panel("Cotton Tree","Freetown's famous meeting place. The old tree fell in a storm in 2023, and people still remember it.",[["Rest in the shade",()=>{S.en=Math.min(100,S.en+20);pass(1);toast("You feel rested")}]]);

// ---- business ----
const BIZ={cook:{name:"Cook shop",cost:1500,earn:150},phones:{name:"Phone stall",cost:2500,earn:260}};
APPS.push(["biz","🏪","Business"],["daily","🎯","Tasks"],["van","🚐","Poda-poda"],["me","🧍","Me"]);
VIEWS.biz=b=>{if(!S.biz){line(b,"Open your own business. It earns every new day.");for(const [k,x] of Object.entries(BIZ))act(b,x.name+", "+le(x.cost),()=>{if(pay(x.cost)){S.biz={kind:k,staff:0};toast(x.name+" opened!")}});return}
 const x=BIZ[S.biz.kind];line(b,"Your "+x.name.toLowerCase()+" · Staff: "+S.biz.staff);line(b,"Each day: "+le(x.earn*(1+S.biz.staff)-60*S.biz.staff)+" after wages.");
 if(S.biz.staff<3)act(b,"Hire a worker, Le 500",()=>{if(pay(500)){S.biz.staff++;toast("Worker hired")}})};
// ---- daily tasks ----
const TASKS={greet:["Greet 2 people",2],eat:["Eat something",1],shift:["Work a shift",1],trip:["Carry 2 passengers",2],goal:["Score a goal",1]};
function daily(){if(!S.daily||S.daily.day!==S.day){const all=Object.keys(TASKS),list=[];for(let i=0;i<3;i++)list.push(all[(S.day+i*2)%all.length]);S.daily={day:S.day,list:[...new Set(list)],n:{},paid:{}}}return S.daily}
function count(k){const d=daily();d.n[k]=(d.n[k]||0)+1;if(d.list.includes(k)&&!d.paid[k]&&d.n[k]>=TASKS[k][1]){d.paid[k]=true;S.money+=80;S.xp+=25;sfx.done();setTimeout(()=>toast("Daily task done! +Le 80"),900)}}
VIEWS.daily=b=>{const d=daily();line(b,"New tasks every game day. Each pays Le 80.");for(const k of d.list)line(b,(d.paid[k]?"✔ ":"○ ")+TASKS[k][0]+"  "+Math.min(d.n[k]||0,TASKS[k][1])+"/"+TASKS[k][1])};
const meet0=meet;meet=f=>{count("greet");meet0(f)};
const toast0=toast;toast=m=>{if(/^(Sweet!|Delivered)/.test(m))count("eat");if(/^Shift done/.test(m))count("shift");if(/^Passenger dropped/.test(m)){count("trip");if(S.van){const f=+m.replace(/\D/g,"");S.money+=f;m="Passengers dropped. +Le "+f*2}}if(/^GOAL/.test(m)){count("goal");sfx.goal()}if(/^Mission done/.test(m))sfx.done();toast0(m)};

// ---- poda-poda ----
const van=car(0x1b8f4d,0xf5f5f5,0,1,true).g;cars.pop();van.visible=false;
const bike0=rentBike;rentBike=()=>{S.van=false;bike0()};
VIEWS.van=b=>{line(b,"Drive your own poda-poda. Passengers pay double the okada fare.");
 if(riding()&&S.van){line(b,"You are driving. Follow the arrow.");act(b,"Return the poda-poda",()=>{S.bike=0;S.ride=null;S.van=false})}
 else act(b,"Rent for today, Le 250",leave(()=>{if(riding())return toast("Return your okada first.");if(!pay(250))return;S.van=true;S.bike=S.day;newRide();toast("Poda-poda ready. Follow the arrow.")}))};
VIEWS.me=b=>{line(b,(S.name||"You")+" · Level "+level());act(b,"Change my look",leave(creator))};
const settings0=VIEWS.settings;VIEWS.settings=b=>{act(b,S.sound?"Sound: on":"Sound: off",()=>S.sound=!S.sound);act(b,S.music!==false?"Music: on":"Music: off",()=>S.music=S.music===false);act(b,S.lang==="en"?"Language: English (tap for Krio)":"Langwej: Krio (tɔch fɔ Inglish)",()=>{S.lang=S.lang==="en"?"kri":"en";setTimeout(translateAll)});settings0(b)};

// ---- Krio ----
const KRIO={"Current mission":"Wetin fɔ du","Run":"Rɔn","Taxi":"Taksi","Phone":"Fon","Close":"Lɔk","Close phone":"Lɔk di fon","‹ Home":"‹ Os","Done":"A dɔn",
"Health":"Wɛlbɔdi","Energy":"Trɛnk","Stamina":"Briz","Bank":"Bank","Wallet":"Mɔni bag","Jobs":"Wok","Courses":"Lanin","Messages":"Mɛsej","Friends":"Padi dɛm","Food":"It","Shop":"Makit","Boutique":"Klos","Houses":"Os","Invest":"Put mɔni","Clinic":"Klinik","Rewards":"Gift","Party":"Pati","Camera":"Kamra","Notes":"Rayt","News":"Nyus","Settings":"Sɛtin","Business":"Bisnɛs","Tasks":"Tide wok","Me":"Mi",
"Get a job at the bank":"Fɛn wok na di bank","Walk to Salone Bank and talk to the manager.":"Waka go na Salone Bank ɛn tɔk to di manija.","Do your first shift":"Du yu fɔs wok","Work at Salone Bank to earn your first pay.":"Wok na Salone Bank fɔ gɛt yu fɔs pe.",
"Eat something":"It sɔntin","Buy food at Mama Sia Cook Shop.":"Bay it na Mama Sia Cook Shop.","Get a room":"Fɛn rum","Rent a room at Peace Guest House (Le 600).":"Rɛnt rum na Peace Guest House (Le 600).","Sleep":"Slip","Sleep in your room to get your energy back.":"Slip na yu rum fɔ gɛt trɛnk bak.",
"Start a hustle":"Stat yu yon trɛd","Buy goods at Big Market, then sell them to people.":"Bay gudz na Big Market, dɛn sɛl dɛm to pipul.","Make 3 friends":"Mek 3 padi","Greet people on the street.":"Grit pipul na strit.","Throw a party":"Du pati","Go to Lumley Beach Spot with Le 1,000.":"Go na Lumley Beach Spot wit Le 1,000.",
"Be an okada rider":"Bi okada man","Rent an okada at Big Market and finish 3 trips.":"Rɛnt okada na Big Market ɛn dɔn 3 trip.","Score a goal":"Skɔ gol","Kick the ball into the net at Lumley Beach.":"Kik di bɔl insay di nɛt na Lumley Beach.","You made it in Salone":"Yu dɔn mek am na Salone","Keep working, riding, selling and playing.":"Kɔntinyu fɔ wok, rayd, sɛl ɛn ple.",
"Go outside":"Go na do","Join the class":"Join di klas","See the doctor":"Si di dɔkta","Football match":"Futbɔl mach","Pick up passenger":"Pik di pasinja","Study":"Lan"};
function translate(node){if(node.nodeType===3){const raw=node.__en!==undefined&&node.nodeValue===node.__kri?node.__en:node.nodeValue,k=S.lang==="kri"&&KRIO[raw.trim()];
  if(k){node.__en=raw;node.__kri=k;if(node.nodeValue!==k)node.nodeValue=k}else if(node.nodeValue!==raw)node.nodeValue=raw}else node.childNodes.forEach(translate)}
const translateAll=()=>{translate($("#hud"));translate($("#sheet"))};
new MutationObserver(()=>translateAll()).observe(document.body,{subtree:true,childList:true,characterData:true});

// ---- every frame and every new day ----
function extraFrame(dt,p){const drive=riding()&&S.van;van.visible=drive;hero.visible=!drive;
 if(drive){bike.visible=false;van.position.set(p.x,0,p.z);van.rotation.y=hero.rotation.y;if(S.ride&&S.ride.on)rider.visible=false}}
let bizDay=S.day;setInterval(()=>{daily();if(S.day>bizDay&&S.biz){const x=BIZ[S.biz.kind];const got=(x.earn*(1+S.biz.staff)-60*S.biz.staff)*(S.day-bizDay);S.money+=got;toast("Your business earned "+le(got))}bizDay=S.day},600);
look();translateAll();
// first visit: make your character before anything else
if(!S.made){$("#sheet").hidden=true;paused=false;creator()}
