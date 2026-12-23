// Road accidents and ambulance, the cemetery, and running for president. All parties are made up.
"use strict";
for(const [k,v] of Object.entries({party:null,president:false,support:0,approval:60,campaign:{day:0,done:{}},asked:[],posters:0,laws:{},term:0,paidDay:0}))if(S[k]===undefined)S[k]=v;

// ---- accidents ----
let shield=4;
const siren=()=>{for(let i=0;i<8;i++)tone(i%2?660:880,.28,"square",.09,i*.3)};
const ambulance=(()=>{const g=new THREE.Group();box(2,1.5,3.2,0xffffff,0,1.35,-.4,g);box(2,1,1.2,0xffffff,0,1.1,1.75,g);box(1.8,.45,.08,glass,0,1.55,2.34,g);for(const x of [-1.02,1.02]){box(.04,.22,3.2,0xd32f2f,x,1.2,-.4,g);for(const z of [-1.4,1.6])mesh(tyre,0x141414,x,.42,z,g).rotation.z=Math.PI/2}box(.3,.2,.3,0xd32f2f,-.4,2.2,.3,g);box(.3,.2,.3,0x1565c0,.4,2.2,.3,g);scene.add(g);g.visible=false;return g})();
function accident(){shield=20;running=false;$("#run").classList.remove("on");const mode=riding()?(S.van?"van":"okada"):"walk";
 S.hp=Math.max(10,S.hp-(mode==="walk"?35:mode==="okada"?50:15));tone(70,.6,"sawtooth",.3);siren();
 ambulance.position.set(hero.position.x,0,hero.position.z+3.5);ambulance.rotation.y=Math.PI;ambulance.visible=true;
 if(mode!=="walk"){S.bike=0;S.ride=null;S.van=false}
 const free=S.president&&S.laws.clinic,bill=free?0:Math.min(100,S.money);
 panel("Accident!",[mode==="walk"?"A vehicle knocked you down.":mode==="okada"?"You crashed the okada.":"You crashed the poda-poda.","The ambulance is here. "+(bill?"The hospital bill is Le "+bill+".":"Treatment is free."),"Look both ways before you cross."],[]);
 const b=$("#panel").lastChild;b.textContent="Go to hospital";b.onclick=()=>{$("#sheet").hidden=true;paused=false;ambulance.visible=false;S.money-=bill;pass(3);if(inside)leaveRoom();hero.position.set(22.4,.1,7);enter("hospital");toast("See the doctor to get well.");save();hud()}}
const moved=new Map();
function checkAccident(dt,p){const fresh=[];
 for(const c of cars){const z=c.g.position.z,m=moved.get(c)||{z,f:99};if(z!==m.z){m.f=0;m.z=z}else m.f++;moved.set(c,m);if(m.f<=1&&c.g.visible)fresh.push(c)}
 if((shield-=dt)>0||paused||trip||inside)return;
 // only a car that was still moving when you stepped in front of it can hit you
 for(const c of fresh){const ahead=(p.z-c.g.position.z)*c.dir;if(Math.abs(p.x-c.g.position.x)<1.75&&ahead>0&&ahead<2.9)return accident()}}

// ---- the cemetery ----
PLACES.push({id:"cemetery",name:"Kissy Road Cemetery",z:-254,x:-7.4});
at(-254,()=>{box(2.6,.06,4,0xffd54a,-7.4,.13,-254);for(const o of [-6,-2.4,2.4,6])box(.5,o*o>9?1.6:3.6,o*o>9?7:.5,0xd7d2c4,-9,o*o>9?.8:1.8,-254+o+(o>0?1:-1)*(o*o>9?.8:0));
 box(.6,.7,5.4,0xd7d2c4,-9,3.6,-254);plane(5,.62,textTex(["KISSY ROAD CEMETERY"],"#37474f","#fff",768,96),-8.68,3.6,-254,Math.PI/2);
 for(let i=0;i<14;i++)box(.7,1,.18,0xbdbdbd,rnd(-17,-11),.5,-254+rnd(-7,7));for(const o of [-5,4])tree(-15,-254+o)});
