// More lifelike people, and installing the game as an app.
"use strict";

// ---- people who do not all look the same ----
const prints=["#c62828/#fdd835","#1565c0/#ffffff","#2e7d32/#ffb300","#6a1b9a/#ff8a65","#ef6c00/#212121","#00838f/#fff176"].map(pair=>{const [a,b]=pair.split("/");
 return new THREE.MeshLambertMaterial({map:canvasTex(128,128,g=>{g.fillStyle=a;g.fillRect(0,0,128,128);g.fillStyle=b;g.strokeStyle=b;g.lineWidth=4;for(let y=16;y<128;y+=32)for(let x=16;x<128;x+=32){g.beginPath();g.arc(x,y,9,0,7);g.stroke();g.beginPath();g.arc(x+16,y+16,3,0,7);g.fill()}},2,1),side:THREE.DoubleSide})});
const lappa=new THREE.CylinderGeometry(.25,.33,.72,14,1,true),wrap=new THREE.SphereGeometry(.245,14,10,0,Math.PI*2,0,Math.PI/2.1),knot=new THREE.SphereGeometry(.09,8,6),cap=new THREE.CylinderGeometry(.2,.235,.13,14);
function dressWoman(q){const m=pick(prints);mesh(lappa,m,0,.72,0,q);const h=mesh(wrap,m,0,2.05,-.02,q);h.rotation.x=-.28;mesh(knot,m,.04,2.3,-.04,q);
 for(const part of q.children)if(part.geometry===chest)part.material=m}
folk.forEach((f,i)=>{if(["Aminata","Fatmata","Isata","Mariama","Hawa","Kadiatu"].includes(f.name))dressWoman(f.g);else if(i%3===0)mesh(cap,pick([0x222222,0x0d3b7a,0xc62828,0xf5f5f5]),0,2.19,-.02,f.g);f.g.scale.set(rnd(.95,1.05),rnd(.93,1.06),rnd(.95,1.05))});
extras.forEach((e,i)=>{if(!e.police&&i%2===0)dressWoman(e.g);e.g.scale.setScalar(rnd(.93,1.05))});

// school children in uniform near the school
const pupils=[[2,-16],[3.2,-15],[1,-22],[4,-23]].map(([x,z],i)=>{const q=person(0xf5f5f5,i%2?0x1b5e20:0x0d3b7a,pick(skins));q.scale.setScalar(.62);q.position.set(x,.06,z);q.rotation.y=rnd(0,6);box(.34,.42,.18,i%2?0xc62828:0x1565c0,0,1.34,-.27,q);return q});

// soft shade under people, so they stand on the ground even when shadows are off
const shade=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,map:canvasTex(64,64,g=>{const r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,"#000000aa");r.addColorStop(1,"#00000000");g.fillStyle=r;g.clearRect(0,0,64,64);g.fillRect(0,0,64,64)})}),disc=new THREE.PlaneGeometry(1.1,1.1);
for(const q of [hero,...folk.map(f=>f.g),...extras.map(e=>e.g),...pupils]){const s=new THREE.Mesh(disc,shade);s.rotation.x=-Math.PI/2;s.position.y=.04;q.add(s)}
const frame4=extraFrame;
extraFrame=(dt,p)=>{frame4(dt,p);for(const q of pupils)q.visible=Math.abs(q.position.z-p.z)<90};

// ---- install as an app ----
let installer=null;
addEventListener("beforeinstallprompt",e=>{e.preventDefault();installer=e});
const settings2=VIEWS.settings;
VIEWS.settings=b=>{if(!window.SaloneAndroid){if(installer)act(b,"📲 Install this app",()=>{installer.prompt();installer=null});
  else line(b,"To install: open your browser menu and tap “Add to Home screen” or “Install app”.");
  const a=el("a","Download the Android app (APK)");a.href="https://github.com/baklash14-creator/mama-care-/releases/download/salone-life-android/Salone-Life.apk";b.append(a)}
 settings2(b)};
if("serviceWorker" in navigator&&location.protocol==="https:"&&!/claude/.test(location.host))navigator.serviceWorker.register("sw.js").catch(()=>{});
