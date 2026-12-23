// Church, mosque, fuel station, a house to rent, wider streets, engine sounds and your own car radio.
"use strict";
for(const [k,v] of Object.entries({rented:false,rentDay:0,fuel:100}))if(S[k]===undefined)S[k]=v;

// ---- buildings you can walk into ----
function site(id,name,z,right,sign,colour,h,build){const x=right?22.4:-3.4;PLACES.push({id,name,z,x});
 at(z,()=>{box(2.6,.06,4,0xffd54a,x,.13,z);house(right?30:-9.5,z,8,h,11,colour);plane(9,1.5,textTex([name],sign,"#fff"),right?25.9:-5.4,3.4,z,right?-Math.PI/2:Math.PI/2);build&&build(right?30:-9.5,z,h,right?-1:1)})}
site("church","St. John's Church",-90,false,"#4a2b7a","#f4efe4",8,(x,z,h,s)=>{box(3,h+7,3,0xf4efe4,x,(h+7)/2,z-3.6);mesh(new THREE.ConeGeometry(2.4,3.4,4),0x8a3b2b,x,h+8.7,z-3.6).rotation.y=Math.PI/4;box(.22,1.8,.22,0xfdd835,x,h+11.2,z-3.6);box(.22,.22,1.1,0xfdd835,x,h+11.5,z-3.6)});
site("mosque","Central Mosque",-154,true,"#14532d","#f7f4ea",7,(x,z,h)=>{const dome=mesh(new THREE.SphereGeometry(2.8,18,10,0,Math.PI*2,0,Math.PI/2),0x1b8f4d,x,h+1.2,z+1);dome.scale.y=1.15;box(.14,1,.14,0xfdd835,x,h+4.8,z+1);
 for(const o of [-5,5]){mesh(new THREE.CylinderGeometry(.55,.7,h+6,12),0xf7f4ea,x-2,(h+6)/2,z+o);mesh(new THREE.ConeGeometry(.85,1.6,12),0x1b8f4d,x-2,h+6.8,z+o)}});
PLACES.push({id:"fuel",name:"Fuel Station",z:-222,x:22.4});
at(-222,()=>{box(2.6,.06,4,0xffd54a,22.4,.13,-222);box(7,.5,11,0xd32f2f,26,4.4,-222);box(7.1,.2,11.1,0xffffff,26,4.05,-222);for(const z of [-4.8,4.8])box(.3,4,.3,0xdddddd,26,2,-222+z);
 for(const z of [-2.4,2.4]){box(.8,1.5,.6,0xd32f2f,25,.85,-222+z);box(.82,.4,.5,0x222222,25,1.3,-222+z)}house(32,-222,5,4,9,"#f5f5f5");plane(8,1.3,textTex(["FUEL STATION","PETROL · DIESEL"],"#d32f2f","#fff",768,140),22.6,5,-222,-Math.PI/2)});
site("rental","House for Rent",-4,true,"#7a3b00","#cfe3f7",5);

// ---- inside ----
const pew=(g,x,z)=>{box(4,.14,.7,0x6d4c41,x,.75,z,g);box(4,.7,.12,0x6d4c41,x,1.15,z-.35,g)};
room("church",9,14,20,0xa9764a,"HOUSE OF PRAYER",(g,w,d)=>{for(let r=0;r<5;r++)for(const x of [-3.4,3.4])pew(g,x,r*2.6-5);box(3,1.1,1,0x8a5a33,0,.65,d/2-2,g);box(.3,2.4,.2,0xfdd835,0,2.2,d/2-.5,g);box(1.4,.3,.2,0xfdd835,0,2.7,d/2-.5,g)});
room("mosque",10,14,20,0x1b5e3a,"PEACE BE UPON YOU",(g,w,d)=>{for(let r=0;r<6;r++)box(12,.02,1.4,r%2?0x8a1c2b:0xa8323f,0,.12,r*2.4-6,g);for(const x of [-5,5])for(const z of [-4,3])mesh(new THREE.CylinderGeometry(.3,.3,2.6,12),0xf7f4ea,x,1.3,z,g);box(2.4,2.2,.3,0xc9a227,0,1.2,d/2-.3,g)});
room("myhome",8,12,14,0xb98e5a,"HOME SWEET HOME",(g,w,d)=>{box(2.4,.5,3,0x6d4c41,-4,.4,d/2-2.2,g);box(2.2,.25,2.8,0x5c9ede,-4,.75,d/2-2.2,g);box(1.8,.2,.7,0xffffff,-4,.95,d/2-1.2,g);box(3,1.6,.2,0x222222,2,1.6,d/2-.4,g);box(3.2,.7,.8,0x5d4037,2,.45,d/2-.8,g);box(3,.6,1.2,0x2e7d32,2,.45,0,g);box(3,1,.3,0x2e7d32,2,.9,-.55,g);box(1.4,1,1,0xdddddd,-4.6,.6,-3,g);box(1.2,.06,.8,0x222222,-4.6,1.13,-3,g);box(1.8,.1,1.2,0x8a5a33,-1.5,.8,-2,g);box(.15,.7,.15,0x444444,-1.5,.4,-2,g)});
const once=(key,fn)=>()=>{if(S[key]===S.day)return toast("You did that today. Come back tomorrow.");S[key]=S.day;fn()};
const prayer=(kind)=>kind==="church"?panel("Church","“Welcome, my child. God bless you.”",[["Join the service",once("churched",()=>{pass(2);S.en=Math.min(100,S.en+15);S.hp=Math.min(100,S.hp+10);S.xp+=15;toast("The choir sang well. You feel peaceful.")})],["Give an offering, Le 10",()=>{if(pay(10)){S.xp+=5;toast("God bless you.")}}]])
 :panel("Mosque","“As-salamu alaykum.” You leave your shoes at the door.",[["Join the prayers",once("prayed",()=>{pass(1);S.en=Math.min(100,S.en+15);S.hp=Math.min(100,S.hp+10);S.xp+=15;toast("You feel peaceful.")})],["Give to the poor, Le 10",()=>{if(pay(10)){S.xp+=5;toast("May your kindness return to you.")}}]]);
