// Real-looking scenery: leafy tree crowns, forested hills, full palm fronds and building ledges.
"use strict";
const NATURE=(()=>{
const R=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
const tex=(w,h,draw)=>{const k=document.createElement("canvas");k.width=w;k.height=h;draw(k.getContext("2d"));const t=new THREE.CanvasTexture(k);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const leaf=(g,x,y,l,w,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(0,-w,l,0);g.quadraticCurveTo(0,w,-l,0);g.fill();g.strokeStyle="#ffffff30";g.lineWidth=1;g.beginPath();g.moveTo(-l,0);g.lineTo(l,0);g.stroke();g.restore()};
const greens=["#2f6b22","#3f8a2c","#59a03a","#2a5a1e","#6fae40"];
// a sprig of leaves with see-through gaps
const sprig=tex(128,128,g=>{for(let i=0;i<46;i++){const a=R(0,TAU),r=Math.sqrt(Math.random())*48;leaf(g,64+Math.cos(a)*r,64+Math.sin(a)*r,R(9,15),R(6,9),R(0,TAU),greens[i%5])}});
const leafMat=new THREE.MeshLambertMaterial({map:sprig,alphaTest:.45,side:THREE.DoubleSide,emissive:0x0b1a06});
// one crown: many sprigs scattered through a ball, lit as if the ball were solid
function crown(n){const pos=[],nor=[],uv=[],v=new THREE.Vector3(),a=new THREE.Vector3(),b=new THREE.Vector3();
 for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,r=Math.sqrt(1-y*y),t=i*2.39996;v.set(Math.cos(t)*r,y,Math.sin(t)*r);const c=v.clone().multiplyScalar(R(.6,1));
  a.set(R(-1,1),R(-1,1),R(-1,1)).normalize();b.crossVectors(a,v).normalize();a.crossVectors(v,b).normalize().add(v.clone().multiplyScalar(R(-.5,.5))).normalize();const s=R(.3,.44);
  const q=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(const [i1,j1] of q){pos.push(c.x+(a.x*i1+b.x*j1)*s,c.y+(a.y*i1+b.y*j1)*s,c.z+(a.z*i1+b.z*j1)*s);const m=v.clone();m.y+=.5;m.normalize();nor.push(m.x,m.y,m.z);uv.push((i1+1)/2,(j1+1)/2)}}
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));return g}
const tree=crown(80);

// palm frond: a stem with long thin leaflets
const frondMat=new THREE.MeshLambertMaterial({map:tex(128,256,g=>{g.lineCap="round";for(let y=6;y<244;y+=5){const t=y/256,w=Math.sin(t*Math.PI*.92+.12)*60;for(const s of [-1,1]){g.strokeStyle=greens[(y/5+(s>0?2:0))%5|0]||greens[1];g.lineWidth=R(3.2,4.6);g.beginPath();g.moveTo(64,y);g.quadraticCurveTo(64+s*w*.6,y+8,64+s*w,y+R(20,30));g.stroke()}}g.strokeStyle="#8a8f3a";g.lineWidth=5;g.beginPath();g.moveTo(64,0);g.lineTo(64,250);g.stroke()}),side:THREE.DoubleSide,alphaTest:.4,emissive:0x0b1a06});

// hills: forest canopy, red earth paths and an uneven outline
const forest=tex(512,256,g=>{g.fillStyle="#3c6b33";g.fillRect(0,0,512,256);
 for(let i=0;i<9;i++){const x=R(0,512),y=R(90,250),p=g.createRadialGradient(x,y,0,x,y,R(14,34));p.addColorStop(0,"#9a5a34cc");p.addColorStop(1,"#9a5a3400");g.fillStyle=p;g.fillRect(x-40,y-40,80,80)}
 for(let i=0;i<2600;i++){const x=R(0,512),y=R(0,256),r=R(2,5.5);g.fillStyle="#17300f88";g.beginPath();g.arc(x+1.5,y+2,r,0,TAU);g.fill();g.fillStyle=["#2f5e28","#477a37","#598c3f","#35692e","#6b9447"][i%5];g.beginPath();g.arc(x,y,r,0,TAU);g.fill()}});
const hillMat=new THREE.MeshLambertMaterial({map:forest});
function hill(r,h){const g=new THREE.ConeGeometry(r,h,40,12,true),p=g.attributes.position,p1=R(0,9),p2=R(0,9);
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=y/h+.5,a=Math.atan2(z,x),
   k=1+.1*Math.sin(a*3+p1+t*4)+.06*Math.sin(a*7+p2-t*9)+.16*Math.sin(t*Math.PI)*(1-t*.5);
  p.setXYZ(i,x*k,y-(t>.85?(t-.85)*h*.45:0),z*k)}
 g.computeVertexNormals();return g}

// floor ledges that stick out from a building, so walls are not flat
function ledges(x,z,w,h,d){for(const f of [.7,.39])box(w+.22,.09,d+.22,0xd9d2c2,x,h*f,z);if(Math.random()<.35){mesh(new THREE.CylinderGeometry(.6,.6,1,12),0x1f2a33,x+w*.2,h+1.9,z+d*.2);box(.12,1.4,.12,0x555555,x+w*.2,h+.8,z+d*.2)}}
return {leafMat,tree,frondMat,hill,hillMat,ledges}})();
