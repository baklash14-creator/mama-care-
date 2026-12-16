// Rides you can watch (poda-poda, taxi, ferry), the calling conductor, and a nicer street.
"use strict";
if(S.music===undefined)S.music=true;

// ---- an open vehicle so you can see who is inside ----
const sign=(t,w,h,x,y,z,ry,g,bg="#fdd835",fg="#111")=>plane(w,h,textTex([t],bg,fg,512,Math.round(512*h/w)),x,y,z,ry,g);
const skins=[0x6b4330,0x7a4f37,0x55301f];
function sit(q){const u=q.userData;for(const i of [0,1]){u.leg[i].rotation.x=-1.45;u.knee[i].rotation.x=1.45;u.arm[i].rotation.x=-.45;u.elbow[i].rotation.x=-.7}}
function passenger(g,x,z,ry){const q=person(pick([0xc62828,0x6a1b9a,0x00897b,0xef6c00,0x1565c0,0xfdd835]),pick([0x24385e,0x333333,0x5d4037]),pick(skins));g.add(q);q.position.set(x,.2,z);q.rotation.y=ry||0;sit(q);return q}
function twoThree(kind){const g=new THREE.Group(),keke=kind==="keke",l=keke?1.2:.9;
 if(keke){const c=paint(0xfdd835);box(1.5,.16,2.4,0x333333,0,.55,0,g);box(1.5,.6,.08,c,0,.9,-l,g);for(const x of [-.74,.74]){box(.06,.55,1,c,x,.9,-.7,g);box(.07,1.5,.07,0x333333,x,1.9,-l,g);box(.07,1.5,.07,0x333333,x,1.9,.6,g)}box(1.6,.12,2.2,c,0,2.66,-.25,g);box(.9,.5,.1,c,0,.95,1.2,g);box(1.2,.12,.55,0x6d4c41,0,1.02,-.65,g);
  for(const [x,z] of [[-.75,-.8],[.75,-.8],[0,1.05]])mesh(tyre,0x141414,x,.42,z,g).rotation.z=Math.PI/2}
 else{for(const z of [-.75,.75])mesh(new THREE.TorusGeometry(.36,.1,10,20),0x141414,0,.45,z,g).rotation.y=Math.PI/2;box(.32,.34,1.3,paint(0xc62828),0,.78,0,g);box(.34,.12,.9,0x151515,0,1.02,-.25,g);box(.8,.08,.08,0x222222,0,1.3,.6,g);box(.2,.18,.12,0xfff6c4,0,1.02,.84,g)}
 scene.add(g);return {g,l,rows:[],bus:false}}
function openRide(kind){if(kind==="keke"||kind==="okada")return twoThree(kind);const g=new THREE.Group(),bus=kind==="poda",L=bus?5.8:4.4,l=L/2,body=paint(bus?0x1b8f4d:0x1e56c9),trim=paint(0xf5f5f5);
 box(2.3,.18,L,0x3b3f45,0,.6,0,g);
 for(const x of [-1.14,1.14]){box(.1,.62,L,body,x,.98,0,g);box(.12,.1,L,trim,x,1.33,0,g);for(const z of [-l,-l/3,l/3,l-.05])box(.09,1.45,.09,trim,x,2,z,g)}
 box(2.3,.62,.1,body,0,.98,-l,g);box(2.3,.75,.5,body,0,1.02,l+.2,g);box(2.45,.14,L+.3,trim,0,2.77,0,g);box(2.1,.1,.08,glass,0,1.9,l+.02,g);
 for(const x of [-1.05,1.05])for(const z of [-l+.9,l-.7]){mesh(tyre,0x141414,x,.42,z,g).rotation.z=Math.PI/2;mesh(hub,0xb8bcc2,x,.42,z,g).rotation.z=Math.PI/2}
 for(const x of [-.75,.75]){box(.35,.2,.08,0xfff6c4,x,1.05,l+.47,g);box(.3,.2,.08,0xc62828,x,1,-l-.08,g)}
 const rows=bus?[-1.8,-.5,.8]:[-1,.1];for(const z of rows)for(const x of [-.65,.65]){box(.8,.12,.55,0x6d4c41,x,1.02,z,g);box(.8,.7,.1,0x6d4c41,x,1.4,z-.32,g)}
 box(.8,.12,.55,0x6d4c41,.6,1.02,l-.75,g);mesh(new THREE.TorusGeometry(.22,.035,6,16),0x141414,.6,1.55,l-.3,g).rotation.x=-.4;
 if(bus){sign("SALONE NA WI YON",3.6,.34,1.21,.95,0,Math.PI/2,g,"#f5f5f5","#1b8f4d");sign("SALONE NA WI YON",3.6,.34,-1.21,.95,0,-Math.PI/2,g,"#f5f5f5","#1b8f4d")}
 else{box(.8,.26,.35,0xfdd835,0,3,0,g);sign("TAXI",.7,.22,0,3,.19,0,g);sign("TAXI",.7,.22,0,3,-.19,Math.PI,g)}
 scene.add(g);return {g,l,rows,bus}}
