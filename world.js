// The road east from town to Waterloo, Lungi across the water, street life, university and family.
"use strict";
for(const [k,v] of Object.entries({lectures:0,degree:false,family:null,baby:null}))if(S[k]===undefined)S[k]=v;

// ---- chunks: only draw what is near you ----
const chunks={};
function chunk(z){const k=Math.round(z/40);if(!chunks[k]){chunks[k]=new THREE.Group();chunks[k].userData.z=k*40;scene.add(chunks[k])}return chunks[k]}
function at(z,fn){const g=chunk(z),n=scene.children.length;fn();for(const c of scene.children.slice(n))g.add(c)}
const facades={},fac=c=>facades[c]||(facades[c]=facade(c)),roofs=[zinc(),zinc(),zinc()];
function house(x,z,w,h,d,c){(window.HOUSES||=[]).push({x,z,w,h,d});box(w,h,d,facade(c,w,h,d),x,h/2,z);box(w+.8,.3,d+.8,0x5d4a37,x,h+.15,z);roof(x,z,w,h,d,pick(roofs));NATURE.ledges(x,z,w,h,d);box(w+.1,.6,d+.1,0x6e6258,x,.3,z)}

// ---- the long road ----
const END=-1590,grass=surface("#6f8f48",["#5d7c3a","#88a35a","#8a7350"],2600,14,4,redEarth),tar=surface("#45474b",["#35373a","#5a5d62","#6b6b68"],3000,2,6),walkL=paving(3,10),walkR=paving(2,10);
for(let z=-95;z>END-30;z-=40)at(z,()=>{box(120,1,40,grass,0,-.57,z);box(12,.1,40,tar,13,.001,z);box(11,.2,40,walkL,1.5,0,z);box(6,.2,40,walkR,22,0,z)});
for(let z=-80;z>END;z-=8)at(z,()=>{box(.25,.02,3.5,0xf5f1d0,13,.07,z);for(const x of [7.1,18.9])box(.4,.25,4,0xf2c230,x,.1,z)});
const colours=["#e7e1d3","#b8d4ea","#f1d6a8","#f4e3b2","#f7c9b6","#d6efc7"];
for(let z=-82,i=0;z>-790;z-=14,i++){if(z<-286&&z>-314)continue;at(z,()=>{if(!nearSt(-1,z,11)&&!(z<-352||(z<-312&&z>-332)))house(-17,z,7,rnd(4,8),8,pick(colours));if(!(z<-222&&z>-260)&&!(z<-307&&z>-337)&&!nearSt(1,z-5,11))house(35,z-5,7,rnd(4,8),9,pick(colours));palm(i%2?6:24,z-7)})}

// ---- places with a name and a building ----
function place(id,name,z,right,sign,colour,h,build){const x=right?22.4:-3.4;PLACES.push({id,name,z,x});
 at(z,()=>{box(2.6,.06,4,0xffd54a,x,.13,z);house(right?30:-9.5,z,8,h,11,colour);plane(10,1.7,textTex([name],sign,"#fff"),right?25.9:-5.4,3.6,z,right?-Math.PI/2:Math.PI/2);if(build)build(right?25.4:-4.9,right?-1:1)})}
