// SL Pay posters on billboards and bus shelters, and an SL Pay app on the phone.
"use strict";
const SLPAY_URL="https://slpay.vercel.app/";

function posterCanvas(w,h){
 const k=document.createElement("canvas");k.width=w;k.height=h;const g=k.getContext("2d"),land=w>h;
 const rr=(x,y,ww,hh,r,fill)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+ww,y,x+ww,y+hh,r);g.arcTo(x+ww,y+hh,x,y+hh,r);g.arcTo(x,y+hh,x,y,r);g.arcTo(x,y,x+ww,y,r);g.closePath();g.fillStyle=fill;g.fill()};
 const tx=(s,x,y,size,col,al,wt)=>{g.font=(wt||800)+" "+size+"px system-ui,sans-serif";g.fillStyle=col;g.textAlign=al||"left";g.textBaseline="middle";g.fillText(s,x,y)};
 const bg=g.createLinearGradient(0,0,w,h);bg.addColorStop(0,"#064a3c");bg.addColorStop(1,"#071b24");g.fillStyle=bg;g.fillRect(0,0,w,h);
 const gl=g.createRadialGradient(w*.85,h*.15,0,w*.85,h*.15,Math.max(w,h)*.6);gl.addColorStop(0,"#12e6a055");gl.addColorStop(1,"#12e6a000");g.fillStyle=gl;g.fillRect(0,0,w,h);
 g.strokeStyle="#ffffff10";g.lineWidth=2;for(let i=-h;i<w;i+=40){g.beginPath();g.moveTo(i,h);g.lineTo(i+h,0);g.stroke()}
 // a phone showing the wallet
 const px=land?700:146,py=land?36:250,pw=land?240:220,ph=land?444:340;
 rr(px,py,pw,ph,32,"#0b0f14");rr(px+8,py+10,pw-16,ph-20,26,"#0e3b33");
 tx("Balance",px+pw/2,py+46,15,"#bfe0d5","center",600);tx("NLe 1,250",px+pw/2,py+84,34,"#12e6a0","center");
 const bw=(pw-56)/2;rr(px+22,py+118,bw,40,12,"#12e6a0");rr(px+pw/2+6,py+118,bw,40,12,"#ffffff22");
 tx("Send",px+22+bw/2,py+139,17,"#071b24","center");tx("Add money",px+pw/2+6+bw/2,py+139,15,"#fff","center");
 [["Mama Sia","-NLe 40"],["Salary","+NLe 600"],["School fees","-NLe 150"],["Osusu","-NLe 50"]].forEach((r,i)=>{
  if(py+180+i*50+40>py+ph-12)return;rr(px+18,py+180+i*50,pw-36,40,10,"#ffffff12");
  tx(r[0],px+30,py+200+i*50,15,"#fff","left",600);tx(r[1],px+pw-30,py+200+i*50,15,r[1][0]==="+"?"#12e6a0":"#ffb4a8","right",700)});
 const points=["Send and request money","Pay school fees","Save with Osusu"];
 if(land){
  g.font="900 150px system-ui,sans-serif";const a=g.measureText("SL ").width;
  tx("SL",56,130,150,"#fff","left",900);tx("Pay",56+a,130,150,"#12e6a0","left",900);
  tx("Mobile money made in Salone",58,235,38,"#eafff6","left",700);
  points.forEach((s,i)=>{g.beginPath();g.arc(70,300+i*46,9,0,7);g.fillStyle="#12e6a0";g.fill();tx(s,92,300+i*46,28,"#bfe0d5","left",600)});
  rr(56,432,330,56,28,"#12e6a0");tx("slpay.vercel.app",221,461,26,"#071b24","center",800)}
 else{
  g.font="900 110px system-ui,sans-serif";const a=g.measureText("SL ").width,b=g.measureText("Pay").width,x0=(w-a-b)/2;
  tx("SL",x0,100,110,"#fff","left",900);tx("Pay",x0+a,100,110,"#12e6a0","left",900);
  tx("Mobile money",w/2,185,34,"#eafff6","center",700);tx("made in Salone",w/2,225,34,"#12e6a0","center",700);
  points.forEach((s,i)=>{g.beginPath();g.arc(96,625+i*34,7,0,7);g.fillStyle="#12e6a0";g.fill();tx(s,114,625+i*34,21,"#bfe0d5","left",600)});
  rr(w/2-165,716,330,44,22,"#12e6a0");tx("slpay.vercel.app",w/2,738,22,"#071b24","center",800)}
 return k}
const posterMat=(w,h)=>{const t=new THREE.CanvasTexture(posterCanvas(w,h));t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return new THREE.MeshBasicMaterial({map:t})};
const POSTER_L=posterMat(1024,512),POSTER_P=posterMat(512,768);

// face: -1 faces toward -x (stand on the right pavement), +1 faces toward +x (left pavement)
function billboard(x,z,face){
 const ry=face<0?-Math.PI/2:Math.PI/2;
 for(const dz of [-3,3])box(.3,7,.3,0x555a60,x,3.5,z+dz);
 box(.3,4.2,8.4,0x15191d,x,5.2,z);plane(8,4,POSTER_L,x+face*.17,5.2,z,ry);
 for(const dz of [-2.5,0,2.5])box(.5,.12,.12,0x333333,x+face*.4,7.45,z+dz)}
function shelter(x,z,face){
 const d=face<0?1:-1,ry=face<0?-Math.PI/2:Math.PI/2;
 box(.1,2.4,3.6,0x1d2a33,x+d*1.4,1.4,z);plane(1.5,2.25,POSTER_P,x+d*1.33,1.5,z,ry);
 for(const o of [-1.8,1.8])box(.12,2.6,.12,0x333333,x-d*1.2,1.3,z+o);
 box(3,.12,4,0x2b3640,x,2.7,z);box(.6,.1,3,0x8a6a45,x+d*.9,.5,z)}

// ---- the phone app ----
APPS.push(["slpay","💸","SL Pay"]);
VIEWS.slpay=b=>{
 const c=posterCanvas(512,768);c.style.cssText="width:100%;border-radius:14px;margin:6px 0";c.setAttribute("role","img");c.setAttribute("aria-label","SL Pay poster: mobile money made in Salone");b.append(c);
 line(b,"SL Pay is a real mobile money wallet made in Sierra Leone. Send money, pay school fees and save in Leones.");
 const a=el("a","Open SL Pay · slpay.vercel.app");a.href=SLPAY_URL;a.target="_blank";a.rel="noopener";
 a.style.cssText="display:block;padding:13px 14px;border-radius:12px;background:#12e6a0;color:#071b24;text-align:center;font-weight:800;margin-top:10px;text-decoration:none";b.append(a);
 if(S.slpayDay===S.day)line(b,"You collected today's SL Pay cashback.");else act(b,"Collect SL Pay cashback, Le 25",()=>{S.slpayDay=S.day;S.money+=25;toast("SL Pay cashback +Le 25")})};