function boardText(v,text){if(v.board)for(const b of v.board)v.g.remove(b);v.board=[1,-1].map(s=>sign(text.toUpperCase(),2.6,.42,s*1.24,2.98,0,s*Math.PI/2,v.g));v.board.push(sign(text.toUpperCase(),2,.42,0,2.98,v.l+.16,0,v.g))}
function dispose(v){scene.remove(v.g)}

// ---- voice and speech bubble ----
const bubble=document.createElement("div");bubble.id="say";bubble.hidden=true;document.body.append(bubble);
const skip=document.createElement("div");skip.id="tripbar";skip.hidden=true;skip.innerHTML='<button type="button">View</button><button type="button">Brake · get off</button><button type="button">Skip</button>';document.body.append(skip);
let sayT=null;
function say(who,text,key){bubble.textContent=who+": “"+text+"”";bubble.hidden=false;clearTimeout(sayT);sayT=setTimeout(()=>bubble.hidden=true,3200);
 if(key&&playVoice(key))return;
 if(!S.sound||!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/ɛ/g,"e").replace(/ɔ/g,"o").replace(/ŋ/g,"ng"));u.lang="en-GB";u.rate=1.1;u.pitch=who==="Conductor"?1.15:.95;
 if(musicGain){musicGain.gain.value=.25;u.onend=u.onerror=()=>musicGain.gain.value=1}speechSynthesis.speak(u)}

const you=document.createElement("div");you.id="you";you.hidden=true;you.textContent="YOU ▼";document.body.append(you);

// ---- taking a ride ----
const LANDMARKS=[[68,"Lumley"],[59,"Brookfields"],[30,"Guest House"],[-10,"Big Market"],[-38,"Cotton Tree"],[-66,"Congo Cross"],[-102,"Tower Hill"],[-130,"Police Headquarters"],[-176,"Abacha Street"],[-198,"Fourah Bay College"],[-232,"Kissy"],[-300,"Jui Bridge"],[-342,"Waterloo"]];
let trip=null,view=0;currentTrip=()=>trip;
function startTrip(t){trip=t;view=0;skip.hidden=false;document.body.classList.add("riding");running=false;$("#run").classList.remove("on")}
function drive(kind,x,z,name,hail){if(trip)return;if(inside)leaveRoom();const from=hero.position.z,dir=z<from?-1:1,lane=dir<0?16:10;
 if(Math.abs(z-from)<6){hero.position.set(x,.1,z);return toast("You are already there.")}
 const v=openRide(kind),who=kind==="poda"?"Conductor":"Driver",camSide=Math.sign(13-lane),small=kind==="keke"||kind==="okada",lx=small?0:camSide*dir*.65;
 if(kind==="poda"){boardText(v,name);const c=person(0xef6c00,0x333333,0x55301f);v.g.add(c);c.position.set(camSide*dir*1.42,.55,-v.l+.55);c.rotation.y=camSide*dir*Math.PI/2;v.conductor=c;
  passenger(v.g,-lx,-.5);passenger(v.g,-lx,.8);passenger(v.g,lx,-1.8);passenger(v.g,-lx,-1.8)}
 else if(!small)passenger(v.g,-lx,-1);
 const d=passenger(v.g,small?0:.6,kind==="okada"?.2:kind==="keke"?.45:v.l-.75);d.userData.arm[0].rotation.x=d.userData.arm[1].rotation.x=-1.2;
 startTrip({kind,v,who,dir,lane,camSide,lx,sz:kind==="okada"?-.4:kind==="keke"?-.65:.1,pos:hail?from-dir*26:from,from,come:!!hail,to:z,x,name,speed:0,last:from,said:0,hold:1.2,toll:false});
 if(hail){v.g.position.set(lane,0,trip.pos);v.g.rotation.y=dir>0?0:Math.PI;horn();toast("Here comes your "+(kind==="poda"?"poda-poda":kind)+"!")}else boarding()}
