// Rain season (dark clouds, rain, floods, umbrellas) and phone credit with calls and messages.
"use strict";
for(const [k,v] of Object.entries({weather:"auto",umbrella:false,credit:0,data:0,msgs:{},helped:{}}))if(S[k]===undefined)S[k]=v;

// ---- clouds and rain ----
let wet=0,flood=0,wade=1,season=30,raining=false,flash=0,nextThunder=8,warned=false;
const cloudMat=new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,depthWrite:false,transparent:true,opacity:0,map:canvasTex(512,256,g=>{g.fillStyle="#4a535d";g.fillRect(0,0,512,256);
 for(let i=0;i<420;i++){const x=rnd(0,512),y=rnd(0,200),r=rnd(10,44),p=g.createRadialGradient(x,y,0,x,y,r);p.addColorStop(0,pick(["#2c333ccc","#69737ecc","#3a424bcc"]));p.addColorStop(1,"#4a535d00");g.fillStyle=p;g.fillRect(x-r,y-r,2*r,2*r)}})});
const clouds=new THREE.Mesh(new THREE.SphereGeometry(285,24,12),cloudMat);clouds.renderOrder=-1;scene.add(clouds);
const DROPS=900,dropPos=new Float32Array(DROPS*6),drops=Array.from({length:DROPS},()=>({x:rnd(-14,14),y:rnd(0,13),z:rnd(-14,14)}));
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute("position",new THREE.BufferAttribute(dropPos,3));
const rain=new THREE.LineSegments(rainGeo,new THREE.LineBasicMaterial({color:0xcfe3f5,transparent:true,opacity:.55}));rain.frustumCulled=false;rain.visible=false;scene.add(rain);

// ---- puddles and flooded streets ----
const muddy=new THREE.MeshPhongMaterial({color:new THREE.Color("#8a6f4d").convertSRGBToLinear(),shininess:100,specular:0x8899aa,transparent:true,opacity:0,depthWrite:false});
const puddle=muddy.clone(),puddles=new THREE.Group();scene.add(puddles);puddle.color.setStyle("#566a78").convertSRGBToLinear();
for(let z=90;z>-780;z-=7){const m=new THREE.Mesh(new THREE.CircleGeometry(rnd(.6,1.5),14),puddle);m.rotation.x=-Math.PI/2;m.scale.y=rnd(.4,.8);m.position.set(pick([rnd(-2,5),rnd(8,18),rnd(20,23)]),.14,z+rnd(-3,3));puddles.add(m)}
const FLOODS=[[16,8],[-60,8],[-170,9],[-232,8],[-332,10]];
const floods=FLOODS.map(([z,len])=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(29,len,20,6),muddy);m.rotation.x=-Math.PI/2;m.position.set(10.5,.05,z);m.visible=false;scene.add(m);return {m,z,len}});

// ---- umbrellas ----
function brolly(who,colour){const g=new THREE.Group();mesh(new THREE.CylinderGeometry(.025,.025,1.1,6),0x333333,.3,2.05,.1,g);const top=mesh(new THREE.ConeGeometry(.85,.34,10),colour,.18,2.68,.05,g);top.material=mat(colour);who.add(g);g.visible=false;return g}
const COLOURS=[0xd32f2f,0x1565c0,0x2e7d32,0xfdd835,0x6a1b9a,0x222222,0xef6c00];
const theirs=[...folk.filter((f,i)=>i%3!==2).map(f=>brolly(f.g,pick(COLOURS))),...extras.filter((e,i)=>!e.hawker&&!e.trader&&!e.police&&i%2).map(e=>brolly(e.g,pick(COLOURS)))];
const myBrolly=brolly(hero,0x1eb53a);

// ---- street sellers: umbrellas and phone credit ----
const sellers=[];
function seller(kind,x,z){let q;at(z,()=>{q=person(kind==="credit"?0xf57c00:0x00695c,0x333333,pick(skins))});q.position.set(x,.1,z);q.rotation.y=Math.PI/2;
 if(kind==="credit"){plane(1.1,.46,textTex(["TOP UP","CARDS · DATA"],"#f57c00","#fff",256,108),0,2.62,0,0,q);box(.06,.4,.06,0x555555,0,2.3,0,q);box(.34,.22,.05,0xffffff,.28,1.3,.32,q)}
 else{for(let i=0;i<5;i++){const u=mesh(new THREE.ConeGeometry(.09,.9,8),pick(COLOURS),.42+i*.05,1.55,.08-i*.06,q);u.rotation.z=-.5}brolly(q,0xd32f2f).visible=true}
 sellers.push({g:q,kind})}
