// Human anatomy: sculpted heads with painted faces, shaped limbs and torso, hands with fingers, real shoes and hair.
"use strict";
const HUMAN=(()=>{
const V=(x,y,z)=>new THREE.Vector3(x,y,z),gauss=(a,w)=>Math.exp(-a*a/(w*w)),TAU=Math.PI*2;
function build(pos,uv,idx){const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
// smooth tube through oval cross-sections: [y, half width, half depth, forward shift]
function loft(rings,seg=14){const pos=[],uv=[],idx=[],n=rings.length;
 for(let i=0;i<n;i++){const [y,rx,rz,cz=0]=rings[i];for(let j=0;j<=seg;j++){const a=j/seg*TAU;pos.push(Math.sin(a)*rx,y,Math.cos(a)*rz+cz);uv.push(j/seg,i/(n-1))}}
 for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;idx.push(a,a+1,b,a+1,b+1,b)}
 return build(pos,uv,idx)}
function join(list){const pos=[],uv=[],idx=[];let base=0;for(const g of list){const p=g.attributes.position;pos.push(...p.array);uv.push(...g.attributes.uv.array);for(const i of g.index.array)idx.push(i+base);base+=p.count}return build(pos,uv,idx)}

// ---- body ----
const chest=loft([[-.36,.19,.19],[-.3,.183,.185],[-.2,.172,.182],[-.08,.188,.2],[.05,.212,.222,.012],[.15,.228,.228,.016],[.23,.236,.21,.006],[.29,.215,.182],[.34,.155,.15],[.385,.082,.108],[.4,.02,.03]],18);
const hips=loft([[-.19,.02,.03],[-.15,.13,.1],[-.07,.215,.145,-.012],[.02,.222,.15,-.012],[.09,.207,.137],[.135,.198,.13],[.14,.02,.02]],16);
const thigh=loft([[-.27,.02,.02],[-.245,.062,.064],[-.18,.069,.072],[-.06,.087,.092],[.08,.104,.11],[.19,.112,.118],[.25,.095,.1],[.28,.02,.02]]);
const shin=loft([[-.45,.02,.02],[-.42,.045,.048],[-.3,.047,.052],[-.14,.064,.076,-.012],[.04,.075,.086,-.01],[.15,.064,.068],[.22,.066,.07],[.265,.035,.04]]);
const upper=loft([[-.215,.02,.02],[-.19,.042,.044],[-.1,.049,.055],[.02,.057,.062],[.1,.066,.07],[.165,.066,.068],[.2,.04,.042],[.215,.01,.01]],12);
const lower=loft([[-.19,.022,.018],[-.165,.031,.025],[-.08,.04,.035],[.04,.052,.049],[.12,.05,.049],[.17,.042,.042],[.195,.01,.01]],12);
const neck=loft([[-.09,.078,.08],[-.03,.064,.068],[.04,.058,.064,.004],[.11,.062,.068,.008]],12);
// hand: palm, four fingers and a thumb in one piece (hangs down from the wrist at y=0)
const finger=(x,len,r,z=0)=>loft([[-len,.002,.002],[-len+.008,r*.8,r*.8],[-len*.5,r,r],[0,r*1.05,r*1.05]],6).translate(x,-.068,z);
function hand(side){const palm=loft([[-.08,.028,.012],[-.05,.037,.017],[-.015,.032,.019],[.02,.023,.019]],10),
 th=finger(0,.05,.011).translate(0,.068,0).rotateZ(side*.55).translate(side*.031,-.025,.008);
 return join([palm,th,...[-.025,-.008,.009,.025].map((x,i)=>finger(x,[.05,.064,.068,.056][side>0?i:3-i],.0082))])}
const hands=[hand(1),hand(-1)];
// shoe with a sole, heel and rounded toe (points forward)
const shoe=(()=>{const g=loft([[-.085,.008,.01,0],[-.07,.052,.05,0],[-.02,.06,.058,0],[.06,.066,.05,-.006],[.13,.064,.038,-.018],[.168,.044,.026,-.028],[.18,.008,.008,-.032]],12);g.rotateX(Math.PI/2);return g.translate(0,0,.0)})();

// ---- head ----
const A=.118,B=.165,C=.132;
// s: angle left/right of the nose, t: angle down from the crown
function headPoint(s,t,k=1){const d=V(Math.sin(s)*Math.sin(t),Math.cos(t),Math.cos(s)*Math.sin(t)),low=Math.max(0,-d.y),front=Math.max(0,d.z);
 let x=d.x*A*(1-.34*low*low),y=d.y*B,z=d.z*C;
 if(d.z<0)z*=1-.38*low;else z+=.014*low*low*front;
 if(k===1&&front>0){const eye=gauss(Math.abs(s)-.36,.17)*gauss(t-1.55,.13);
  z+=-.013*eye+.007*gauss(s,.75)*gauss(t-1.38,.09)
   +(.012*gauss(s,.09)*gauss(t-1.68,.2))+(.024*gauss(s,.13)*gauss(t-1.85,.09))+.008*gauss(Math.abs(s)-.13,.08)*gauss(t-1.89,.06)
   +.009*gauss(s,.24)*gauss(t-2.14,.05)+.008*gauss(s,.22)*gauss(t-2.25,.055)-.004*gauss(s,.2)*gauss(t-2.19,.028)+.006*gauss(s,.3)*gauss(t-2.55,.16);
  x*=1+.05*gauss(t-1.8,.25)*front}
 return V(x*k,y*k,z*k)}
// more points on the face, where the detail is
const bend=(i,n)=>{const s=(i/n*2-1)*Math.PI;return s-.62*Math.sin(s)};
function grid(w,h,angleT,k){const pos=[],uv=[],idx=[];
 for(let j=0;j<=h;j++)for(let i=0;i<=w;i++){const s=bend(i,w),t=angleT(j/h,s),p=headPoint(s,t,k);pos.push(p.x,p.y,p.z);uv.push((s+Math.PI/2)/TAU,1-t/Math.PI)}
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const a=j*(w+1)+i,b=a+w+1;idx.push(a,b,a+1,a+1,b,b+1)}
 return build(pos,uv,idx)}
function ear(side){const g=new THREE.SphereGeometry(1,8,8);g.scale(.014,.038,.025);g.translate(side*.117,-.008,-.008);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,.75,.5);return g}
const headGeo=join([grid(36,30,v=>{const t=v*Math.PI;return t+.22*Math.sin(2*t)},1),ear(1),ear(-1)]);