function boarding(){const t=trip;horn();playSong();say(t.who,t.kind==="poda"?t.name+"! "+t.name+"! Una kam, lɛ wi go!":"Ɔlrayt bɔs, "+t.name+". Lɛ wi go!","come")}
function brake(){const t=trip;if(!t||t.kind==="boat"||t.braking)return;if(t.come){endTrip();return}t.braking=true;screech();say(t.who,"Ɔlrayt, a de stɔp ya.")}
function ferry(toLungi){if(trip)return;const v={g:new THREE.Group(),l:4};const g=v.g;scene.add(g);
 box(5,.9,11,0xf5f5f5,0,.3,0,g);box(5.1,.3,11.1,0x0d3b7a,0,.15,0,g);box(4.8,.1,10.8,0x8a6a45,0,.8,0,g);for(const x of [-2.4,2.4]){box(.08,.08,10.8,0xdddddd,x,1.8,0,g);for(let z=-5.4;z<=5.4;z+=1.35)box(.08,1,.08,0xdddddd,x,1.3,z,g)}
 box(3,1.8,2.6,0xdfe6ee,0,1.75,-3.6,g);box(3.2,.2,2.8,0x0d3b7a,0,2.75,-3.6,g);box(.7,1.4,.7,0xc62828,0,3.5,-3.6,g);sign("KISSY ⇄ LUNGI",3,.4,0,2.3,-2.28,0,g);
 for(const x of [-1.6,1.6])for(const z of [-1,1.4])box(1,.3,.5,0x6d4c41,x,1,z,g);for(const [x,z] of [[-1.6,-1],[1.6,1.4],[-1.6,1.4]]){const q=passenger(g,x,z,0);q.position.y=.14}
 startTrip({kind:"boat",v,who:"Captain",dir:1,pos:-34,to:34,camSide:1,lx:.2,sz:2.4,speed:0,last:-34,said:0,hold:1,toLungi});
 horn();playSong();say("Captain",toLungi?"Lungi! Ol di rel, wi de krɔs di wata.":"Fritɔŋ! Wi de go bak.")}
function endTrip(){const t=trip;trip=null;you.hidden=true;skip.hidden=true;document.body.classList.remove("riding");dispose(t.v);for(const c of cars)c.g.visible=true;stopSong();
 if(t.kind==="boat"){hero.position.set(22.4,.1,-242);if(t.toLungi){enter("lungi");toast("You reached Lungi by ferry.")}else{leaveRoom();toast("Back in Freetown.")}}
 else{if(t.braking||t.come){if(!t.come)hero.position.set(t.lane<13?4:22,.1,t.pos);else hero.position.y=.1}else hero.position.set(t.x,.1,t.to);yaw=t.dir<0?Math.PI:0;hero.rotation.y=yaw;if(!t.come){pass(1);say(t.who,t.braking?"Na ya so.":t.name+"! Wi dɔn rich.",t.braking?null:"reach")}}
 save();hud()}