for(const z of [62,24,-24,-90,-168,-228,-292,-338])seller("credit",5.2,z);
for(const z of [44,4,-44,-120,-190,-240,-310])seller("umbrella",-1.8,z);
const CARDS=[["Le 10 airtime",10,"credit",10],["Le 25 airtime",25,"credit",25],["500 MB data",20,"data",500],["2 GB data",60,"data",2000]];
const balance=()=>"Airtime "+le(S.credit)+" · Data "+S.data+" MB";
const topUp=()=>panel("Top-up seller",["“Top up! All network!”",balance()],CARDS.map(([n,cost,k,v])=>[n+(k==="data"?", "+le(cost):""),()=>{if(!pay(cost))return;S[k]+=v;sfx.coin();toast("Top-up done. "+balance())}]));
const enW=extraNear;
extraNear=p=>{if(!trip&&!inside)for(const s of sellers){if(!s.g.visible||Math.hypot(p.x-s.g.position.x,p.z-s.g.position.z)>1.8)continue;
  if(s.kind==="credit")return {label:"Buy phone top-up",fn:topUp};
  return {label:S.umbrella?"You have an umbrella":"Buy umbrella, Le 60",fn:()=>{if(S.umbrella)return toast("Your umbrella is good.");if(pay(60)){S.umbrella=true;toast("Umbrella bought. You stay dry!")}}}}
 return enW(p)};

// ---- messages and calls with your friends ----
const TEXTS=[["How di body?",["I de fine, tenki. En you?","Body fine! God is good."]],["Wusai you de?",["I de na Big Market.","I de na house.","I de Lumley, come!"]],["Make we meet",["Okay, wait me. I de come.","Tomorrow evening, na Cotton Tree."]],["You don it?",["I don it rice an cassava leaf!","Not yet. You go buy?"]]];
const reply=f=>raining&&Math.random()<.4?pick(["Di rain heavy oh! I de inside.","Water full di road ya so."]):null;
const note2=(f,who,text)=>{const list=S.msgs[f]||(S.msgs[f]=[]);list.push([who,text]);if(list.length>6)list.shift()};
function send(f,i){if(S.data>=10)S.data-=10;else if(S.credit>=1)S.credit-=1;else return toast("No airtime or data. Find a top-up seller.");
 const [q,answers]=TEXTS[i];note2(f,"You",q);toast("Message sent.");setTimeout(()=>{const a=reply(f)||pick(answers);note2(f,f,a);S.xp+=2;sfx.done();toast("📩 "+f+": "+a);save();if(open_==="messages"&&!$("#sheet").hidden)app("messages")},2500)}
function bring(f){const who=folk.find(x=>x.name===f);if(!who)return;if(inside||trip)return toast(f+": “Come outside make I see you.”");who.g.position.set(Math.max(-1,Math.min(5,hero.position.x+1.4)),.1,hero.position.z-1);who.stop=20;toast(f+" came to meet you.")}
function call(f){if(S.credit<3)return toast("You need Le 3 airtime to call. Find a top-up seller.");S.credit-=3;save();tone(440,.4,"sine",.2);tone(440,.4,"sine",.2,.7);
 closePhone();panel("📞 "+f,[raining?"“Hello! I de hear di rain for your side.”":"“Hello! Na me. Aw di day?”",balance()],[["“Come meet me.”",()=>bring(f)],["“Lend me small money.”",()=>{if(S.helped[f]===S.day)return toast(f+": “I don already help you today.”");S.helped[f]=S.day;S.money+=30;toast(f+": “Take Le 30.”")}],["“Just to greet you.”",()=>{S.en=Math.min(100,S.en+5);toast(f+": “Tenki for call!”")}]])}
VIEWS.messages=b=>{line(b,balance());line(b,"A message uses 10 MB, or Le 1 airtime.");if(!S.friends.length)return line(b,"No friends yet. Greet people on the street.");
 for(const f of S.friends){const h=el("h3",f);b.append(h);for(const [who,text] of (S.msgs[f]||[]))line(b,who+": "+text);TEXTS.forEach(([q],i)=>act(b,"Send “"+q+"”",()=>send(f,i)))}};