const flag=(x,z)=>{box(.1,5,.1,0xcccccc,x,2.5,z);[0x1eb53a,0xffffff,0x0072c6].forEach((c,i)=>box(.05,.3,1.4,c,x,4.8-i*.3,z+.75))};
const pillars=(x,side,z)=>{for(const o of [-4,-1.8,1.8,4])mesh(new THREE.CylinderGeometry(.22,.26,3,10),0xf7f4ea,x+side*.3,1.5,z+o)};
const gov=(z)=>(x,s)=>{pillars(x,s,z);flag(x+s*.5,z+5.2)};
place("education","Ministry of Education, New England",-76,false,"#0d3b7a","#e9e2cf",9,gov(-76));
place("statehouse","State House, Tower Hill",-94,true,"#14532d","#f4f1ea",10,gov(-94));
place("parliament","Parliament, Tower Hill",-112,false,"#14532d","#dcd3bd",9,gov(-112));
place("police","Police Headquarters",-130,true,"#0b2a5b","#9fb7d8",7,(x,s)=>flag(x,-124.8));
place("cbank","Bank of Sierra Leone",-148,false,"#3b2a86","#d8dde6",13,gov(-148));
place("rokel","Rokel Commercial Bank",-162,true,"#7a1f1f","#e8dccb",9);
place("fbc","Fourah Bay College",-198,true,"#5b2a86","#c98b6b",10,(x,s)=>pillars(x,s,-198));
place("maternity","Maternity Hospital (PCMH)",-218,false,"#b3261e","#dfeef2",8,(x)=>{box(.1,1.1,.3,0xd32f2f,x+.2,5.4,-218);box(.1,.3,1.1,0xd32f2f,x+.2,5.4,-218)});
// old town: offices to the west
place("youyi","Youyi Building, Brookfields",59,true,"#0d3b7a","#d9d2c0",11);
place("lodge","Presidential Lodge, Hill Station",72,true,"#14532d","#f4f1ea",7,(x,s)=>{gov(72)(x,s);for(let o=-5;o<=5;o+=1)box(.12,2,.12,0x222222,x-.9,1,72+o)});

// ---- people who stand or walk on the new road ----
const extras=[];
function body(shirt,trousers,x,z,opts={}){let g;at(z,()=>{g=person(shirt,trousers,pick([0x6b4330,0x7a4f37,0x55301f]))});g.position.set(x,.1,z);g.rotation.y=opts.ry??0;const e={g,z0:z,...opts};extras.push(e);return e}
function police(x,z,walks){const e=body(0x14275a,0x0b1430,x,z,{walk:walks?6:0,dir:1,ry:Math.PI/2,police:true});mesh(new THREE.CylinderGeometry(.25,.25,.14,12),0x0b1430,0,2.14,0,e.g)}
police(21,-124,true);police(3,-136,true);police(21,-88,false);police(21,78,false);police(2,-264,false);
const WARES=[["cold water",10,8],["groundnut cake",20,12],["bread and egg",40,22],["coconut",25,15]];
function hawker(x,z){const ware=pick(WARES),e=body(pick([0xc62828,0x6a1b9a,0x00897b,0xef6c00]),0x333333,x,z,{walk:9,dir:Math.random()<.5?1:-1,hawker:ware});
 mesh(new THREE.CylinderGeometry(.42,.34,.1,14),0x9aa3ad,0,2.33,0,e.g);for(let i=0;i<8;i++)box(.14,.14,.14,pick([0xe53935,0xfdd835,0x43a047,0x8a5a33,0xffffff]),rnd(-.25,.25),2.44,rnd(-.25,.25),e.g)}
for(const z of [36,-22,-52,-100,-155,-172,-184,-225,-258,-285,-335,-352])hawker(rnd(0,4),z);
function stall(x,z,right,kind){at(z,()=>umbrella(x,z));body(pick([0x1565c0,0xfdd835,0xc62828,0x2e7d32]),0x24385e,x+(right?1.3:-1.3),z,{ry:right?-Math.PI/2:Math.PI/2,trader:kind})}
function market(id,name,z,kind){PLACES.push({id,name,z,x:-3.4});at(z,()=>{plane(9,1.5,textTex([name],"#b3261e","#fff"),2,4.6,z+10,0);for(const x of [-2.4,6.4])box(.2,4.6,.2,0x8a6a45,x,2.3,z+10)});
 for(let o=-8;o<=8;o+=4){stall(-1.6,z+o,false,kind);stall(21.8,z+o,true,kind)}}
market("abacha","Abacha Street Market",-176,"abacha");market("waterloo","Waterloo Market",-342,"waterloo");
for(let i=0;i<14;i++)body(pick([0x222222,0xc62828,0x1565c0,0xfdd835,0xef6c00]),0x333333,rnd(-1,5),i<7?-176+rnd(-10,10):-342+rnd(-10,10),{walk:7,dir:i%2?1:-1});