const mourners=[];
room("cemetery",5,18,22,0x5f7f45,"REST IN PEACE",(g,w,d)=>{for(let r=0;r<5;r++)for(const x of [-6,-3,3,6]){const z=r*3.4-6;box(.9,1,.18,pick([0xbdbdbd,0xd7d2c4,0x9e9e9e]),x,.6,z,g);box(.9,.22,1.6,0x8d8275,x,.2,z-1,g);if((r+x)%2){box(.12,.6,.08,0xffffff,x,1.4,z,g);box(.4,.12,.08,0xffffff,x,1.5,z,g)}}
 for(let i=0;i<8;i++){const q=person(0xf5f5f5,pick([0x222222,0xeeeeee]),pick(skins));g.add(q);q.position.set(-2+i%4*1.3,.1,d/2-4-(i>3)*1.3);q.rotation.y=0;q.visible=false;mourners.push(q)}box(1,.6,2.2,0x5d4037,0,.5,d/2-2,g)});
ACTIONS.cemetery=()=>enter("cemetery");
function cemeteryMenu(){panel("Cemetery","A quiet place to remember people who have passed.",[["Lay flowers, Le 20",()=>{if(!pay(20))return;for(let i=0;i<5;i++)box(.18,.18,.18,pick([0xe53935,0xfdd835,0xffffff,0xec407a]),hero.position.x+rnd(-.5,.5),.2,hero.position.z+rnd(.6,1.2));S.xp+=5;toast("You laid flowers.")}],["Join a funeral",()=>{for(const q of mourners)q.visible=true;pass(2);S.xp+=10;toast("You stood with the family and prayed.");setTimeout(()=>mourners.forEach(q=>q.visible=false),30000)}]])}

// ---- your party ----
const PARTY_COLOURS=[["Gold","#e8a800"],["Purple","#6a1b9a"],["Teal","#00897b"],["Orange","#ef6c00"],["Blue","#1565c0"],["Pink","#c2185b"]];
const PROMISES=["Free school for every pikin","Good roads and clean drains","Jobs for the youth","Good hospitals for all"];
const RIVALS=["Unity Star Party","New Dawn Movement"];
const hex=c=>parseInt(c.slice(1),16),due=()=>S.party&&S.day>=S.term;
function createParty(){const draft={name:"",colour:PARTY_COLOURS[0][1],promise:PROMISES[0]};panel("Register your party",["Registration costs Le 1,000. The election comes 3 days later."],[]);
 const P=$("#panel"),close=P.lastChild,input=document.createElement("input");input.maxLength=28;input.placeholder="Party name";input.setAttribute("aria-label","Party name");input.oninput=()=>draft.name=input.value.trim();P.insertBefore(input,close);
 const chips=(title,key,list)=>{const h=el("p",title),row=el("div",undefined,"chips");for(const [label,value] of list){const b=el("button",label);b.type="button";if(draft[key]===value)b.classList.add("sel");b.onclick=()=>{draft[key]=value;[...row.children].forEach(c=>c.classList.toggle("sel",c===b))};row.append(b)}P.insertBefore(h,close);P.insertBefore(row,close)};
 chips("Party colour","colour",PARTY_COLOURS);chips("Your main promise","promise",PROMISES.map(x=>[x,x]));
 const ok=el("button","Register, Le 1,000");ok.type="button";ok.onclick=()=>{if(!draft.name)return toast("Give your party a name.");if(!pay(1000))return;S.party=draft;S.support=12;S.term=S.day+3;S.asked=[];S.posters=0;$("#sheet").hidden=true;paused=false;toast(draft.name+" is registered!");save();hud()};P.insertBefore(ok,close)}
const doneToday=k=>{if(S.campaign.day!==S.day)S.campaign={day:S.day,done:{}};return S.campaign.done[k]};
function campaign(k,cost,gain,fn){if(doneToday(k))return toast("You did that today. Do it again tomorrow.");if(!pay(cost))return;S.campaign.done[k]=true;S.support=Math.min(90,S.support+gain);S.xp+=20;fn()}

// posters along the road, in your colour
const posterGroup=new THREE.Group();scene.add(posterGroup);
function drawPosters(){while(posterGroup.children.length)posterGroup.remove(posterGroup.children[0]);if(!S.party||!S.posters)return;
 const m=textTex(["VOTE",S.party.name,S.president?"Your President":(S.name||"Your leader")],S.party.colour,"#fff",384,384);
 const gap=S.posters>2?18:S.posters>1?28:44;for(let z=66,i=0;z>-370;z-=gap,i++){const x=i%2?19.6:6.4;box(.1,2.2,.1,0x555555,x,1.1,z,posterGroup);for(const ry of [0,Math.PI])plane(1.6,1.6,m,x,2.9,z+(ry?-.02:.02),ry,posterGroup)}}