skip.children[0].onclick=()=>view=(view+1)%3;
skip.children[1].onclick=brake;
skip.children[2].onclick=()=>{if(trip){if(trip.kind!=="boat"&&(trip.pos-TOLL)*(trip.to-TOLL)<0)paidUntil=performance.now()+8000;endTrip()}};
function tripFrame(dt){const t=trip,now=performance.now();
 if(t.come){t.pos+=t.dir*Math.max(3,Math.min(14,Math.abs(t.from-t.pos)*1.5))*dt;t.v.g.position.set(t.lane,0,t.pos);t.speed=8;if((t.from-t.pos)*t.dir<=.2){t.pos=t.from;t.come=false;screech();boarding()}return}
 if(t.braking){t.speed=Math.max(0,t.speed-dt*22);t.hold=0;t.pos+=t.dir*t.speed*dt;t.v.g.position.z=t.pos;hero.position.set(t.lane+t.lx*t.dir,.2,t.pos+t.sz*t.dir);sit(hero);if(t.speed<=0)endTrip();return}
 if(t.hold>0){t.hold-=dt;t.speed=0}else t.speed=Math.min(t.kind==="boat"?7:15,t.speed+dt*9,Math.abs(t.to-t.pos)*1.6+2);
 const old=t.pos;t.pos+=t.dir*t.speed*dt;
 if(t.kind!=="boat"){if(!t.toll&&(old-(TOLL-t.dir*5))*(t.pos-(TOLL-t.dir*5))<=0){t.toll=true;t.hold=2.2;paidUntil=now+9000;say(t.who,"Tɔl gɛt! Drayva dɔn pe, opin di gɛt.","toll")}
  if(now-t.said>2600)for(const [z,n] of LANDMARKS)if((old-z)*(t.pos-z)<0&&n!==t.name&&Math.abs(t.to-z)>12){t.said=now;say(t.who,n+"! Udat de drɔp?","drop");break}}
 if((t.to-t.pos)*t.dir<=0){t.pos=t.to;return endTrip()}
 const g=t.v.g;
 if(t.kind==="boat"){g.position.set(800,.1+Math.sin(now/600)*.08,t.pos);g.rotation.z=Math.sin(now/900)*.012;hero.position.set(800+t.lx,g.position.y+.8,t.pos+t.sz);hero.rotation.y=Math.PI/2;walk(hero,dt,0);hero.position.y=g.position.y+.8}
 else{g.position.set(t.lane,Math.abs(Math.sin(now/110))*.02*(t.speed>1),t.pos);g.rotation.y=t.dir>0?0:Math.PI;hero.position.set(t.lane+t.lx*t.dir,.2,t.pos+t.sz*t.dir);hero.rotation.y=g.rotation.y;sit(hero);
  if(t.v.conductor){const u=t.v.conductor.userData;u.arm[0].rotation.x=-2.3+Math.sin(now/180)*.5;u.elbow[0].rotation.x=-.5}
  for(const c of cars)c.g.visible=!(Math.abs(c.g.position.x-t.lane)<2&&Math.abs(c.g.position.z-t.pos)<9)}
 hero.visible=true}

// ---- your own poda-poda job: you sit at the wheel ----
const mine=openRide("poda");boardText(mine,"Poda-poda");mine.g.visible=false;const fareRider=passenger(mine.g,-.65,.8);
const frame1=extraFrame;
extraFrame=(dt,p)=>{frame1(dt,p);crossing.visible=!!trip&&trip.kind==="boat";
 const own=!trip&&!inside&&riding()&&S.van;mine.g.visible=own;
 if(own){van.visible=false;hero.visible=true;sit(hero);hero.position.y=.2;const h=hero.rotation.y,sx=.6,sz=mine.l-.75;mine.g.position.set(p.x-sx*Math.cos(h)-sz*Math.sin(h),0,p.z+sx*Math.sin(h)-sz*Math.cos(h));mine.g.rotation.y=h;fareRider.visible=!!(S.ride&&S.ride.on)}
 if(trip)tripFrame(dt)};
function rideCam(){const p=hero.position;
 if(trip&&!trip.come){const t=trip,d=t.dir;
  if(t.kind==="boat"){const a=[[9,4,5],[2,5,-12],[7,9,9]][view];cam.position.set(800+a[0],a[1],t.pos+a[2]);cam.lookAt(800,1.8,t.pos)}
  else if(view===0){cam.position.set(t.lane+t.camSide*8.2,3.1,t.pos+d*4.6);cam.lookAt(t.lane+t.lx*d*.6,1.7,t.pos-d*.1)}
  else if(view===1){cam.position.set(t.lane+t.camSide*1.5,4.6,t.pos-d*10);cam.lookAt(t.lane,1.8,t.pos+d*3)}
  else{cam.position.set(t.lane+t.camSide*3.6,4.4,t.pos+d*6.6);cam.lookAt(t.lane,1.7,t.pos-d*.3)}
  if(!bubble.hidden&&t.v.conductor){const q=new THREE.Vector3();t.v.conductor.getWorldPosition(q);q.y+=2.7;q.project(cam);bubble.style.top=Math.max(22,Math.min(46,(1-q.y)*50))+"%"}
  cam.updateMatrixWorld();const m=hero.position.clone();m.y+=2.45;m.project(cam);you.hidden=m.z>1;you.style.left=(m.x+1)*50+"%";you.style.top=(1-m.y)*50+"%";
  return true}
 if(riding()&&S.van&&!inside){cam.position.set(p.x-Math.sin(yaw)*7.8,2.75,p.z-Math.cos(yaw)*7.8);cam.lookAt(p.x,1.8,p.z);return true}
 return false}