// ---- poda-poda stops ----
const STOPS=[["Lumley",68],["Cotton Tree",-38],["Tower Hill",-102],["Abacha Street",-162],["Kissy",-232],["Jui",-288],["Waterloo",-330]];
for(const [n,z] of STOPS)at(z,()=>{for(const o of [-1.6,1.6])box(.12,2.6,.12,0x555555,5.9,1.3,z+o);box(1.6,.15,4,0x1b8f4d,5.6,2.65,z);box(.5,.12,2.8,0x8a5a33,6.1,.6,z);plane(3.2,.7,textTex(["PODA-PODA · "+n],"#fdd835","#111"),5,3.1,z,-Math.PI/2);plane(3.2,.7,textTex([n+" STOP"],"#fdd835","#111"),5.9,3.1,z+1.7,0)});

// ---- toll gate ----
const TOLL=-266;let paidUntil=0;const arms=[];
at(TOLL,()=>{for(const x of [-3.8,6.8,19.2,24.6])box(.4,4.6,.4,0xdddddd,x,2.3,TOLL);box(29,.5,3,0x0d3b7a,10.4,4.8,TOLL);plane(12,1.3,textTex(["TOLL GATE · PAY BEFORE YOU PASS"],"#fdd835","#111",1024,110),13,5.7,TOLL+1.6,0);plane(12,1.3,textTex(["TOLL GATE · PAY BEFORE YOU PASS"],"#fdd835","#111",1024,110),13,5.7,TOLL-1.6,Math.PI);
 for(const [x0,x1] of [[-3.6,6.8],[6.8,19.2],[19.2,24.4]]){const g=new THREE.Group();g.position.set(0,1.1,TOLL);scene.add(g);const n=Math.round((x1-x0)/1.4),w=(x1-x0)/n;for(let i=0;i<n;i++)box(w,.18,.18,i%2?0xffffff:0xd32f2f,x0+w*(i+.5),0,0,g);arms.push(g)}for(const x of [6.4,19.6])box(1.6,2.4,1.8,0xf0e2c4,x,1.2,TOLL-2.4)});
const gateOpen=()=>performance.now()<paidUntil;

// ---- rivers, bridges, ferry ----
const water=new THREE.MeshPhongMaterial({color:new THREE.Color("#1d7fb0").convertSRGBToLinear(),shininess:120,specular:0x88bbcc});
function bridge(z,w,name){at(z,()=>{box(120,.04,w,water,0,-.05,z);for(const x of [-4.1,25.1]){box(.2,.2,w+2,0xdddddd,x,1.2,z);for(let o=-w/2;o<=w/2;o+=2)box(.2,1.2,.2,0xdddddd,x,.6,z+o)}
 plane(7,1.3,textTex([name],"#116b3a","#fff"),24,3.2,z+w/2+1.5,0);box(.2,3,.2,0x888888,24,1.5,z+w/2+1.4)})}
bridge(-66,6,"CONGO CROSS BRIDGE");bridge(-300,18,"JUI BRIDGE");
const boat=new THREE.Group();at(-242,()=>{box(26,.05,34,water,42,-.02,-242);scene.add(boat);boat.position.set(42,.2,-250);box(5,1.2,11,0xf5f5f5,0,.6,0,boat);box(5.1,.4,11.1,0x0d3b7a,0,.3,0,boat);box(3.6,1.4,5,0xdfe6ee,0,1.9,0,boat);box(.8,1.6,.8,0xc62828,0,3,1,boat)});
place("ferry","Kissy Ferry Terminal",-242,true,"#0d6b8a","#cfe3f7",4);
at(-374,()=>{plane(14,2.4,textTex(["WATERLOO","Freetown is behind you"],"#116b3a","#fff",768,140),10,5,-374,0);for(const x of [3.5,16.5])box(.25,5,.25,0x888888,x,2.5,-374)});