const homeMenu=()=>panel("Your house","Rent is Le 400 every 7 days.",[["Sleep",()=>{S.en=100;S.hp=100;S.day++;S.hour=7;toast("Good morning! Day "+S.day);advance(4)}],["Cook a meal, Le 30",()=>{if(pay(30)){S.en=Math.min(100,S.en+40);pass(1);toast("Sweet food! +40 energy");advance(2)}}],["Watch TV",()=>{pass(1);S.en=Math.min(100,S.en+10);toast("Good match today!")}],["Stop renting",()=>{S.rented=false;toast("You gave back the key.")}]]);
Object.assign(ACTIONS,{church:()=>enter("church"),mosque:()=>enter("mosque"),
 rental:()=>S.rented?enter("myhome"):panel("House for Rent","A house of your own: bed, kitchen and television. Le 400 every 7 days.",[["Rent it, Le 400",()=>{if(!pay(400))return;S.rented=S.room=true;S.rentDay=S.day+7;advance(3);toast("The key is yours!");enter("myhome")}]]),
 fuel:()=>panel("Fuel Station","Your okada or poda-poda tank: "+Math.round(S.fuel)+"%",[["Fill the tank, Le 60",()=>{if(S.fuel>95)return toast("The tank is full.");if(pay(60)){S.fuel=100;toast("Tank full.")}}],["Buy a cold drink, Le 15",()=>{if(pay(15)){S.en=Math.min(100,S.en+10);toast("+10 energy")}}],["Work as a pump attendant",()=>{if(tired(20))return;S.en-=20;pass(4);S.money+=180;toast("Shift done. +Le 180")}]])});
const enCity=extraNear;
extraNear=p=>{const r=rooms[inside];if(r&&p.z>=-r.d/2+2){if(inside==="church")return {label:"Pray",fn:()=>prayer("church")};if(inside==="mosque")return {label:"Pray",fn:()=>prayer("mosque")};if(inside==="myhome")return {label:"Use your house",fn:homeMenu}}return enCity(p)};

// ---- wider streets: move the buildings back and pave the space ----
function widen(){const shift=c=>{const x=c.position.x;if(x<-4.1&&x>-100)c.position.x-=4;else if(x>24.8&&x<100)c.position.x+=4};
 for(const g of [scene,...Object.values(chunks)])for(const c of g.children)if(c.isMesh&&c!==fball&&c!==dome)shift(c);
 for(const q of PLACES){if(q.x<0)q.x-=4;else if(q.x>20)q.x+=4}
 const slabs=[paving(1,4),paving(1,4)];for(let z=60;z>-820;z-=40)at(z,()=>{box(4,.2,40,slabs[0],-6,0,z-5);box(4,.2,40,slabs[1],27,0,z-5)});
 OUTDOORS.x0=-7.9;OUTDOORS.x1=28.5;if(!inside)Object.assign(BOUNDS,OUTDOORS)}

// ---- engines, horns and brakes ----
let eng=null;
function engine(){if(eng||!ac)return;const a=ac.createOscillator(),b=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),depth=ac.createGain();
 a.type="sawtooth";b.type="square";f.type="lowpass";f.frequency.value=420;g.gain.value=0;lfo.frequency.value=22;depth.gain.value=9;lfo.connect(depth);depth.connect(a.frequency);depth.connect(b.frequency);a.connect(f);b.connect(f);f.connect(g);g.connect(master);a.start();b.start();lfo.start();eng={a,b,f,g,lfo}}