const faces={};
function headMat(skin){if(faces[skin])return faces[skin];
 const k=document.createElement("canvas");k.width=512;k.height=256;const g=k.getContext("2d");
 const hex=n=>"#"+n.toString(16).padStart(6,"0"),oval=(x,y,w,h,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,r,0,7);g.fill()},
  soft=(x,y,r,c)=>{const p=g.createRadialGradient(x,y,0,x,y,r);p.addColorStop(0,c);p.addColorStop(1,c.slice(0,7)+"00");g.fillStyle=p;g.fillRect(x-r,y-r,2*r,2*r)};
 g.fillStyle=hex(skin);g.fillRect(0,0,512,256);
 for(let i=0;i<2600;i++){g.fillStyle=i%2?"#00000012":"#ffd9b00c";g.fillRect(Math.random()*512,Math.random()*256,2,2)}
 soft(128,88,34,"#ffd2a020");soft(128,147,9,"#ffd2a038");
 for(const d of [-1,1]){const x=128+d*29;soft(x,121,19,"#1a0a0455");soft(x+d*10,147,22,"#7a1f1022");
  oval(x,124,10.5,5,"#d9cfc6");g.save();g.beginPath();g.ellipse(x,124,10.5,5,0,0,7);g.clip();oval(x,124,5,5,"#3a1f10");oval(x,124,2.3,2.3,"#080302");oval(x-1.6,122.2,1.3,1.3,"#ffffff");g.restore();
  g.lineCap="round";g.strokeStyle="#150a06";g.lineWidth=2.6;g.beginPath();g.moveTo(x-11.5,124.5);g.quadraticCurveTo(x,115.5,x+11.5,123.5);g.stroke();
  g.lineWidth=1;g.strokeStyle="#2a130b99";g.beginPath();g.moveTo(x-10,126);g.quadraticCurveTo(x,131,x+10,125.5);g.stroke();g.beginPath();g.moveTo(x-11,119);g.quadraticCurveTo(x,111,x+11,118.5);g.stroke();
  g.strokeStyle="#140905d0";g.lineWidth=3.6;g.beginPath();g.moveTo(x-d*12,112);g.quadraticCurveTo(x+d*1,105,x+d*14,111);g.stroke();
  oval(128+d*6,155,3,1.9,"#160804cc",d*.3);soft(128+d*11,152,7,"#1a0a0440")}
 soft(128,159,12,"#1a0a0438");
 // lips
 g.fillStyle="#5a2622";g.beginPath();g.moveTo(108,177);g.quadraticCurveTo(120,169,128,173);g.quadraticCurveTo(136,169,148,177);g.quadraticCurveTo(128,180,108,177);g.fill();
 g.fillStyle="#7c3f37";g.beginPath();g.moveTo(108,177);g.quadraticCurveTo(128,180,148,177);g.quadraticCurveTo(128,193,108,177);g.fill();
 oval(128,183,9,2,"#ffffff1c");g.strokeStyle="#24090799";g.lineWidth=1.5;g.beginPath();g.moveTo(108,177);g.quadraticCurveTo(128,180.5,148,177);g.stroke();soft(128,194,14,"#1a0a0433");
 const map=new THREE.CanvasTexture(k);map.encoding=THREE.sRGBEncoding;map.anisotropy=8;
 const m=new THREE.MeshLambertMaterial({map});m.userData.skin=skin;return faces[skin]=m}

