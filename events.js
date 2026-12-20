// Football league with betting, and a festival calendar with flags, a parade and dancing.
"use strict";
(()=>{
// ================= FOOTBALL =================
const CLUBS=[["East End Lions",74],["Mighty Blackpool",72],["Bo Rangers",68],["Kallon FC",70],["Diamond Stars",66],["Freetown City",64]];
const MATCHDAYS=10,EVERY=3,STAKES=[50,100,200];
const blank=()=>CLUBS.map(()=>[0,0,0,0,0,0,0]); // played, won, drawn, lost, for, against, points
if(!S.fb)S.fb={club:null,season:1,md:0,next:(Math.floor(S.day/EVERY)+1)*EVERY,t:blank(),last:[],bets:[],hist:[]};
const fb=S.fb;
let stake=100;

// six clubs, home and away: 5 rounds + 5 return rounds = 10 matchdays of 3 matches
const rounds=(()=>{let a=[0,1,2,3,4,5];const r=[];
 for(let k=0;k<5;k++){const m=[];for(let i=0;i<3;i++){const x=a[i],y=a[5-i];m.push((k+i)%2?[x,y]:[y,x])}r.push(m);a=[a[0],a[5],a[1],a[2],a[3],a[4]]}
 return r.concat(r.map(m=>m.map(([h,v])=>[v,h])))})();
const fixtures=md=>rounds[md%MATCHDAYS];
const means=(h,a)=>[1.5*Math.exp((CLUBS[h][1]-CLUBS[a][1])/45),1.1*Math.exp((CLUBS[a][1]-CLUBS[h][1])/45)];
const pmf=(l,k)=>{let p=Math.exp(-l);for(let i=1;i<=k;i++)p*=l/i;return p};
// the odds come from the same goal model that plays the match
function oddsOf(h,a){const [lh,la]=means(h,a);let H=0,D=0,A=0;
 for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){const p=pmf(lh,i)*pmf(la,j);if(i>j)H+=p;else if(i===j)D+=p;else A+=p}
 const s=H+D+A;return [H,D,A].map(p=>Math.max(1.2,Math.min(9,Math.round(.9*s/p*10)/10)))}
const poisson=l=>{const L=Math.exp(-l);let k=0,p=1;do{k++;p*=Math.random()}while(p>L&&k<9);return k-1};
const order=()=>CLUBS.map((c,i)=>i).sort((a,b)=>{const x=fb.t[a],y=fb.t[b];return y[6]-x[6]||(y[4]-y[5])-(x[4]-x[5])||y[4]-x[4]||a-b});
const sign=n=>(n>0?"+":"")+n;

function playMatchday(){
 const msgs=[];fb.last=[];
 fixtures(fb.md).forEach(([h,a],i)=>{
  const [lh,la]=means(h,a),gh=poisson(lh),ga=poisson(la),th=fb.t[h],ta=fb.t[a];
  th[0]++;ta[0]++;th[4]+=gh;th[5]+=ga;ta[4]+=ga;ta[5]+=gh;
  if(gh>ga){th[1]++;th[6]+=3;ta[3]++}else if(gh<ga){ta[1]++;ta[6]+=3;th[3]++}else{th[2]++;ta[2]++;th[6]++;ta[6]++}
  fb.last.push([h,a,gh,ga]);
  if(fb.club!==null&&(gh>ga?h:gh<ga?a:-1)===fb.club){S.en=Math.min(100,S.en+5);msgs.push(CLUBS[fb.club][0]+" won "+Math.max(gh,ga)+"-"+Math.min(gh,ga)+"! Energy +5.")}
  const out=gh>ga?"H":gh<ga?"A":"D";
  for(const b of fb.bets)if(b.md===fb.md&&b.fx===i){const win=b.pick===out;b.done=true;if(win){const w=Math.round(b.stake*b.odds);S.money+=w;msgs.push("Bet won: +"+le(w)+".")}else msgs.push("Bet lost: "+le(b.stake)+".")}
 });
 fb.bets=fb.bets.filter(b=>!b.done);
 fb.md++;fb.next+=EVERY;
 if(fb.md>=MATCHDAYS){const champ=order()[0];fb.hist.unshift([fb.season,champ]);fb.hist=fb.hist.slice(0,8);
  msgs.push(CLUBS[champ][0]+" won the league!");
  if(champ===fb.club){S.money+=2000;msgs.push("Your club is champion: +"+le(2000)+".")}
  fb.t=blank();fb.md=0;fb.season++;fb.bets=[]}
 if(msgs.length)toast(msgs.join(" "));
}
function footballTick(){let n=0;while(fb.next<=S.day&&n++<40)playMatchday()}

VIEWS.football=b=>{
 if(fb.club===null){line(b,"Pick the club you support. When it wins a match you get +5 energy. If it wins the league you get "+le(2000)+".");
  CLUBS.forEach((c,i)=>act(b,c[0],()=>{fb.club=i;toast("You support "+c[0]+"!")}));return}
 const daysTo=Math.max(0,fb.next-S.day);
 line(b,"You support "+CLUBS[fb.club][0]+" · Season "+fb.season+" · Matchday "+(fb.md+1)+" of "+MATCHDAYS);
 line(b,daysTo?"Next matchday: day "+fb.next+" (in "+daysTo+" day"+(daysTo>1?"s":"")+").":"Matchday is today.");
 if(fb.md===0)act(b,"Change the club I support",()=>{fb.club=null});
 // bets
 b.append(el("h2","Bet on the next matchday"));
 line(b,"Game money only. A win pays your stake times the odds.");
 for(const s of STAKES)act(b,"Stake "+le(s)+(stake===s?" ✔":""),()=>{stake=s});
 fixtures(fb.md).forEach(([h,a],i)=>{
  line(b,CLUBS[h][0]+" vs "+CLUBS[a][0]);
  const mine=fb.bets.find(x=>x.md===fb.md&&x.fx===i),o=oddsOf(h,a);
  if(mine){line(b,"Your bet: "+le(mine.stake)+" on "+{H:"home win",D:"a draw",A:"away win"}[mine.pick]+" at "+mine.odds.toFixed(1)+". Win: "+le(Math.round(mine.stake*mine.odds)));return}
  [["H","Home win"],["D","Draw"],["A","Away win"]].forEach(([k,name],j)=>act(b,name+"  ·  odds "+o[j].toFixed(1),()=>{
   if(fb.next<=S.day)return toast("Matchday is today. Betting is closed.");
   if(!pay(stake))return;fb.bets.push({md:fb.md,fx:i,pick:k,stake,odds:o[j]});toast("Bet placed: "+le(stake)+" at "+o[j].toFixed(1))}));
 });
 // table
 b.append(el("h2","League table"));
 const row=(cells,bold,col)=>{const r=el("div");r.style.cssText="display:grid;grid-template-columns:22px 1fr 26px 38px 34px;gap:4px;font-size:13px;padding:3px 0;border-bottom:1px solid #ffffff1a;"+(bold?"font-weight:700;":"")+(col?"color:"+col+";":"");for(const c of cells)r.append(el("span",String(c)));b.append(r)};
 row(["#","Club","P","GD","Pts"],true);
 order().forEach((i,pos)=>{const t=fb.t[i];row([pos+1,CLUBS[i][0],t[0],sign(t[4]-t[5]),t[6]],i===fb.club,i===fb.club?"#ffd54a":"")});
 if(fb.last.length){b.append(el("h2","Last matchday"));for(const [h,a,gh,ga] of fb.last)line(b,CLUBS[h][0]+" "+gh+" - "+ga+" "+CLUBS[a][0])}
 if(fb.hist.length){b.append(el("h2","Past champions"));for(const [s,c] of fb.hist)line(b,"Season "+s+": "+CLUBS[c][0])}
};
APPS.push(["football","⚽","Football"]);

// ================= CALENDAR AND CARNIVAL =================
const YEAR=40,FEST=[["Independence Day",9],["Eid",19],["Christmas Carnival",29],["New Year",39]];
const dayOfYear=()=>(S.day-1)%YEAR+1;
const festival=()=>{const d=dayOfYear();return FEST.find(f=>f[1]===d)||null};
const away=f=>(f[1]-dayOfYear()+YEAR)%YEAR;
const todayMsg=f=>"Today is "+f[0]+"! Go to the main road and join the parade.";
if(S.flags===undefined)S.flags=0;

VIEWS.calendar=b=>{
 line(b,"Year "+(((S.day-1)/YEAR|0)+1)+" · Day "+dayOfYear()+" of "+YEAR);
 const f=festival();
 if(f)line(b,"🎉 "+todayMsg(f));
 for(const x of FEST){const n=away(x);line(b,x[0]+" · day "+x[1]+" · "+(n===0?"today":"in "+n+" day"+(n>1?"s":"")))}
 line(b,S.danceDay===S.day?"You danced in the parade today.":f?"You can dance once today. It costs 15 energy.":"On a festival day you can join the parade and dance for money.");
 line(b,"Small flags you own: "+S.flags);
 act(b,"Buy a small flag, Le 20",()=>{if(!pay(20))return;S.flags++;toast("You bought a small flag.")});
};
APPS.push(["calendar","📅","Calendar"]);

// ---- flags over the main road in Freetown ----
const flags=new THREE.Group();flags.visible=false;scene.add(flags);
const COLS=[0x1eb53a,0xffffff,0x0072c6],tri=new THREE.Shape();tri.moveTo(-.3,0);tri.lineTo(.3,0);tri.lineTo(0,-.7);
const triGeo=new THREE.ShapeGeometry(tri),triMats=COLS.map(c=>new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}));
const X0=5.6,X1=20.4,TOP=5.6;
for(let z=-56;z<=88;z+=16){
 for(const x of [X0,X1])box(.2,TOP+.4,.2,0x5d4037,x,(TOP+.4)/2,z,flags);
 const N=8,pts=[];for(let i=0;i<=N;i++){const t=i/N;pts.push([X0+(X1-X0)*t,TOP-.7*(1-Math.pow(2*t-1,2))])}
 for(let i=0;i<N;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1];const s=box(Math.hypot(bx-ax,by-ay),.05,.05,0x222222,(ax+bx)/2,(ay+by)/2,z,flags);s.rotation.z=Math.atan2(by-ay,bx-ax)}
 for(let i=0;i<N;i++){const m=new THREE.Mesh(triGeo,triMats[(i+(z/16|0)+8)%3]);m.position.set((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2,z);flags.add(m)}
}