drawPosters();

// the rally: a crowd comes to hear you
let rallyTime=0;const crowd=[];
function rally(){if(inside)leaveRoom();if(!crowd.length)for(let i=0;i<14;i++){const q=person(hex(S.party.colour),pick([0x222222,0x24385e]),pick(skins));q.visible=false;crowd.push(q)}
 hero.position.set(3,.1,-22);hero.rotation.y=0;rallyTime=14;crowd.forEach((q,i)=>{const row=i/7|0;q.position.set(-2.4+(i%7)*1.35+row*.4,.1,-17.5+row*1.6);q.rotation.y=Math.PI;q.visible=true;q.traverse(m=>{if(m.geometry===chest||m.geometry===upper)m.material=mat(hex(S.party.colour))})});
 say(S.name||"You",S.party.promise+"! Vote "+S.party.name+"!");setTimeout(()=>rallyTime>0&&say("Crowd","We de with you! We de with you!"),4500);setTimeout(()=>rallyTime>0&&say(S.name||"You","Salone go better. Tenki!"),9000)}

// ---- the vote ----
function countVotes(){if(!S.party||!due())return;const mine=Math.round(Math.max(5,Math.min(88,(S.president?S.approval:S.support)+rnd(-5,5)))),a=Math.round((100-mine)*rnd(.45,.65)),b=100-mine-a;
 panel("Election day",["You cast your vote. Now they are counting…"],[]);const P=$("#panel"),close=P.lastChild;close.hidden=true;
 const areas=["Western Area","North West","North","East","South"],add=t=>P.insertBefore(el("p",t),close);
 areas.forEach((n,i)=>setTimeout(()=>{add(n+": counted ✔");tone(500+i*80,.15,"triangle",.2)},700*(i+1)));
 setTimeout(()=>{add(S.party.name+": "+mine+"%");add(RIVALS[0]+": "+a+"%");add(RIVALS[1]+": "+b+"%");
  let won=mine>=55;if(!won&&mine>a&&mine>b){const second=Math.round(mine+b*rnd(.3,.7)+rnd(-4,4));won=second>50;add("Nobody got 55%, so there is a run-off. You got "+second+"%.")}
  if(won){S.president=true;S.approval=Math.max(S.approval,60);S.term=S.day+15;S.paidDay=S.day;S.xp+=500;S.posters=Math.max(1,S.posters);add("🎉 You are the President of Sierra Leone in Salone Life!");sfx.goal()}
  else{S.president=false;S.laws={};S.support=Math.round(mine*.8);S.term=S.day+3;add("You did not win this time. Campaign again. Next election in 3 days.")}
  drawPosters();close.hidden=false;save();hud()},700*7)}
const enterSchool=ACTIONS.school;
ACTIONS.school=()=>due()?panel("Polling station","It is election day. Every vote counts.",[["Cast your vote",countVotes],["Go into the school",enterSchool]]):enterSchool();

// ---- being President ----
const LAWS=[["toll","Make the toll gate free"],["drains","Clean the drains (no more floods)"],["clinic","Free hospital treatment"],["lamps","Feed school children"]];
function cabinet(){panel("President's office",["Approval: "+Math.round(S.approval)+"%. Keep it above 55% to win again."],[
 ...LAWS.filter(([k])=>!S.laws[k]).map(([k,n])=>[n,()=>{if(S.laws.day===S.day)return toast("One decision a day, Your Excellency.");S.laws[k]=true;S.laws.day=S.day;S.approval=Math.min(92,S.approval+8);toast("It is now law. The people are happy.")}]),
 ["See the cabinet room",leave(()=>window.cabinetRoom&&cabinetRoom())],["Appoint cabinet ministers",()=>window.cabinetAppoint&&cabinetAppoint()],["Address the nation",()=>{if(doneToday("speech"))return toast("You spoke today.");S.campaign.done.speech=true;S.approval=Math.min(92,S.approval+3);say("President "+(S.name||""),"My people, we go build Salone together.")}],["Visit the State House",()=>toast("The guards salute you.")]])}
const enterState=ACTIONS.statehouse;ACTIONS.statehouse=()=>S.president?cabinet():enterState();
const guards=[0,1].map(()=>{const q=person(0x111111,0x111111,pick(skins));box(.2,.045,.03,0x111111,0,1.958,.142,q);q.visible=false;return q});

