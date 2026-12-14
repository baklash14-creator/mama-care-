// Health, job promotions and sound settings. Loads after game.js and phone.js and builds on them.
"use strict";
const LDEF={work:{},sick:null,sickDays:0,lowDays:0,net:false};
for(const k in LDEF)if(S[k]===undefined)S[k]=LDEF[k];

// ---- job ranks: more shifts, better title, better pay ----
const RANK_AT=[0,8,20],RANK_PAY=[1,1.5,2.4];
JOBS.clerk.ranks=["Bank clerk","Bank supervisor","Branch manager"];
JOBS.teacher.ranks=["Teacher","Senior teacher","Head teacher"];
JOBS.tech.ranks=["Computer technician","Senior technician","IT manager"];
const shifts=()=>S.work[S.role]||0;
const rank=()=>{const n=shifts();return n>=RANK_AT[2]?2:n>=RANK_AT[1]?1:0};
const jobTitle=()=>JOBS[S.role].ranks[rank()];
const jobPay=()=>Math.round(JOBS[S.role].pay*RANK_PAY[rank()]);
function jobLine(){const r=rank(),n=shifts();
 return jobTitle()+", "+le(jobPay())+" a shift. "+(r<2?(RANK_AT[r+1]-n)+" more shifts to become "+JOBS[S.role].ranks[r+1]+".":"You are at the top.")}
function workShift(){
 if(S.sick==="malaria")return toast("You have malaria. Go to the Clinic app first.");
 if(tired(30))return;
 const before=rank(),w=jobPay();
 S.en-=30;S.money+=w;S.xp+=20;pass(4);S.work[S.role]=shifts()+1;
 if(rank()>before){S.xp+=100;SFX.promote();toast("PROMOTED! You are now a "+jobTitle()+". Pay: "+le(jobPay())+" a shift.")}
 else toast("Shift done as "+jobTitle()+". You earned "+le(w)+".");
 advance(1)}

VIEWS.jobs=b=>{
 line(b,S.job?"Your job: "+jobLine():"Your job: none yet");
 for(const [k,j] of Object.entries(JOBS)){const ok=!j.skill||S.skills.includes(j.skill),n=S.work[k]||0;
  act(b,(ok?"Apply: ":"Locked: ")+j.ranks[0]+" ("+le(j.pay)+")"+(n?" · "+n+" shifts":""),()=>{
   if(!ok)return toast("Take the "+j.skill+" course first.");
   S.job=true;S.role=k;toast("You are now a "+jobTitle()+".");advance(0)})}
 if(S.job)act(b,"Work a shift (4 hours)",workShift)};

// ---- health: low energy for days makes you sick ----
const SICK={malaria:"Malaria",cold:"a cold"};
function dayHealth(){
 if(S.en<25)S.lowDays++;else S.lowDays=Math.max(0,S.lowDays-1);
 if(S.sick){
  S.sickDays++;S.hp=Math.max(20,S.hp-(S.sick==="malaria"?15:5));
  if(S.sick==="cold"&&S.sickDays>=3){S.sick=null;S.sickDays=0;toast("Your cold has passed.")}
  else toast("You are still sick. Visit the Clinic app.");
  return}
 if(S.lowDays>=2&&Math.random()<(S.lowDays>=4?1:.55)){
  S.sick=Math.random()<(S.net?.12:.4)?"malaria":"cold";S.sickDays=0;S.hp=Math.max(20,S.hp-10);SFX.cough();
  toast(S.sick==="malaria"?"You have a fever and chills. It looks like malaria. Go to the Clinic app.":"You caught a cold. Rest, eat well or visit the Clinic app.")}}
let lifeDay=S.day;
setInterval(()=>{while(lifeDay<S.day){lifeDay++;dayHealth()}},500);

VIEWS.care=b=>{
 line(b,"Health "+Math.round(S.hp)+"%"+(S.sick?" · You have "+SICK[S.sick].toLowerCase()+" (day "+(S.sickDays+1)+")":""));
 if(!S.sick&&S.lowDays>0)line(b,"You are run down. Eat or sleep before you get sick.");
 if(S.sick==="malaria")act(b,"Malaria test and treatment, Le 250",()=>{if(pay(250)){S.sick=null;S.sickDays=0;S.lowDays=0;S.hp=Math.max(S.hp,70);pass(2);toast("Treated. You will feel better soon.")}});
 if(S.sick==="cold")act(b,"Cold medicine, Le 60",()=>{if(pay(60)){S.sick=null;S.sickDays=0;S.lowDays=0;toast("Medicine taken. Your cold is gone.")}});
 act(b,"See a nurse, Le 80",()=>{if(S.hp>=100)return toast("You are healthy.");if(pay(80)){S.hp=100;pass(1);toast("You feel better")}});
 if(S.net)line(b,"✔ You sleep under a mosquito net.");else act(b,"Buy a mosquito net, Le 150",()=>{if(pay(150)){S.net=true;toast("Net hung. Malaria is much less likely.")}});
 line(b,"Tip: if your energy stays under 25 for 2 days you can fall sick.")};

// ---- settings: sound and log out ----
const baseSettings=VIEWS.settings;
VIEWS.settings=b=>{
 act(b,"Log out ("+S.name+")",()=>{save();try{sessionStorage.removeItem("sl:user")}catch(e){}location.href="login.html"});
 baseSettings(b)};

// the other sound code (extra.js) already plays music and coin/goal/mission sounds; keep one set
if(typeof sfx==="object")sfx.coin=sfx.goal=sfx.done=()=>{};

// a one-time Le 2,000 gift for this character
if(!S.gift2000){S.gift2000=true;S.money+=2000;setTimeout(()=>toast("🎁 Le 2,000 added to your wallet"),2500)}

// Le 5,000 gift for every character (once), and election day starting 2 minutes after play begins (once per real day)
if(!S.gift5000){S.gift5000=true;S.money+=5000;setTimeout(()=>toast("🎁 Le 5,000 added to your wallet"),5500)}
{const today=new Date().toDateString();
 if(S.elecDate!==today){setTimeout(()=>toast("🗳️ Election day starts in 2 minutes!"),8000);
  setTimeout(()=>{S.elecDate=today;
   if(S.party){S.term=Math.min(S.term,S.day);toast("🗳️ ELECTION DAY! Go to Salone School to vote. Tap Phone → Party for a shortcut.")}
   else toast("🗳️ ELECTION DAY! Register a party at the State House (Le 1,000) to run for President.");
   try{save()}catch(e){}},120000)}}