function revs(hz,vol){if(!eng)return;const t=ac.currentTime;eng.a.frequency.setTargetAtTime(hz,t,.12);eng.b.frequency.setTargetAtTime(hz/2,t,.12);eng.lfo.frequency.setTargetAtTime(14+hz/5,t,.2);eng.f.frequency.setTargetAtTime(240+hz*4,t,.1);eng.g.gain.setTargetAtTime(S.sound?vol:0,t,.15)}
const horn=()=>{for(const w of [0,.28]){tone(415,.18,"square",.09,w);tone(523,.18,"square",.07,w)}};
function screech(){if(!ac||!S.sound)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type="sawtooth";o.frequency.setValueAtTime(2400,t);o.frequency.exponentialRampToValueAtTime(900,t+.7);g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+.7);o.connect(g);g.connect(master);o.start(t);o.stop(t+.75)}

// ---- your own songs and your own Krio conductor, kept on this phone only ----
const store=(mode,fn)=>new Promise(done=>{try{const open=indexedDB.open("salone-radio",1);open.onupgradeneeded=()=>open.result.createObjectStore("files");open.onerror=()=>done(null);
 open.onsuccess=()=>{const tx=open.result.transaction("files",mode),r=fn(tx.objectStore("files"));tx.oncomplete=()=>done(r&&r.result);tx.onerror=()=>done(null)}}catch(e){done(null)}});
let songs=[],voices={};const radio=new Audio();
async function loadRadio(){songs=(await store("readonly",s=>s.get("songs")))||[];voices=(await store("readonly",s=>s.get("voices")))||{}}
loadRadio();
const playSong=()=>{if(!songs.length||!S.sound)return;radio.src=URL.createObjectURL(pick(songs));radio.volume=.8;radio.play().catch(()=>{});if(musicGain)musicGain.gain.value=0};
const stopSong=()=>{if(!radio.paused)radio.pause();if(musicGain)musicGain.gain.value=1};
radio.onended=playSong;
function addSongs(){const i=document.createElement("input");i.type="file";i.accept="audio/*";i.multiple=true;i.onchange=async()=>{songs=[...songs,...i.files].slice(-8);await store("readwrite",s=>s.put(songs,"songs"));toast(songs.length+" song(s) in your car radio.")};i.click()}
const LINES=[["come","“Una kam, lɛ wi go!”"],["drop","“Udat de drɔp?”"],["toll","“Tɔl gɛt! Drayva, pe am.”"],["reach","“Wi dɔn rich!”"]];
let recorder=null;
async function record(key){if(recorder){recorder.stop();return}try{const stream=await navigator.mediaDevices.getUserMedia({audio:true}),parts=[];recorder=new MediaRecorder(stream);recorder.ondataavailable=e=>parts.push(e.data);
 recorder.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());voices[key]=new Blob(parts,{type:recorder.mimeType});recorder=null;await store("readwrite",s=>s.put(voices,"voices"));toast("Saved your voice.")};recorder.start();toast("Recording… tap the same line again to stop.");setTimeout(()=>recorder&&recorder.state==="recording"&&recorder.stop(),6000)}catch(e){recorder=null;toast("The microphone is not allowed.")}}
const playVoice=key=>{if(!voices[key])return false;if(S.sound){const a=new Audio(URL.createObjectURL(voices[key]));a.play().catch(()=>{})}return true};
const settingsCity=VIEWS.settings;
VIEWS.settings=b=>{line(b,"Car radio: "+songs.length+" of your songs. They play when you ride and stay on this phone.");act(b,"🎵 Add songs from your phone",addSongs);if(songs.length)act(b,"Remove my songs",()=>{songs=[];store("readwrite",s=>s.put([],"songs"));stopSong()});
 line(b,"Conductor voice: record a real Krio speaker. Tap to start, tap again to stop.");for(const [k,t] of LINES)act(b,(voices[k]?"✔ ":"🎙 ")+t,()=>record(k));settingsCity(b)};

// ---- every frame ----
const frameCity=extraFrame;let gas=false,currentTrip=()=>null;
extraFrame=(dt,p)=>{frameCity(dt,p);engine();
 const trip=typeof rideCam==="function"?currentTrip():null; // ride.js may still be loading
 if(riding()){if(!paused&&!trip){S.fuel=Math.max(0,S.fuel-dt*(move.x||move.y||keys.KeyW?.6:.05))}if(S.fuel<=0){wade=.35;if(!gas){gas=true;toast("No fuel! Go to the Fuel Station.")}}else gas=false}
 if(trip){const base={poda:48,taxi:70,keke:105,okada:120,boat:36}[trip.kind];revs(base+trip.speed*(trip.kind==="boat"?2:7),.07)}
 else if(riding()){const moving=Math.hypot(move.x,move.y)>.1||keys.KeyW;revs((S.van?48:120)+(moving?(running?95:55):0),moving?.07:.035)}
 else{let near=30;if(!inside)for(const c of cars)near=Math.min(near,Math.hypot(p.x-c.g.position.x,p.z-c.g.position.z));revs(55+(30-near)*2,paused?0:Math.max(0,1-near/18)*.06)}};