// ---- the parade: 10 dancers walking along the road ----
const dancers=[];
for(let i=0;i<10;i++){const g=person(COLS[i%3],i%2?0xffffff:0x1b4a2b,pick([0x6b4330,0x7a4f37,0x55301f]));g.visible=false;dancers.push(g)}
let paradeZ=-50;
const raise=(g,t)=>{const a=g.userData.arm;a[0].rotation.z=-(2.1+Math.sin(t*6)*.45);a[1].rotation.z=2.1+Math.sin(t*6+1.2)*.45};
const lower=g=>{const a=g.userData.arm;a[0].rotation.z=-.05;a[1].rotation.z=.05};

// ---- a small flag in the hero's hand ----
const hand=hero.userData.elbow[1],flagGroup=new THREE.Group();hand.add(flagGroup);flagGroup.position.set(0,-.4,0);
box(.03,.9,.03,0x8d6e63,0,.3,0,flagGroup);
COLS.forEach((c,i)=>box(.34,.09,.02,c,.18,.64-i*.09,0,flagGroup));
flagGroup.visible=false;

// ---- every frame ----
let lastDay=null,dancing=0,t=0;
const frame1=extraFrame;
extraFrame=(dt,p)=>{frame1(dt,p);
 footballTick();t+=dt;
 const f=festival();
 if(lastDay!==S.day){const first=lastDay===null;lastDay=S.day;flags.visible=!!f;dancers.forEach(g=>g.visible=!!f);if(f&&!first)toast(todayMsg(f))}
 flagGroup.visible=S.flags>0&&!riding()&&!inside;
 if(f&&!paused){
  paradeZ+=1.1*dt;if(paradeZ>88)paradeZ=-50;
  dancers.forEach((g,i)=>{g.position.x=12.4+(i%2)*1.2;g.position.z=paradeZ-((i/2)|0)*1.9;g.rotation.y=0;walk(g,dt,1.7);raise(g,t+i*.7)});
 }
 if(dancing>0&&!paused){dancing-=dt;hero.rotation.y+=dt*5;raise(hero,t);hero.position.y=.1+Math.abs(Math.sin(t*8))*.15;
  if(dancing<=0){lower(hero);hero.position.y=.1}}
};

// ---- walk up to the parade ----
const near1=extraNear;
extraNear=p=>{const r=near1(p);const f=festival();
 if(!f||inside||riding())return r;
 if(dancers.some(g=>Math.hypot(p.x-g.position.x,p.z-g.position.z)<4))
  return {label:"Join the parade and dance",fn:()=>{
   if(S.danceDay===S.day)return toast("You already danced today. Come back tomorrow.");
   if(tired(15))return;
   S.en-=15;S.danceDay=S.day;const gain=Math.round(rnd(80,150));S.money+=gain;S.xp+=60;dancing=3;
   toast("You danced for "+f[0]+"! +"+le(gain)+" and 60 experience.")}};
 return r};

// ---- the message on screen on a festival day ----
const hud1=hud;
hud=function(){hud1();const f=festival();if(!f)return;const m=$("#mission");if(!m)return;const d=el("div");d.style.cssText="margin-top:6px;font-weight:700;color:#ffd54a";d.textContent=todayMsg(f);m.append(d)};
})();
