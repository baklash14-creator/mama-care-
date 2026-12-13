// Login and character creation. Accounts live in this browser (localStorage); there is no server.
"use strict";
const $=s=>document.querySelector(s);
const USERS="sl:users",LEGACY="salonelife",SKINS=[0x3b2417,0x55301f,0x6b4330,0x8a5a3c,0xb07a52],SHIRTS=[0xffffff,0x1eb53a,0x0072c6,0x222222,0xf2b705,0xc62828];
const hex=n=>"#"+n.toString(16).padStart(6,"0");
const load=()=>{try{return JSON.parse(localStorage.getItem(USERS))||{}}catch(e){return{}}};
const store=u=>{try{localStorage.setItem(USERS,JSON.stringify(u));return true}catch(e){return false}};
const idOf=name=>name.trim().toLowerCase().replace(/\s+/g," ");
async function hashPin(id,pin){
 try{if(crypto&&crypto.subtle){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode("salone:"+id+":"+pin));return "s:"+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}}catch(e){}
 let h=2166136261;for(const c of "salone:"+id+":"+pin){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return "f:"+(h>>>0).toString(16)}
async function check(user,pin){const h=await hashPin(idOf(user.name),pin);return h===user.pin}
function enter(user){try{sessionStorage.setItem("sl:user",idOf(user.name))}catch(e){return false}try{localStorage.setItem("sl:last",idOf(user.name))}catch(e){}location.replace("index.html");return true}

// ---- tabs ----
function tab(n){$("#tabIn").classList.toggle("on",!n);$("#tabNew").classList.toggle("on",n);$("#fIn").hidden=n;$("#fNew").hidden=!n;$("#msgIn").textContent=$("#msgNew").textContent=""}
$("#tabIn").onclick=()=>tab(false);$("#tabNew").onclick=()=>tab(true);

// ---- log in ----
let chosen=null;
function avatar(el,skin,shirt){el.innerHTML=`<ellipse cx="60" cy="140" rx="34" ry="6" fill="#0004"/><rect x="40" y="96" width="14" height="40" rx="6" fill="#24385e"/><rect x="66" y="96" width="14" height="40" rx="6" fill="#24385e"/><rect x="34" y="52" width="52" height="56" rx="20" fill="${hex(shirt)}"/><rect x="22" y="56" width="14" height="44" rx="7" fill="${hex(shirt)}"/><rect x="84" y="56" width="14" height="44" rx="7" fill="${hex(shirt)}"/><circle cx="29" cy="104" r="7" fill="${hex(skin)}"/><circle cx="91" cy="104" r="7" fill="${hex(skin)}"/><rect x="52" y="40" width="16" height="16" rx="6" fill="${hex(skin)}"/><ellipse cx="60" cy="28" rx="21" ry="24" fill="${hex(skin)}"/><path d="M38 26a22 22 0 0 1 44 0c-8-9-34-9-44 0z" fill="#15100d"/><circle cx="52" cy="30" r="2.5" fill="#111"/><circle cx="68" cy="30" r="2.5" fill="#111"/><path d="M53 41q7 5 14 0" stroke="#5a2b25" stroke-width="2.5" fill="none" stroke-linecap="round"/>`}
function listUsers(){const u=Object.values(load()),w=$("#who");w.innerHTML="";$("#noOne").hidden=u.length>0;
 for(const x of u){const b=document.createElement("button");b.type="button";const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("width","34");s.setAttribute("height","42");s.setAttribute("viewBox","0 0 120 150");avatar(s,x.skin,x.shirt);
  const t=document.createElement("span");const n=document.createElement("b");n.textContent=x.name;const d=document.createElement("small");d.textContent="Tap to log in";t.append(n,d);b.append(s,t);b.onclick=()=>pick(x);w.append(b)}
 const last=localStorage.getItem("sl:last");const l=u.find(x=>idOf(x.name)===last);if(l)pick(l);else if(u.length===1)pick(u[0]);
 if(!u.length)tab(true)}
function pick(u){chosen=u;$("#who").hidden=true;$("#pinBox").hidden=false;$("#whoName").textContent=u.name;$("#pinIn").value="";$("#msgIn").textContent="";setTimeout(()=>$("#pinIn").focus(),50)}
$("#fIn").onsubmit=async e=>{e.preventDefault();const m=$("#msgIn");if(!chosen)return;const pin=$("#pinIn").value;
 if(!/^\d{4}$/.test(pin)){m.textContent="Enter your 4 digit PIN.";return}
 if(await check(chosen,pin)){m.className="msg ok";m.textContent="Welcome back, "+chosen.name+"!";if(!enter(chosen)){m.className="msg";m.textContent="Your browser blocks storage. Turn off private mode and try again."}}
 else{m.className="msg";m.textContent="Wrong PIN. Try again.";$("#pinIn").value=""}};
$("#forgot").onclick=()=>{if(!chosen||!confirm("Delete "+chosen.name+" and all of their progress? This cannot be undone."))return;const u=load();delete u[idOf(chosen.name)];store(u);try{localStorage.removeItem("salonelife:u:"+idOf(chosen.name))}catch(e){}chosen=null;$("#pinBox").hidden=true;$("#who").hidden=false;listUsers()};

// ---- new character ----
let skin=SKINS[2],shirt=SHIRTS[0];
function swatches(box,list,get,set){box.innerHTML="";for(const c of list){const b=document.createElement("button");b.type="button";b.className="sw"+(get()===c?" on":"");b.style.background=hex(c);b.setAttribute("aria-label","Colour "+hex(c));b.onclick=()=>{set(c);draw()};box.append(b)}}
function draw(){swatches($("#skins"),SKINS,()=>skin,c=>skin=c);swatches($("#shirts"),SHIRTS,()=>shirt,c=>shirt=c);avatar($("#pv"),skin,shirt)}
$("#fNew").onsubmit=async e=>{e.preventDefault();const m=$("#msgNew");m.className="msg";const name=$("#nm").value.trim().replace(/\s+/g," "),id=idOf(name),p1=$("#pin1").value,p2=$("#pin2").value,users=load();
 if(!/^[\p{L}][\p{L} ]{1,13}$/u.test(name))return m.textContent="Use 2 to 14 letters for the name.";
 if(users[id])return m.textContent="That name is taken on this device. Pick another or log in.";
 if(!/^\d{4}$/.test(p1))return m.textContent="The PIN must be 4 digits.";
 if(p1!==p2)return m.textContent="The two PINs do not match.";
 const user={name,skin,shirt,pin:await hashPin(id,p1),created:Date.now()};users[id]=user;
 if(!store(users))return m.textContent="Your browser blocks storage. Turn off private mode and try again.";
 try{if($("#legacy").checked&&localStorage.getItem(LEGACY)){localStorage.setItem("salonelife:u:"+id,localStorage.getItem(LEGACY));localStorage.setItem("sl:legacyTaken","1")}}catch(e){}
 enter(user)};
try{if(localStorage.getItem(LEGACY)&&!localStorage.getItem("sl:legacyTaken"))$("#legacyRow").hidden=false}catch(e){}
draw();listUsers();