// ---- animals crossing ----
const animals=[];
function animal(kind,z){const g=new THREE.Group(),K={goat:[.35,.45,.9,.55,0xd9cbb0],dog:[.3,.35,.75,.45,0x9a6a3a],cow:[.8,.9,1.7,.9,0x6b4a35],hen:[.22,.24,.35,.2,0xf2e8d5]}[kind],[w,h,l,leg,c]=K,legs=[];
 box(w,h,l,c,0,leg+h/2,0,g);box(w*.7,h*.65,w*.8,c,0,leg+h*1.15,l/2+w*.15,g);
 if(kind==="hen"){box(.06,.1,.12,0xd32f2f,0,leg+h*1.6,l/2,g);box(.06,.06,.1,0xfb8c00,0,leg+h*1.1,l/2+w*.65,g)}else for(const s of [-.3,.3])box(w*.12,h*.4,w*.12,kind==="cow"?0xeeeeee:0x3b2a20,s*w,leg+h*1.6,l/2,g);
 for(const x of [-w*.32,w*.32])for(const o of [-l*.36,l*.36]){const q=new THREE.Group();q.position.set(x,leg,o);box(w*.18,leg,w*.18,c,0,-leg/2,0,q);g.add(q);legs.push(q)}
 at(z,()=>scene.add(g));g.position.set(rnd(-2,23),.08,z);animals.push({g,legs,dir:Math.random()<.5?1:-1,v:kind==="cow"?.6:rnd(.8,1.8),wait:rnd(0,8),t:0,kind})}
[["goat",44],["dog",-2],["hen",22],["hen",23],["goat",-46],["dog",-117],["goat",-186],["hen",-190],["cow",-254],["cow",-258],["goat",-280],["dog",-318],["goat",-330],["hen",-336],["hen",-355],["cow",-362]].forEach(a=>animal(...a));

// ---- zones: university, maternity ward and Lungi airport ----
room("fbc",3,16,18,0xa9764a,"FOURAH BAY COLLEGE",(g,w,d)=>{box(9,2,.15,0x1f4d36,0,1.6,d/2-.4,g);for(let r=0;r<4;r++)for(const x of [-4.5,0,4.5]){box(3.4,.14,.8,0x8a5a33,x,.8,r*2.4-4,g);box(3.4,.3,.5,0x5d4037,x,.35,r*2.4-4.8,g)}});
room("maternity",4,14,16,0xe6f0f2,"MATERNITY WARD",(g)=>{for(const x of [-4.5,4.5])for(let j=0;j<3;j++){box(1.5,.55,2.4,0xffffff,x,.45,j*3.6-2,g);box(1.5,.15,.6,0xf6a5c0,x,.8,j*3.6-1.1,g);box(.8,.6,.6,0xbfe3f2,x*.66,.55,j*3.6-1.5,g)}});
const plane3=new THREE.Group();
{const id="lungi",cx=620,d=60,g=new THREE.Group();g.position.set(cx,0,0);scene.add(g);box(70,.2,d+8,0x6f8f48,0,-.02,0,g);box(8,.04,d+8,0x45474b,5,.1,0,g);for(let z=-30;z<30;z+=6)box(.3,.02,3,0xffffff,5,.14,z,g);
 house(cx-12,4,7,6,18,"#e7e1d3");plane(10,1.6,textTex(["LUNGI INTERNATIONAL AIRPORT"],"#0d3b7a","#fff",1024,160),-8.3,4.6,4,Math.PI/2,g);
 plane(5.4,1.2,textTex(["LUNGI AIRPORT"],"#0d3b7a","#fff",512,120),-2.6,3.6,-14,Math.PI,g);for(const x of [-4.9,-.3])box(.15,3,.15,0x888888,x,1.5,-13.9,g);box(.3,9,.3,0xcccccc,-20,4.5,26,g);box(3,2,3,0x2d4a63,-20,10,26,g);
 plane3.position.set(5,1.7,-14);g.add(plane3);const white=paint(0xf5f5f5);mesh(new THREE.CylinderGeometry(.9,.9,9,16),white,0,0,0,plane3).rotation.x=Math.PI/2;mesh(new THREE.SphereGeometry(.9,16,12),white,0,0,4.5,plane3);
 box(12,.16,2,white,0,-.2,.4,plane3);box(4.6,.14,1.1,white,0,.2,-4.2,plane3);box(.16,2.2,1.4,0x0072c6,0,1.6,-4.2,plane3);for(let z=-3;z<=3.6;z+=.8)box(1.84,.22,.3,glass,0,.25,z,plane3);box(1.82,.1,8.6,0x1eb53a,0,-.15,0,plane3);
 for(const [x,z] of [[-.8,-.5],[.8,-.5],[0,3.6]]){box(.12,.9,.12,0x555555,x,-1.1,z,plane3);mesh(tyre,0x141414,x,-1.45,z,plane3).rotation.z=Math.PI/2}
 rooms[id]={cx,d,B:{x0:cx-8,x1:cx+9,z0:-d/2+.4,z1:d/2-1}}}