// ---- the Politics app ----
APPS.push(["politics","🗳️","Politics"]);
VIEWS.politics=b=>{if(!S.party){line(b,"Start your own party, campaign, and let the people vote. You could be President.");return act(b,"Register a party, Le 1,000",leave(createParty))}
 line(b,(S.president?"President "+(S.name||"")+" · ":"")+S.party.name);line(b,"Promise: "+S.party.promise);
 line(b,S.president?"Approval: "+Math.round(S.approval)+"% · Next election: day "+S.term:"Support: "+Math.round(S.support)+"% (win with 55%) · Election: day "+S.term);
 if(due()){line(b,"It is election day! Go to Salone School to vote.");return act(b,"Go to the polling station",leave(()=>{hero.position.set(22.4,.1,-19);ACTIONS.school()}))}
 if(S.president){line(b,"Make decisions at State House.");act(b,"Appoint cabinet ministers",leave(()=>window.cabinetAppoint()));act(b,"Go to State House",leave(()=>{hero.position.set(22.4,.1,-94);cabinet()}))}
 act(b,"Print posters, Le 300",()=>campaign("posters",300,6,()=>{S.posters++;drawPosters();toast("Your posters are up on the road.")}));
 act(b,"Speak on radio, Le 500",()=>campaign("radio",500,8,()=>toast("All Salone heard you.")));
 act(b,"Hold a rally, Le 800",()=>campaign("rally",800,12,()=>{closePhone();rally()}));
 act(b,"Clean the market with the people",()=>{if(tired(20))return;campaign("clean",0,5,()=>{S.en-=20;pass(2);toast("The traders thank you.")})});
 line(b,"Also greet people on the street and ask for their vote.")};
const meet1=meet;meet=f=>{meet1(f);if(!S.party||S.asked.includes(f.name))return;const P=$("#panel"),close=P.lastChild,ask=el("button","Ask for their vote");ask.type="button";
 ask.onclick=()=>{$("#sheet").hidden=true;paused=false;S.asked.push(f.name);const yes=Math.random()<.75;if(yes)S.support=Math.min(90,S.support+2);toast(f.name+(yes?": “I go vote for you!”":": “Make I think about am.”"));save();hud()};P.insertBefore(ask,close)};

// ---- every frame ----
const en3=extraNear;
extraNear=p=>{if(inside==="cemetery"&&p.z>=-rooms.cemetery.d/2+2)return {label:"Remember the dead",fn:cemeteryMenu};return en3(p)};
const frame3=extraFrame;
extraFrame=(dt,p)=>{frame3(dt,p);checkAccident(dt,p);
 if(S.president){if(S.laws.toll)paidUntil=performance.now()+1000;if(S.laws.drains){flood=0;wade=1}if(S.day>S.paidDay){S.money+=1000*(S.day-S.paidDay);S.paidDay=S.day;toast("President's salary paid.")}}
 guards.forEach((q,i)=>{q.visible=S.president&&!inside&&!trip&&!riding();if(!q.visible)return;const h=hero.rotation.y,s=i?1:-1,tx=p.x-Math.sin(h)*1.3+Math.cos(h)*s,tz=p.z-Math.cos(h)*1.3-Math.sin(h)*s,d=Math.hypot(tx-q.position.x,tz-q.position.z);
  if(d>10)q.position.set(tx,.1,tz);else{q.position.x+=(tx-q.position.x)*Math.min(1,dt*4);q.position.z+=(tz-q.position.z)*Math.min(1,dt*4)}q.rotation.y=h;walk(q,dt,d>.3?4:0)});
 if(rallyTime>0){rallyTime-=dt;const t=performance.now()/160;crowd.forEach((q,i)=>{q.userData.arm[0].rotation.x=-2.6+Math.sin(t+i)*.4;q.userData.arm[1].rotation.x=i%2?-2.6+Math.cos(t+i)*.4:0});if(rallyTime<=0){crowd.forEach(q=>q.visible=false);toast("The rally was a success!")}}};
const rideCam0=rideCam;rideCam=()=>{if(rallyTime>0){const p=hero.position;cam.position.set(p.x+2.5,4.6,p.z-6.5);cam.lookAt(p.x,1.4,p.z+3);return true}return rideCam0()};

Object.assign(KRIO,{"Remember the dead":"Mɛmba di wan dɛm we dɔn day","Politics":"Pɔlitiks"});