// ---- start rides from everywhere ----
function taxiTo(q){const fare=20+((hero.position.z-TOLL)*(q.z-TOLL)<0?10:0);if(trip)return;if(Math.abs(q.z-hero.position.z)<6)return toast("You are already there.");if(!pay(fare))return;drive("taxi",q.x+2,q.z,q.name)}
const taxiMenu=()=>{if(!trip)panel("Take a taxi","The fare is Le 20, plus Le 10 if you pass the toll gate.",PLACES.map(q=>[q.name,()=>taxiTo(q)]))};
const KINDS=[["keke","Keke",10],["taxi","Taxi",20],["okada","Okada",15],["poda","Poda-poda",5]];
function hailMenu(){if(trip)return;if(inside&&!ZONES[inside])return toast("Go outside first.");if(inside)return taxiMenu();
 panel("Stop a ride","Wave one down on the road. Which one?",KINDS.map(([k,n,fare])=>[n+" · Le "+fare,()=>panel(n+": where to?","Fare Le "+fare+", plus Le 10 past the toll gate.",PLACES.map(q=>[q.name,()=>{const c=fare+((hero.position.z-TOLL)*(q.z-TOLL)<0?10:0);if(trip)return;if(Math.abs(q.z-hero.position.z)<6)return toast("You are already there.");if(!pay(c))return;drive(k,q.x+2,q.z,q.name,true)}]))]))}
$("#ride").textContent="Ride";$("#ride").onclick=hailMenu;VIEWS.ride=b=>{line(b,"Fare: Le 20 (+ Le 10 past the toll gate)");for(const q of PLACES)act(b,q.name,leave(()=>taxiTo(q)))};

// ---- the water crossing ----
const crossing=new THREE.Group();crossing.position.set(800,0,0);scene.add(crossing);box(260,.2,200,water,0,-.1,0,crossing);
for(const [z,c] of [[-62,0x3f7d45],[62,0x6f8f48]]){box(90,1.2,18,0xe8cf9a,0,.2,z,crossing);for(let i=0;i<16;i++){const x=rnd(-40,40);box(rnd(2,4),rnd(2,4),3,pick([0xffffff,0xf4e3b2,0xf7c9b6,0xb8d4ea]),x,2,z+rnd(-5,5),crossing)}
 for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.ConeGeometry(rnd(14,24),z<0?rnd(14,22):rnd(4,8),12),mat(c));m.position.set(-44+i*22,3,z+Math.sign(z)*16);crossing.add(m)}}

// ---- a fuller street: hills, trees, poles and wires, lamps, doors, balconies, kekes ----
const leafy=new THREE.SphereGeometry(1,10,8),hill=new THREE.ConeGeometry(1,1,12);
function tree(x,z){mesh(new THREE.CylinderGeometry(.18,.28,2.4,7),0x6e5538,x,1.2,z);for(let i=0;i<4;i++){const m=mesh(leafy,pick([0x2e7d32,0x388e3c,0x558b2f]),x+rnd(-.8,.8),rnd(2.8,3.8),z+rnd(-.8,.8));m.scale.setScalar(rnd(.9,1.4))}}
for(let z=80;z>-400;z-=40)for(const x of [-52,70])if(!nearSt(x<0?-1:1,z,27))at(z,()=>{const h=rnd(16,30),m=new THREE.Mesh(hill,mat(pick([0x3f7d45,0x4c8a4a,0x376b3e])));m.scale.set(rnd(20,28),h,rnd(24,34));m.position.set(x+Math.sign(x)*rnd(0,14),h/2-1,z);scene.add(m);for(let i=0;i<5;i++){const tz=z+rnd(-20,20);if(!nearSt(x<0?-1:1,tz,10))tree(x-Math.sign(x)*rnd(20,26),tz)}});
for(let z=70,i=0;z>-380;z-=16,i++){if(Math.abs(z-TOLL)<8||(z<-290&&z>-312)||Math.abs(z+66)<6)continue;at(z,()=>{
 box(.18,6.2,.18,0x5d4a37,6.6,3.1,z+3);box(1.2,.1,.1,0x5d4a37,6.6,5.9,z+3);for(const x of [6.15,7.05])box(.03,.03,16,0x222222,x,5.9,z-5);
 if(i%2){box(.12,4.6,.12,0x777d85,19.4,2.3,z);box(.9,.1,.1,0x777d85,19,4.6,z);box(.35,.18,.3,0xfff1b0,18.6,4.5,z)}
 if(i%3===0){box(.6,.8,.6,0x2e7d32,19.9,.6,z+4)}else if(i%3===1){box(.5,.1,1.8,0x8a5a33,20,.65,z+5);for(const o of [-.7,.7])box(.4,.5,.1,0x555555,20,.35,z+5+o)}})}