// ---- what you can do ----
const spend=(cost,fn)=>()=>{if(pay(cost))fn()},work=(energy,hours,money,msg)=>()=>{if(tired(energy))return;S.en-=energy;pass(hours);S.money+=money;S.xp+=15;toast(msg+" +Le "+money)};
const openBank=()=>app("bank");
Object.assign(ACTIONS,{
 cbank:openBank,rokel:openBank,
 education:()=>panel("Ministry of Education","“Welcome. How can we help?”",[["Apply for a university grant",()=>{if(S.grant)return toast("You already got your grant.");if(!S.lectures)return toast("Attend a lecture at Fourah Bay College first.");S.grant=true;S.money+=500;toast("Grant approved! +Le 500")}],["Volunteer as a teacher",work(20,3,120,"The pupils clapped for you.")]]),
 statehouse:()=>panel("State House","The President's office on Tower Hill. Guards watch the gate.",[["Take the visitor tour",()=>{pass(1);S.xp+=15;toast("You saw the State House grounds.")}]]),
 parliament:()=>panel("Parliament","Members of Parliament meet here to make the laws.",[["Watch a sitting",()=>{pass(2);S.xp+=20;toast("“Order! Order!” said the Speaker.")}]]),
 police:()=>panel("Police Headquarters","“Good day. What is your matter?”",[["Report a problem",()=>toast("The officer wrote it down.")],["Work a patrol shift",work(30,4,320,"Patrol done.")]]),
 youyi:()=>panel("Youyi Building","Many government ministries have their offices here.",[["Work as an office clerk",work(25,4,250,"Files sorted.")]]),
 lodge:()=>panel("Presidential Lodge","The President's lodge at Hill Station. The guards do not let visitors in.",[["Take a photo from outside",()=>{S.xp+=5;toast("Nice photo!")}]]),
 fbc:()=>enter("fbc"),maternity:()=>enter("maternity"),
 ferry:()=>panel("Ferry to Lungi","The airport is across the water. The fare is Le 15.",[["Board the ferry",spend(15,()=>{pass(1);ferry(true)})]]),
 abacha:()=>toast("Walk up to a trader to buy or sell."),waterloo:()=>toast("Walk up to a trader to buy or sell.")});
const toll0=()=>panel("Toll gate","Pay Le 10 before you pass.",[["Pay Le 10",spend(10,()=>{paidUntil=performance.now()+20000;toast("Paid. The gate is open. Go through!")})]]);
const trade=kind=>kind==="waterloo"?panel("Waterloo trader","“Cheap price! Buy plenty.”  You have "+S.goods+" item(s).",[["Buy 10 items, Le 300",spend(300,()=>{S.goods+=10;toast("10 items bought. Sell them in town.")})],["Buy smoked fish, Le 40",spend(40,()=>{S.en=Math.min(100,S.en+25);toast("Sweet! +25 energy.")})]])
 :panel("Abacha Street trader","“What you bring today?”  You have "+S.goods+" item(s).",[["Sell all your items, Le 60 each",()=>{if(!S.goods)return toast("You have nothing to sell.");const m=S.goods*60;S.money+=m;S.goods=0;S.xp+=15;toast("Sold! +Le "+m)}],["Buy a second-hand shirt, Le 80",spend(80,()=>{S.shirt=pick([0xc62828,0x1565c0,0xfdd835,0x6a1b9a]);dress();toast("New shirt!")})]]);
