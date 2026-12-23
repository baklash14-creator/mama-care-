// Partners, pregnancy and birth. Adults only. Ask a friend to be your partner; at home you can spend the night together
// (the screen simply fades: nothing is shown). A pregnancy may follow, whoever you are: if you are a woman you carry the baby,
// otherwise your partner does. Check-ups and the birth happen at the Maternity Hospital (world.js); if the due day passes
// the baby comes early wherever you are. Babies you already have stay as children (S.kids). Loads after crowd.js.
"use strict";
(()=>{
for(const [k,v] of Object.entries({partner:null,kids:[],nights:0}))if(S[k]===undefined)S[k]=v;
const NAMES_F=["Fatmata","Mariama","Isatu","Aminata","Kadiatu","Hawa"],NAMES_M=["Ibrahim","Mohamed","Abdul","Sorie","Alpha","Ansu"];
const who=()=>S.woman?"You are":(S.partner?S.partner.name:"Your partner")+" is";

// ---- asking a friend to be your partner ----
const meet1=meet;meet=f=>{meet1(f);if(!S.friends.includes(f.name)||S.partner)return;
 const P=$("#panel"),close=P.lastChild,b=el("button","Ask to be my partner");b.type="button";
 b.onclick=()=>{$("#sheet").hidden=true;paused=false;
  if(S.xp<50||Math.random()>.7)return toast(f.name+": “Make we know each other small more.”");
  S.partner={name:f.name,since:S.day};S.xp+=40;toast("💍 "+f.name+" is now your partner!");save();hud()};
 P.insertBefore(b,close)};

// ---- a night together, at home ----
const fade=document.createElement("div");fade.style.cssText="position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;z-index:4;transition:opacity .8s;display:flex;align-items:center;justify-content:center;color:#fff;font:600 18px system-ui";document.body.append(fade);
function night(){
 if(!S.partner)return;
 paused=true;$("#sheet").hidden=true;fade.textContent="The night passes…";fade.style.opacity=1;
 setTimeout(()=>{S.day++;S.hour=7;S.en=100;S.hp=100;S.nights++;
  let msg="Good morning! Day "+S.day+". You rest well with "+S.partner.name+".";
  if(!S.family&&Math.random()<.6){S.family={due:S.day+4,visits:0,last:0};S.xp+=60;msg="🤰 "+who()+" expecting a baby! Visit the Maternity Hospital for check-ups. Due on day "+S.family.due+"."}
  fade.style.opacity=0;paused=false;toast(msg);save();hud()},1800)}
window.familyNight=night;
const near1=extraNear;
extraNear=p=>{const r=near1(p);if(r&&r.label==="Use your house"){const fn=r.fn;return {label:r.label,fn:()=>{fn();const P=$("#panel"),close=P.lastChild;
  const add=(t,f)=>{const b=el("button",t);b.type="button";b.onclick=f;P.insertBefore(b,close)};
  if(S.partner)add(S.family?"Spend the night with "+S.partner.name+" (already expecting)":"Spend the night with "+S.partner.name,night);
  else add("Find a partner (greet a friend on the street)",()=>{$("#sheet").hidden=true;paused=false;toast("Make friends first, then ask one to be your partner.")});
  if(S.partner)add("End the relationship",()=>{toast(S.partner.name+" moved out.");S.partner=null;$("#sheet").hidden=true;paused=false;save()})}}}
 return r};

// ---- birth ----
function deliver(early){
 const old=S.baby;if(old)S.kids.push(old);
 const girl=Math.random()<.5;pass(early?3:6);S.en=Math.max(10,S.en-30);S.family=null;
 S.baby={name:pick(girl?NAMES_F:NAMES_M),born:S.day,shots:0,girl};S.xp+=200;
 babyName();
 if(early){const P=$("#panel");P.querySelector("h2").textContent="Your baby came early!"}
 save();hud()}
const ward0=ward;
ward=function(){const f=S.family;
 if(S.baby&&f){ // a second or later child
  if(S.day>=f.due)return panel("Maternity Hospital","“It is time!” The midwives are ready.",[[S.woman?"Give birth":"Stay with your partner for the birth",()=>deliver(false)]]);
  return panel("Maternity Hospital",who()+" expecting. The baby is due on day "+f.due+".",[["Antenatal check-up (free)",()=>{if(f.last===S.day)return toast("Already checked today.");f.last=S.day;f.visits++;S.xp+=20;pass(1);toast("Mother and baby are well.")}]])}
 if(!S.baby&&f&&S.day>=f.due)return panel("Maternity Hospital","“It is time!” The midwives are ready.",[[S.woman?"Give birth":"Stay with your partner for the birth",()=>deliver(false)]]);
 return ward0()};
let told=0,tick=0;
const f0=extraFrame;
extraFrame=(dt,p)=>{f0(dt,p);if(paused)return;tick+=dt;if(tick<2)return;tick=0;const f=S.family;if(!f)return;
 if(S.day>=f.due&&told!==f.due){told=f.due;toast("🏥 It is time! Go to the Maternity Hospital for the birth.")}
 if(S.day>=f.due+2&&!inside)deliver(true)};
Object.assign(KRIO,{"Ask to be my partner":"Aks am fɔ bi mi pat"});
})();