// ---- hair ----
const curls=(()=>{const k=document.createElement("canvas");k.width=k.height=128;const g=k.getContext("2d");g.fillStyle="#1b1411";g.fillRect(0,0,128,128);
 for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?"#060403":"#362a24";g.beginPath();g.arc(Math.random()*128,Math.random()*128,1+Math.random()*1.6,0,7);g.fill()}
 const t=new THREE.CanvasTexture(k);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(4,2);t.encoding=THREE.sRGBEncoding;return t})();
const hairMat=new THREE.MeshLambertMaterial({map:curls,side:THREE.DoubleSide});
// hairline: high over the forehead, around the ears, low at the neck
const line=s=>{const a=Math.abs(s);return a<.55?.82+a*a*.45:a<1.25?.96+(a-.55)*.75:a<1.9?1.49+(a>1.7?(a-1.7)*2.6:0):2.1};
const cap=k=>grid(32,10,(v,s)=>v*line(s),k);
const ballAt=(r,x,y,z,sy=1)=>{const g=new THREE.SphereGeometry(r,10,8);g.scale(1,sy,1);g.translate(x,y,z);return g};
const braids=[];for(let i=0;i<9;i++){const s=Math.PI+(i-4)*.27,p=headPoint(s,1.75,1.07);braids.push(loft([[-.19,.006,.006],[-.16,.015,.015],[.02,.018,.018],[.05,.008,.008]],6).translate(p.x,p.y,p.z))}
const hair={crop:cap(1.035),low:cap(1.018),afro:join([cap(1.17)]),bun:join([cap(1.05),ballAt(.072,0,.14,-.085)]),braids:join([cap(1.06),...braids])};
// wrapped cloth skirt (lappa), for women
const lappa=loft([[-.62,.212,.14],[-.45,.212,.145],[-.2,.222,.165,-.008],[-.04,.24,.17,-.014],[.08,.214,.142],[.13,.2,.132]],18);
return {chest,hips,thigh,shin,upper,lower,neck,hands,shoe,headGeo,headMat,hair,hairMat,lappa}})();