const podapoda=here=>panel(here+" stop","The poda-poda fare is Le 5. Where to?",STOPS.filter(s=>s[0]!==here).map(([n,z])=>[n,spend(5,()=>drive("poda",4,z+1,n))]));
const babyName=()=>{panel("Your baby is born!","Congratulations! Give your baby a name. Clinic vaccine visits matter: bring the baby back here.",[]);const P=$("#panel"),done=P.lastChild,i=document.createElement("input");i.maxLength=16;i.placeholder="Baby's name";i.setAttribute("aria-label","Baby's name");i.oninput=()=>{S.baby.name=i.value.trim()||"Baby";save()};P.insertBefore(i,done);done.textContent="Done"};
function ward(){const f=S.family,who=S.woman?"You are":"Your partner is";
 if(S.baby){const due=S.baby.shots<3&&S.day>=S.baby.born+S.baby.shots*2;return panel("Maternity Hospital",S.baby.name+" · vaccine visits done: "+S.baby.shots+" of 3",due?[["Vaccinate the baby (free)",()=>{S.baby.shots++;S.xp+=30;pass(1);toast(S.baby.name+" got the vaccine. Well done!")}]]:[])}
 if(!f)return panel("Maternity Hospital","“Are you ready to start a family?” You need your own room first.",[["Start a family",()=>{if(!S.room)return toast("Rent a room first.");S.family={due:S.day+3,visits:0,last:0};toast(who+" expecting! Come for check-ups.")}]]);
 if(S.day>=f.due)return panel("Maternity Hospital","“It is time!” The midwives are ready.",[[S.woman?"Give birth":"Stay with your partner for the birth",()=>{pass(6);S.en=Math.max(10,S.en-30);S.family=null;S.baby={name:"Baby",born:S.day,shots:0};S.xp+=200;babyName()}]]);
 panel("Maternity Hospital",who+" expecting. The baby is due on day "+f.due+".",[["Antenatal check-up (free)",()=>{if(f.last===S.day)return toast("Already checked today.");f.last=S.day;f.visits++;S.xp+=20;pass(1);toast("Mother and baby are well.")}]])}
const en0=extraNear;
extraNear=p=>{
 if(inside){const r=rooms[inside];
  if(inside==="lungi"){if(p.z<-r.d/2+3)return {label:"Ferry back to Freetown",fn:()=>{if(pay(15)){pass(1);ferry(false)}}};
   return {label:"Airport",fn:()=>panel("Lungi Airport","Planes come and go all day.",[["Work as a porter",work(20,3,150,"Bags carried.")],["Fly away for a holiday, Le 2,000",spend(2000,()=>{S.day+=3;S.en=100;S.hp=100;S.xp+=150;toast("What a holiday! You are back after 3 days.")})]])}}
  if(p.z>=-r.d/2+2){if(inside==="maternity")return {label:"See the midwife",fn:ward};
   if(inside==="fbc"&&p.z>r.d/2-5)return {label:S.degree?"You have your degree":"Attend a lecture",fn:()=>S.degree?toast("Graduate! Bank shifts pay you Le 400 extra."):panel("Lecture hall","Lectures done: "+S.lectures+" of 5. Each costs Le 100, 3 hours and 25 energy.",[["Attend, Le 100",()=>{if(tired(25)||!pay(100))return;S.en-=25;pass(3);S.lectures++;S.xp+=30;if(S.lectures>=5){S.degree=true;sfx.done();toast("You graduated! Congratulations!")}else toast("Lecture done.")}]])}}
  return en0(p)}
 if(Math.abs(p.z-TOLL)<3&&!gateOpen())return {label:"Pay toll",fn:toll0};
 for(const [n,z] of STOPS)if(Math.hypot(p.x-5.4,p.z-z)<2.2)return {label:"Poda-poda stop",fn:()=>podapoda(n)};
 if(PLACES.some(q=>Math.hypot(p.x-q.x,p.z-q.z)<1.6))return null;
 for(const e of extras){const d=Math.hypot(p.x-e.g.position.x,p.z-e.g.position.z);if(d>2)continue;
  if(e.hawker){const [n,c,en]=e.hawker;return {label:"Buy "+n+", Le "+c,fn:()=>{if(pay(c)){S.en=Math.min(100,S.en+en);toast("Sweet! +"+en+" energy.")}}}}
  if(e.trader)return {label:"Talk to trader",fn:()=>trade(e.trader)};
  if(e.police)return {label:"Greet the officer",fn:()=>toast(riding()?"Officer: “Ride carefully and wear your helmet.”":"Officer: “Good day. Move safe.”")}}
 return null};

