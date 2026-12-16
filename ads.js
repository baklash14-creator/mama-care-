// SL Connect and Game Boi posters: billboards and bus shelters along the road, and an app for each on the phone.
"use strict";
function adCanvas(w,h,ad){
 const k=document.createElement("canvas");k.width=w;k.height=h;const g=k.getContext("2d"),land=w>h,u=land?1:.62;
 const rr=(x,y,ww,hh,r,fill)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+ww,y,x+ww,y+hh,r);g.arcTo(x+ww,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+ww,y,r);g.closePath();g.fillStyle=fill;g.fill()};
 const tx=(s,x,y,size,col,al,wt)=>{g.font=(wt||800)+" "+size+"px system-ui,sans-serif";g.fillStyle=col;g.textAlign=al||"left";g.textBaseline="middle";g.fillText(s,x,y)};
 const bg=g.createLinearGradient(0,0,w,h);bg.addColorStop(0,ad.c1);bg.addColorStop(1,ad.c2);g.fillStyle=bg;g.fillRect(0,0,w,h);
 const gl=g.createRadialGradient(w*.85,h*.15,0,w*.85,h*.15,Math.max(w,h)*.6);gl.addColorStop(0,ad.glow+"66");gl.addColorStop(1,ad.glow+"00");g.fillStyle=gl;g.fillRect(0,0,w,h);
 g.strokeStyle="#ffffff10";g.lineWidth=2;for(let i=-h;i<w;i+=40){g.beginPath();g.moveTo(i,h);g.lineTo(i+h,0);g.stroke()}
 ad.art(g,rr,tx,land,w,h);
 const big=land?96:84,y0=land?120:110;
 g.font="900 "+big+"px system-ui,sans-serif";
 if(land){tx(ad.a,56,y0,big,"#fff","left",900);const a=g.measureText(ad.a+" ").width;tx(ad.b,56+a,y0,big,ad.accent,"left",900);tx(ad.tag,58,225,36,"#fff","left",700);
  ad.points.forEach((s,i)=>{g.beginPath();g.arc(70,292+i*46,9,0,7);g.fillStyle=ad.accent;g.fill();tx(s,92,292+i*46,28,"#e8f2f0","left",600)});
  rr(56,440,360,56,28,ad.accent);tx(ad.cta,236,469,26,ad.c2,"center",800)}
 else{const a=g.measureText(ad.a+" ").width,b=g.measureText(ad.b).width,x0=(w-a-b)/2;tx(ad.a,x0,y0,big,"#fff","left",900);tx(ad.b,x0+a,y0,big,ad.accent,"left",900);tx(ad.tag,w/2,200,28,"#fff","center",700);
  ad.points.forEach((s,i)=>{g.beginPath();g.arc(70,610+i*36,7,0,7);g.fillStyle=ad.accent;g.fill();tx(s,88,610+i*36,21,"#e8f2f0","left",600)});
  rr(w/2-150,716,300,44,22,ad.accent);tx(ad.cta,w/2,738,21,ad.c2,"center",800)}
 return k}
// a phone-style picture for each ad
const artConnect=(g,rr,tx,land,w,h)=>{const px=land?700:146,py=land?36:260,pw=land?240:220,ph=land?444:330;rr(px,py,pw,ph,32,"#0b0f14");rr(px+8,py+10,pw-16,ph-20,26,"#0b3a5e");
 tx("Chats",px+pw/2,py+44,16,"#bfdcf0","center",600);[["Mama Sia","Wi go meet na Abacha"],["Kadi","Dɔn pe di fɛs"],["Bro Sorie","Poda-poda dɔn kam"]].forEach((r,i)=>{if(py+70+i*62+52>py+ph-12)return;rr(px+16,py+70+i*62,pw-32,52,12,"#ffffff16");g.fillStyle="#2bb8ff";g.beginPath();g.arc(px+42,py+96+i*62,14,0,7);g.fill();tx(r[0],px+66,py+88+i*62,14,"#fff","left",700);tx(r[1],px+66,py+108+i*62,12,"#bfdcf0","left",500)})};