VIEWS.contacts=b=>{line(b,balance());line(b,"A call costs Le 3 airtime.");if(!S.friends.length)return line(b,"No friends yet. Greet people on the street.");for(const f of S.friends)act(b,"📞 Call "+f,()=>call(f))};
setInterval(()=>{if(paused||document.hidden||!S.friends.length||Math.random()>.25)return;const f=pick(S.friends),t=raining?"Rain de fall! Carry your umbrella.":pick(["Kushe! I de think bout you.","Make we go watch football.","You don make money today?"]);note2(f,f,t);toast("📩 "+f+": "+t)},45000);

// ---- settings ----
const settings1=VIEWS.settings,NAMES2={auto:"Weather: changes by itself",rain:"Weather: rain",dry:"Weather: dry"};
VIEWS.settings=b=>{act(b,NAMES2[S.weather],()=>S.weather={auto:"rain",rain:"dry",dry:"auto"}[S.weather]);settings1(b)};

// ---- sound of rain and thunder ----
let rainGain=null;
function rainSound(){if(rainGain||!ac)return;const buf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=buf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const n=ac.createBufferSource(),lp=ac.createBiquadFilter();n.buffer=buf;n.loop=true;lp.type="lowpass";lp.frequency.value=2600;rainGain=ac.createGain();rainGain.gain.value=0;n.connect(lp);lp.connect(rainGain);rainGain.connect(master);n.start()}
const thunder=()=>{for(let i=0;i<6;i++)tone(rnd(40,75),rnd(.5,1.2),"sawtooth",.12,i*.12)};

// ---- every frame ----
const frameW=extraFrame;
extraFrame=(dt,p)=>{frameW(dt,p);
 if(S.weather==="auto"){if(!paused&&(season-=dt)<0){raining=!raining;season=raining?rnd(60,90):rnd(80,140);if(raining)toast("Dark clouds… rain de come!")}}else raining=S.weather==="rain";
 wet=Math.max(0,Math.min(1,wet+(raining?dt/4:-dt/8)));flood=Math.max(0,Math.min(1,flood+(wet>.8?dt/15:-dt/30)));
 const outside=!inside||!!ZONES[inside];clouds.visible=wet>0;clouds.position.copy(p);cloudMat.opacity=wet*.95;
 puddle.opacity=wet*.75;puddles.visible=outside&&wet>.05;muddy.opacity=Math.min(.82,flood*1.4);
 for(const f of floods){f.m.visible=outside&&flood>.05&&Math.abs(f.z-p.z)<130;f.m.position.y=.05+flood*.2+Math.sin(performance.now()/500+f.z)*.012}
 const deep=outside&&!trip&&flood>.45&&!riding()&&p.x<30&&floods.some(f=>Math.abs(p.z-f.z)<f.len/2);wade=deep?.5:1;
 if(deep&&!warned){warned=true;toast("The street don flood! Walk careful.")}if(!deep&&flood<.2)warned=false;
 for(const u of theirs)u.visible=wet>.3;myBrolly.visible=wet>.3&&S.umbrella&&outside&&!trip&&!riding();
 for(const s of sellers)if(s.kind==="umbrella")s.g.visible=wet>.15;
 if(!paused&&outside&&!trip&&wet>.5&&!S.umbrella){S.en=Math.max(0,S.en-dt*.25)}
 rainSound();if(rainGain)rainGain.gain.value=S.sound?wet*(inside?.04:.16):0;
 if(raining&&wet>.7&&(nextThunder-=dt)<0){nextThunder=rnd(9,20);flash=.35;thunder()}};
function weatherLight(dt){
 rain.visible=wet>.02&&(!inside||!!ZONES[inside]);
 if(rain.visible){rain.material.opacity=.55*wet;const q=cam.position;let i=0;for(const d of drops){d.y-=dt*17;if(d.y<0){d.y+=13;d.x=rnd(-14,14);d.z=rnd(-14,14)}const x=q.x+d.x,z=q.z+d.z;dropPos[i++]=x;dropPos[i++]=d.y;dropPos[i++]=z;dropPos[i++]=x+.06;dropPos[i++]=d.y+.55;dropPos[i++]=z}rainGeo.attributes.position.needsUpdate=true}
 flash=Math.max(0,flash-dt);scene.fog.far=190-90*wet;scene.fog.near=70-45*wet;if(!wet)return;
 sun.intensity*=1-.75*wet;sky.intensity*=1-.22*wet;sky.intensity+=flash*3;scene.fog.color.lerp(new THREE.Color(.16,.19,.22),wet*.85);skyMat.color.multiplyScalar(1-.5*wet)}

Object.assign(KRIO,{"Buy phone top-up":"Bay top-up","Buy umbrella, Le 60":"Bay ambrela, Le 60","You have an umbrella":"Yu gɛt ambrela"});