const toast1=toast;toast=m=>{if(S.degree&&/^Shift done/.test(m)){S.money+=400;m+=" Degree bonus +Le 400."}toast1(m)};

// ---- baby on your back, then walking beside you ----
const bundle=new THREE.Group();hero.add(bundle);mesh(new THREE.SphereGeometry(.24,12,10),0xef6c00,0,1.3,-.34,bundle).scale.set(1,1.2,.8);mesh(new THREE.SphereGeometry(.12,10,8),0x6b4330,0,1.66,-.33,bundle);
const child=person(0xfdd835,0x1565c0,0x6b4330);child.scale.setScalar(.5);

// ---- every frame ----
const frame0=extraFrame;let lastZ=hero.position.z;
extraFrame=(dt,p)=>{frame0(dt,p);
 // the closed toll gate stops you
 const open=gateOpen();if(!inside&&!open&&Math.abs(p.z-lastZ)<6&&(lastZ-(TOLL))*(p.z-(TOLL))<=0&&lastZ!==TOLL)p.z=TOLL+(lastZ>TOLL?.8:-.8);lastZ=p.z;
 const carNear=cars.some(c=>Math.abs(c.g.position.z-TOLL)<7);arms.forEach((a,i)=>a.position.y=open||(i===1&&carNear)?4.2:1.1);
 if(inside&&p.x<100){inside=null;Object.assign(BOUNDS,OUTDOORS)} // left a room by taxi
 for(const k in chunks)chunks[k].visible=!inside&&Math.abs(chunks[k].userData.z-p.z)<(light?80:110);
 const age=S.baby?S.day-S.baby.born:0;bundle.visible=!!S.baby&&age<5;child.visible=!!S.baby&&age>=5&&!riding();
 if(child.visible){const tx=p.x-1.1,tz=p.z+.4,d=Math.hypot(tx-child.position.x,tz-child.position.z);if(d>12)child.position.set(tx,.05,tz);else if(d>.3){child.position.x+=(tx-child.position.x)*Math.min(1,dt*3);child.position.z+=(tz-child.position.z)*Math.min(1,dt*3);child.rotation.y=Math.atan2(tx-child.position.x,tz-child.position.z)}const x=child.position.x,z=child.position.z;walk(child,dt,d>.3?3:0);child.position.set(x,child.position.y*.5,z)}
 boat.position.y=.2+Math.sin(performance.now()/700)*.08;
 if(inside==="lungi"){const t=(performance.now()/1000)%24;plane3.position.set(5,1.7+(t>16?(t-16)**2*.5:0),-14+(t>10?(t-10)**2*.45:0));plane3.rotation.x=t>16?-.22:0;plane3.visible=plane3.position.y<26}
 if(paused)return;
 for(const e of extras){if(!e.walk||!e.g.parent.visible)continue;e.g.position.z+=e.dir*dt*(e.police?.8:1.1);if(Math.abs(e.g.position.z-e.z0)>e.walk)e.dir=-Math.sign(e.g.position.z-e.z0);e.g.rotation.y=e.dir>0?0:Math.PI;walk(e.g,dt,1.8)}
 for(const a of animals){if(!a.g.parent.visible)continue;if(a.wait>0){a.wait-=dt;continue}a.g.position.x+=a.dir*a.v*dt;a.g.rotation.y=a.dir*Math.PI/2;a.t+=dt*a.v*8;a.legs.forEach((l,i)=>l.rotation.x=Math.sin(a.t+(i===1||i===2?Math.PI:0))*.5);
  if(a.g.position.x>24||a.g.position.x<-3){a.dir=-a.dir;a.g.position.x=Math.max(-3,Math.min(24,a.g.position.x));a.wait=rnd(3,10);a.legs.forEach(l=>l.rotation.x=0)}}};

Object.assign(KRIO,{"Pay toll":"Pe toll","Poda-poda stop":"Poda-poda stɔp","Talk to trader":"Tɔk to di trɛda","Greet the officer":"Grit di ɔfisa","See the midwife":"Si di nɔs","Attend a lecture":"Go na lɛkchɔ","Ferry back to Freetown":"Feri bak na Fritɔŋ","Airport":"Ɛapɔt"});
