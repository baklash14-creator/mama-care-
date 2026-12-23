// What a President has: a sash and title, salutes, cheering crowds, free gifts, an open toll gate, a lodge, a respect score and a President app.
"use strict";
(()=>{
const bar=(b,label,v,col)=>{const r=el("div");r.style.cssText="margin:8px 0";const t=el("div",label+": "+Math.round(v)+"%");t.style.cssText="font-weight:700;margin-bottom:4px";const o=el("div");o.style.cssText="height:12px;border-radius:6px;background:#ffffff22;overflow:hidden";const i=el("div");i.style.cssText="height:100%;width:"+Math.max(0,Math.min(100,v))+"%;background:"+col;o.append(i);r.append(t,o);b.append(r)};
const clamp=v=>Math.max(0,Math.min(100,v));
const gain=(k,n)=>{S[k]=clamp((S[k]??40)+n)};
if(S.respect===undefined)S.respect=40;

// ---- the sash of office and a gold pin ----
const band=new THREE.Group();band.rotation.z=.75;band.position.set(0,1.38,0);
[[-.06,0x1eb53a],[0,0xffffff],[.06,0x0072c6]].forEach(([x,c])=>box(.06,1.15,.5,c,x,0,0,band));
const pin=box(.1,.1,.06,0xffd54a,.2,1.62,.25,hero);hero.add(band);
// ---- people react ----
let cheerWait=0,lastDay=S.day;
const frame1=extraFrame;
extraFrame=(dt,p)=>{frame1(dt,p);
 const pres=!!S.president;band.visible=pin.visible=pres&&!riding()&&!inside;
 if(S.respect===undefined)S.respect=40;
 if(S.day!==lastDay){lastDay=S.day;if(pres)gain("respect",S.approval>=60?1:-2)}
 if(!pres||paused)return;
 if(!inside&&Math.abs(p.z-TOLL)<22)paidUntil=performance.now()+1500; // the gate opens for the President
 let crowd=0;
 for(const e of extras){const q=e.g;if(!q.parent||!q.parent.visible)continue;const d=Math.hypot(p.x-q.position.x,p.z-q.position.z);
  if(d<7)crowd++;
  if(e.police){const u=q.userData;if(u.arm){u.arm[1].rotation.x=d<8?-2.4:0;}} // salute
  else if(!e.walk&&d<6&&!inside)q.rotation.y=Math.atan2(p.x-q.position.x,p.z-q.position.z)}
 cheerWait-=dt;
 if(crowd>=3&&cheerWait<=0&&!inside&&!riding()){cheerWait=45;gain("respect",1);toast("The crowd cheers: “Long live the President!”");}};
// ---- greetings, gifts ----
const near1=extraNear;
extraNear=p=>{const r=near1(p);if(!r||!S.president)return r;
 if(r.label==="Greet the officer")return {label:"Receive the salute",fn:()=>{toast("The officer salutes: “Good day, Your Excellency!”");}};
 const m=/^Buy (.+), Le (\d+)$/.exec(r.label);
 if(m)return {label:"Accept a gift: "+m[1],fn:()=>{S.money+=+m[2];r.fn();toast("“Please accept it, Your Excellency!” It is a gift.")}};
 if(r.label==="Talk to trader")return {label:"Greet the trader",fn:()=>{gain("respect",0);toast("“Welcome, Your Excellency! You honour our market.”")}};
 return r};
// ---- the Presidential Lodge, Hill Station ----
const lodge0=ACTIONS.lodge;
ACTIONS.lodge=()=>{if(!S.president)return lodge0();const once=(k,fn)=>()=>{if(S[k]===S.day)return toast("Already done today.");S[k]=S.day;fn()};
 panel("Presidential Lodge","Welcome home, Your Excellency. The guards salute at the gate.",[
 ["Rest at the lodge",()=>{S.en=100;S.hp=100;pass(8);toast("You slept well.")}],
 ["Receive the advisers",once("advDay",()=>{S.approval=Math.min(92,S.approval+2);S.xp+=30;pass(1);toast("The advisers brief you. Approval +2")})],
 ["Hold a state dinner, Le 500",()=>{if(S.dinnerDay===S.day)return toast("Already done today.");if(!pay(500))return;S.dinnerDay=S.day;gain("respect",6);pass(2);toast("Foreign guests praised Salone. Respect +6")}]])};
// ---- the President app ----
APPS.push(["president","🇸🇱","President"]);
VIEWS.president=b=>{
 if(!S.president){line(b,"You are not the President yet. Start a party, campaign and win an election at 55% support.");return}
 line(b,"His/Her Excellency "+(S.name||"the President")+", President of Sierra Leone · "+S.party.name);
 bar(b,"Approval",S.approval,"#12e6a0");bar(b,"Respect",S.respect,"#ffd54a");
 line(b,"Salary: Le 1,000 a day · Treasury (your cash): Le "+S.money.toLocaleString("en-US"));
 line(b,"Security: 2 bodyguards, police outriders and a convoy of 3 bikes, 10 cars and 3 army trucks with soldiers.");
 line(b,"Powers: sign decisions at State House, appoint ministers, free toll gate, a lodge at Hill Station.");
 line(b,"Term ends on day "+S.term+" (now day "+S.day+").");
 act(b,"Address the nation (once a day)",()=>{if(S.nationDay===S.day)return toast("You spoke today.");if(S.en<10)return toast("You are too tired.");S.nationDay=S.day;S.en-=10;S.approval=Math.min(92,S.approval+2);gain("respect",4);S.xp+=40;toast("The nation listens. Respect +4")});
 act(b,"Visit a hospital, Le 100 gift",()=>{if(S.visitDay===S.day)return toast("You visited today.");if(!pay(100))return;S.visitDay=S.day;gain("respect",3);S.approval=Math.min(92,S.approval+1);toast("The nurses thank you. Respect +3")})};
// ---- badge on the HUD ----
const hud0=hud;
hud=function(){hud0();if(S.president)$("#lv").textContent="H.E. "+S.name+" · President · Respect "+Math.round(S.respect)+"%"};
})();
