// The President has one car of his own, and can ask a woman to be his girlfriend: the First Lady.
"use strict";
(()=>{
// ---- one car only ----
const own=()=>S.president&&!inside;
const no=()=>toast("Your Excellency, you drive only your own Tesla.");
const hail0=hailMenu;$("#ride").onclick=()=>{if(!own())return hail0();if(window.TESLA.on())return toast("You are already in your Tesla.");window.TESLA.call()};
const taxi0=taxiTo;taxiTo=q=>own()?no():taxi0(q);
// the poda-poda stop takes the fare before it drives, so give it back
const drive0=drive;drive=(...a)=>{if(!own())return drive0(...a);if(a[0]==="poda")S.money+=5;no()};
if(typeof taxi==="function"){const t0=taxi;taxi=()=>own()?no():t0()}
const rent0=rentBike;rentBike=()=>S.president?no():rent0();
for(const k of ["ride","okada","van"]){const v0=VIEWS[k];if(v0)VIEWS[k]=b=>{if(!S.president)return v0(b);line(b,"The President drives only his own Tesla. Tap Ride to call it.")}}

// ---- First Lady ----
let lady=null;
const sash=new THREE.Group();
[[0x1eb53a,.05],[0xffffff,0],[0x0072c6,-.05]].forEach(([c,dy])=>{box(.56,.05,.02,c,0,1.34+dy,.17,sash).rotation.z=.75});
function take(name){const i=folk.findIndex(f=>f.name===name);if(i<0)return;lady=folk.splice(i,1)[0];lady.g.add(sash)}
function ask(f){
 if(!S.friends.includes(f.name))return toast(f.name+": “Your Excellency, let us be friends first.”");
 S.loveAsk=S.loveAsk||{};if(S.loveAsk[f.name]===S.day)return toast(f.name+": “Give me time. Ask me tomorrow.”");
 S.loveAsk[f.name]=S.day;
 if(Math.random()<.25)return toast(f.name+": “Not today, Your Excellency.”");
 S.firstLady=f.name;S.xp+=100;take(f.name);SFX&&SFX.mission&&SFX.mission();toast("💚 "+f.name+" said yes! She is now the First Lady.")}
const meet0=meet;meet=f=>{meet0(f);
 // the women among the people on the street are every other one in the list of names
 if(!S.president||S.firstLady||NAMES.indexOf(f.name)%2)return;
 const P=$("#panel"),b=document.createElement("button");b.type="button";b.textContent="Ask her to be your girlfriend";
 b.onclick=()=>{$("#sheet").hidden=true;paused=false;ask(f);save();hud()};P.insertBefore(b,P.lastChild)};
const view0=VIEWS.president;VIEWS.president=b=>{view0(b);if(!lady)return;line(b,"💚 First Lady: "+lady.name);
 act(b,"Break up with "+lady.name,()=>{lady.g.remove(sash);folk.push(lady);toast(lady.name+" has gone her own way.");lady=null;S.firstLady=null;save()})};
if(S.firstLady)take(S.firstLady);
const frame0=extraFrame;extraFrame=(dt,p)=>{frame0(dt,p);if(!lady)return;
 const g=lady.g,riding_=window.TESLA.on()||(typeof trip==="object"&&!!trip);g.visible=!riding_;sash.visible=!!S.president;if(!g.visible||paused)return;
 // she walks at the President's side
 const h=hero.rotation.y,tx=p.x+Math.cos(h)*.85,tz=p.z-Math.sin(h)*.85,q=g.position,d=Math.hypot(tx-q.x,tz-q.z);
 if(d>10){q.set(tx,.1,tz);g.rotation.y=h}
 else if(d>.25){const step=Math.min(d,(d>2?9:5)*dt);q.x+=(tx-q.x)/d*step;q.z+=(tz-q.z)/d*step;g.rotation.y=Math.atan2(tx-q.x,tz-q.z);walk(g,dt,d>2?7:3.5)}
 else{g.rotation.y=h;walk(g,dt,0)}};
})();