const artBoi=(g,rr,tx,land,w,h)=>{const px=land?690:116,py=land?40:250,pw=land?260:280,ph=land?430:340;rr(px,py,pw,ph,36,"#2a2f55");rr(px+14,py+16,pw-28,ph*.5,12,"#8bac0f");rr(px+28,py+30,pw-56,ph*.5-28,6,"#9bbc0f");
 g.fillStyle="#0f380f";for(let i=0;i<5;i++)g.fillRect(px+44+i*34,py+ph*.32,22,22);g.fillRect(px+pw/2-12,py+46,24,24);
 g.fillStyle="#1b1d3a";g.fillRect(px+34,py+ph*.64,18,56);g.fillRect(px+18,py+ph*.64+19,50,18);
 g.fillStyle="#e0245e";g.beginPath();g.arc(px+pw-70,py+ph*.64+46,17,0,7);g.fill();g.beginPath();g.arc(px+pw-36,py+ph*.64+24,17,0,7);g.fill()};
const ADS={
 connect:{a:"SL",b:"Connect",tag:"Stay connected across Salone",points:["Chat with family and friends","Share news from your town","Free to join"],cta:"SL Connect",c1:"#0b3a5e",c2:"#06182a",glow:"#2bb8ff",accent:"#2bb8ff",art:artConnect,name:"SL Connect"},
 boi:{a:"GAME",b:"BOI",tag:"Tournaments with real prizes",points:["Join a tournament","Pay the entry fee by mobile money","Win and get paid out"],cta:"Play Game Boi",c1:"#35205e",c2:"#120a26",glow:"#e0245e",accent:"#ffd23f",art:artBoi,name:"Game Boi"}};
const adMat=(ad,w,h)=>{const t=new THREE.CanvasTexture(adCanvas(w,h,ad));t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return new THREE.MeshBasicMaterial({map:t})};
const AD_L={},AD_P={};for(const k in ADS){AD_L[k]=adMat(ADS[k],1024,512);AD_P[k]=adMat(ADS[k],512,768)}
function adBoard(k,x,z,face){const ry=face<0?-Math.PI/2:Math.PI/2;for(const dz of [-3,3])box(.3,7,.3,0x555a60,x,3.5,z+dz);box(.3,4.2,8.4,0x15191d,x,5.2,z);plane(8,4,AD_L[k],x+face*.17,5.2,z,ry);for(const dz of [-2.5,0,2.5])box(.5,.12,.12,0x333333,x+face*.4,7.45,z+dz)}
function adShelter(k,x,z,face){const d=face<0?1:-1,ry=face<0?-Math.PI/2:Math.PI/2;box(.1,2.4,3.6,0x1d2a33,x+d*1.4,1.4,z);plane(1.5,2.25,AD_P[k],x+d*1.33,1.5,z,ry);for(const o of [-1.8,1.8])box(.12,2.6,.12,0x333333,x-d*1.2,1.3,z+o);box(3,.12,4,0x2b3640,x,2.7,z);box(.6,.1,3,0x8a6a45,x+d*.9,.5,z)}
for(const [k,z,f] of [["connect",48,-1],["connect",-208,-1],["boi",-48,-1],["boi",-240,1]])at(z,()=>adBoard(k,f<0?23:-3.9,z,f));
for(const [k,z] of [["connect",-50],["connect",-100],["boi",40],["boi",-140]])at(z,()=>adShelter(k,21.5,z,-1));
// the phone apps
APPS.push(["slconnect","📡","SL Connect"],["gameboi","🎮","Game Boi"]);
const adView=(k,text,label,fn)=>b=>{const c=adCanvas(512,768,ADS[k]);c.style.cssText="width:100%;border-radius:14px;margin:6px 0";c.setAttribute("role","img");c.setAttribute("aria-label",ADS[k].name+" poster");b.append(c);line(b,text);if(fn)act(b,label,fn)};
VIEWS.slconnect=adView("connect","SL Connect keeps people in Sierra Leone in touch. Chat with family and friends and share news from your town.","Send a hello to Mama Sia",()=>{S.xp+=5;toast("Mama Sia: “Tenki! Wi go meet.”")});
VIEWS.gameboi=adView("boi","Game Boi runs tournaments. Pay the entry fee by mobile money, play, and winners get their prize paid out.","Practice round, Le 10",()=>{if(!pay(10))return;S.xp+=20;S.en=Math.max(0,S.en-5);toast("Good game! +20 xp")});
