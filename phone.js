// The in-game phone: a home screen of apps, each one acting on the game.
"use strict";
const DEF={bank:0,stall:0,log:[],role:"clerk",skills:[],house:false,shirt:0xffffff,notes:"",reward:0,quiz:0,lastDay:S.day,chats:{},lite:false};
for(const k in DEF)if(S[k]===undefined)S[k]=DEF[k];
const le=n=>"Le "+Math.round(n).toLocaleString("en-US");
const pay=cost=>{if(S.money<cost){toast("You need "+le(cost)+".");return false}S.money-=cost;return true};
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const APPS=[["bank","🏦","Bank"],["wallet","👛","Wallet"],["jobs","💼","Jobs"],["courses","🎓","Courses"],["messages","💬","Messages"],["contacts","👥","Friends"],
 ["ride","🚕","Taxi"],["okada","🏍️","Okada"],["food","🍛","Food"],["shop","🛍️","Shop"],["boutique","👕","Boutique"],["houses","🏠","Houses"],
 ["invest","📈","Invest"],["care","🏥","Clinic"],["rewards","🎁","Rewards"],["party","🎉","Party"],["camera","📷","Camera"],["notes","📝","Notes"],
 ["quiz","🧠","Quiz"],["news","📰","News"],["settings","⚙️","Settings"]];
const JOBS={clerk:{name:"Bank clerk",pay:300},teacher:{name:"Teacher",pay:450,skill:"Teaching"},tech:{name:"Computer technician",pay:650,skill:"Computer"}};
let photos=[],open_=null;

function closePhone(){$("#sheet").hidden=true;$("#panel").classList.remove("phone");paused=false;open_=null;save();hud()}
function screen(title,build){const P=$("#panel");P.innerHTML="";P.classList.add("phone");paused=true;$("#sheet").hidden=false;
 const bar=el("div",undefined,"bar2");bar.append(el("span",String(S.hour|0).padStart(2,"0")+":00 · Day "+S.day),el("span",le(S.money)));
 const body=el("div",undefined,"body"),nav=el("div",undefined,"pnav");
 const b1=el("button",title?"‹ Home":"Close phone");b1.type="button";b1.onclick=title?home:closePhone;nav.append(b1);
 if(title){const c=el("button","Close");c.type="button";c.onclick=closePhone;nav.append(c);body.append(el("h2",title))}
 build(body);P.append(bar,body,nav)}
function home(){open_=null;screen(null,body=>{body.append(el("p","Freetown, Sierra Leone","city"));const g=el("div",undefined,"apps");
 for(const [id,icon,name] of APPS){const b=el("button",undefined,"app");b.type="button";b.append(el("i",icon),el("span",name));b.onclick=()=>app(id);g.append(b)}body.append(g)})}
const line=(body,text)=>body.append(el("p",text));
// every action redraws the same app, so balances stay current
const act=(body,label,fn)=>{const b=el("button",label,"do");b.type="button";b.onclick=()=>{const id=open_;fn();save();hud();if(!$("#sheet").hidden&&open_===id&&id)app(id)};body.append(b)};
const leave=fn=>()=>{closePhone();fn()};