for(const q of PLACES){if(/Market/.test(q.name)||/beach/i.test(q.name)||q.z===-45)continue;const right=q.x>0,f=right?25.85:-4.9,s=right?-1:1;at(q.z,()=>{
 box(.16,2.3,1.3,0x4e342e,f+s*.02,1.25,q.z);for(const o of [-3.6,3.6]){box(.12,1.2,1.5,0x22384d,f+s*.02,1.7,q.z+o);box(.14,1.3,.12,0xf4f1ea,f+s*.05,1.7,q.z+o)}
 box(.9,.12,9,0xd7ccc8,f+s*.45,4.55,q.z);for(let o=-4.4;o<=4.4;o+=.8)box(.06,.7,.06,0x455a64,f+s*.85,4.95,q.z+o);box(.08,.08,9,0x455a64,f+s*.85,5.32,q.z);
 for(const o of [-5,5]){box(.6,.5,.6,0xa1543a,f+s*.8,.35,q.z+o);mesh(leafy,0x388e3c,f+s*.8,.9,q.z+o).scale.setScalar(.42)}})}
function keke(x,dir,z){const g=new THREE.Group(),c=paint(pick([0xfdd835,0xfdd835,0x1e88e5]));box(1.3,.5,2.2,c,0,.7,0,g);box(1.4,.12,2.1,c,0,2,-.1,g);for(const sx of [-.62,.62])for(const sz of [-1,.45])box(.07,1.2,.07,0x333333,sx,1.4,sz,g);box(1.1,.6,.1,c,0,1.2,1.05,g);box(1.2,.9,.08,0x222222,0,1.45,-1.05,g);
 for(const [wx,wz] of [[-.62,-.75],[.62,-.75],[0,.95]])mesh(tyre,0x141414,wx,.32,wz,g).scale.set(.75,.8,.75),g.children[g.children.length-1].rotation.z=Math.PI/2;
 const d=passenger(g,0,.35);d.position.y=-.1;d.scale.setScalar(.95);g.position.set(x,0,z);g.rotation.y=dir>0?0:Math.PI;scene.add(g);cars.push({g,dir,v:rnd(3.5,5)})}
for(let i=0;i<8;i++)keke(i%2?16:10,i%2?-1:1,40-i*52);

// ---- join still objects together so phones draw them quickly ----
function merge(parent){const moving=new Set([fball,arrow,dome]),sets=new Map();
 for(const m of [...parent.children]){if(!m.isMesh||moving.has(m)||!m.visible)continue;const key=m.material.uuid+m.castShadow+Math.round(m.position.z/40);(sets.get(key)||sets.set(key,[]).get(key)).push(m)}
 for(const list of sets.values()){if(list.length<2)continue;const parts={position:[],normal:[],uv:[]};
  for(const m of list){m.updateMatrix();const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);for(const k in parts)parts[k].push(g.attributes[k].array)}
  const out=new THREE.BufferGeometry();for(const [k,arrs] of Object.entries(parts)){const all=new Float32Array(arrs.reduce((n,a)=>n+a.length,0));let o=0;for(const a of arrs){all.set(a,o);o+=a.length}out.setAttribute(k,new THREE.BufferAttribute(all,k==="uv"?2:3))}
  const big=new THREE.Mesh(out,list[0].material);big.castShadow=list[0].castShadow;big.receiveShadow=true;parent.add(big);for(const m of list)parent.remove(m)}}
widen();merge(scene);for(const k in chunks)merge(chunks[k]);