const VIEWS={
 bank(b){line(b,"In the bank: "+le(S.bank)+". It grows 2% each day.");line(b,"Cash in hand: "+le(S.money));
  act(b,"Save Le 100",()=>{if(pay(100))S.bank+=100});act(b,"Save all my cash",()=>{S.bank+=S.money;S.money=0});
  act(b,"Withdraw Le 100",()=>{if(S.bank<100)return toast("Not enough in the bank.");S.bank-=100;S.money+=100});act(b,"Withdraw everything",()=>{S.money+=Math.floor(S.bank);S.bank=0})},
 wallet(b){line(b,"Cash "+le(S.money)+" · Bank "+le(S.bank)+" · Stall "+le(S.stall));if(!S.log.length)line(b,"No money has moved yet.");for(const x of S.log.slice(0,20))line(b,"Day "+x.day+"  "+(x.d>0?"+":"−")+le(Math.abs(x.d))+(x.why?"  "+x.why:""))},
 jobs(b){line(b,"Your job: "+(S.job?JOBS[S.role].name+", "+le(JOBS[S.role].pay)+" a shift":"none yet"));
  for(const [k,j] of Object.entries(JOBS)){const ok=!j.skill||S.skills.includes(j.skill);act(b,(ok?"Apply: ":"Locked: ")+j.name+" ("+le(j.pay)+")",()=>{if(!ok)return toast("Take the "+j.skill+" course first.");S.job=true;S.role=k;toast("You are now a "+j.name+".");advance(0)})}
  if(S.job)act(b,"Work a shift (4 hours)",()=>{if(tired(30))return;S.en-=30;S.money+=JOBS[S.role].pay;S.xp+=20;pass(4);toast("Shift done: "+JOBS[S.role].name);advance(1)})},
 courses(b){for(const [name,cost] of [["Teaching",400],["Computer",800]]){if(S.skills.includes(name))line(b,"✔ "+name+" course passed");else act(b,name+" course, "+le(cost),()=>{if(tired(20)||!pay(cost))return;S.en-=20;pass(3);S.skills.push(name);S.xp+=60;toast("You passed "+name+"!")})}},
 messages(b){if(!S.friends.length)return line(b,"No friends yet. Greet people on the street.");
  for(const f of S.friends){line(b,f+": "+(S.chats[f]||"Kushe!"));act(b,"Say hello to "+f,()=>{S.chats[f]=pick(["How di body? I de fine.","Make we meet at Lumley.","Tenki for the message!","I de market now.","When you de throw party?"])})}},
 contacts(b){if(!S.friends.length)return line(b,"No friends yet.");for(const f of S.friends){const who=folk.find(x=>x.name===f);act(b,"Visit "+f,leave(()=>{if(!pay(20))return;hero.position.set(who.g.position.x+1,.1,who.g.position.z);who.stop=8;toast("You met "+f+".")}))}},
 ride(b){line(b,"Fare: Le 20");for(const p of PLACES)act(b,p.name,leave(()=>{if(!pay(20))return;hero.position.set(p.x+2,.1,p.z);pass(1);toast("Taxi to "+p.name)}))},
 okada(b){line(b,"Trips done: "+S.trips);if(riding()){line(b,"You are riding. Follow the arrow.");act(b,"Return the okada",()=>{S.bike=0;S.ride=null})}else act(b,"Rent for today, Le 100",leave(rentBike))},
 food(b){line(b,"Delivered to you anywhere. Energy "+Math.round(S.en));for(const [n,c,e,h] of [["Rice and cassava leaf",120,45,15],["Fish and bread",70,25,5],["Ginger drink",40,15,0]])act(b,n+", "+le(c),()=>{if(!pay(c))return;S.en=Math.min(100,S.en+e);S.hp=Math.min(100,S.hp+h);toast("Delivered: "+n);advance(2)})},
 shop(b){line(b,"Goods to sell: "+S.goods);act(b,"Buy 5 items, Le 200",()=>{if(pay(200)){S.goods+=5;toast("Stock bought")}});act(b,"Buy 15 items, Le 550",()=>{if(pay(550)){S.goods+=15;toast("Stock bought")}})},
 boutique(b){line(b,"Change your shirt, Le 150.");for(const [n,c] of [["White",0xffffff],["Green",0x1eb53a],["Blue",0x0072c6],["Black",0x222222],["Gold",0xf2b705],["Red",0xc62828]])act(b,n+(S.shirt===c?" ✔":""),()=>{if(S.shirt!==c&&pay(150)){S.shirt=c;dress();toast("New "+n.toLowerCase()+" shirt")}})},
 houses(b){line(b,"Home: "+(S.house?"your own house":S.room?"a room at Peace Guest House":"none"));
  if(!S.room&&!S.house)act(b,"Rent a room, Le 600",()=>{if(pay(600)){S.room=true;toast("Room rented");advance(3)}});
  if(!S.house)act(b,"Buy a house, Le 5,000",()=>{if(pay(5000)){S.house=S.room=true;S.xp+=200;toast("You own a house!")}});
  if(S.room)act(b,"Go home and sleep",leave(()=>{S.en=100;S.hp=100;S.day++;S.hour=7;toast("Good morning! Day "+S.day);advance(4)}))},
 invest(b){line(b,"Your market stall holds "+le(S.stall)+". Each day it can lose up to 10% or gain up to 20%.");
  act(b,"Put in Le 200",()=>{if(pay(200))S.stall+=200});act(b,"Take it all out",()=>{S.money+=Math.floor(S.stall);S.stall=0;toast("Money back from the stall")})},
 care(b){line(b,"Health "+Math.round(S.hp)+"%");act(b,"See a nurse, Le 80",()=>{if(S.hp>=100)return toast("You are healthy.");if(pay(80)){S.hp=100;pass(1);toast("You feel better")}})},
 rewards(b){if(S.reward===S.day)line(b,"Collected today. Come back tomorrow.");else act(b,"Collect Le 50",()=>{S.reward=S.day;S.money+=50;toast("Daily reward")})},
 party(b){line(b,"Friends: "+S.friends.length+". A party costs Le 1,000 and needs 3 friends.");act(b,"Throw a party",()=>{if(S.friends.length<3)return toast("Make 3 friends first.");if(!pay(1000))return;S.en=Math.max(0,S.en-20);S.xp+=100;pass(5);toast("What a party!");advance(7)})},
 camera(b){act(b,"Take a photo",()=>{renderer.render(scene,cam);photos.unshift(renderer.domElement.toDataURL("image/jpeg",.8));photos=photos.slice(0,4)});
  if(!photos.length)line(b,"Your photos show here until you close the game.");for(const src of photos){const i=el("img");i.src=src;i.alt="Photo from the game";const a=el("a","Save photo");a.href=src;a.download="salone-life.jpg";b.append(i,a)}},
 notes(b){const t=el("textarea");t.value=S.notes;t.maxLength=1000;t.placeholder="Write a note";t.setAttribute("aria-label","Note");t.oninput=()=>{S.notes=t.value;save()};b.append(t)},
 quiz(b){const Q=[["What is the capital of Sierra Leone?",["Freetown","Bo","Makeni"],0],["In which year did Sierra Leone gain independence?",["1957","1961","1971"],1],["What is the money of Sierra Leone called?",["Cedi","Naira","Leone"],2],["Which is the highest mountain?",["Bintumani","Kilimanjaro","Sugar Loaf"],0]];
  if(S.quiz===S.day)return line(b,"You played today. A new question comes tomorrow.");const [q,a,right]=Q[S.day%Q.length];line(b,q);a.forEach((x,i)=>act(b,x,()=>{S.quiz=S.day;if(i===right){S.money+=40;S.xp+=10;toast("Correct! +Le 40")}else toast("Not this time. It is "+a[right]+".")}))},
 news(b){line(b,"Day "+S.day+" in Salone");line(b,pick(["Traffic is heavy near Cotton Tree.","Lumley Beach football is on this evening.","Big Market has fresh goods today.","The sun will be hot. Drink water."]));line(b,"Your level: "+level()+" · Friends: "+S.friends.length+" · Goals: "+S.goals)},
 settings(b){act(b,S.lite?"Graphics: fast (tap for pretty)":"Graphics: pretty (tap for fast)",()=>{S.lite=!S.lite;graphics()});
  act(b,"Start a new life",()=>screen("Start again?",c=>{line(c,"This deletes your saved game.");act(c,"Yes, start again",()=>{S.gone=true;try{localStorage.removeItem(KEY)}catch(e){}location.reload()})}))}};
function app(id){open_=id;const [, ,name]=APPS.find(a=>a[0]===id);screen(name,VIEWS[id])}

function dress(){hero.traverse(m=>{if(m.geometry===chest||m.geometry===upper||(m.geometry===ball&&m.scale.x===.092&&m.scale.y===.092))m.material=mat(S.shirt)})}
function graphics(){sun.castShadow=!S.lite;renderer.setPixelRatio(S.lite?1:Math.min(devicePixelRatio,1.6));resize()}
// money history, and what happens when a new day starts
let lastMoney=S.money;
setInterval(()=>{if(S.money!==lastMoney){S.log.unshift({day:S.day,d:S.money-lastMoney,why:$("#toast").textContent.slice(0,40)});S.log=S.log.slice(0,30);lastMoney=S.money}
 while(S.lastDay<S.day){S.lastDay++;S.bank=Math.round(S.bank*1.02);S.stall=Math.round(S.stall*(.9+Math.random()*.3))}},500);
dress();if(S.lite)graphics();
$("#phone").onclick=home;
