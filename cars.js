// Realistic vehicle parts: rounded bodies with wheel arches, real tyres and alloy rims, trim, mirrors and number plates.
"use strict";
const CARS=(()=>{
const chrome=new THREE.MeshPhongMaterial({color:0x9aa1aa,shininess:110,specular:0xffffff}),
 trimMat=new THREE.MeshLambertMaterial({color:0x0c0c0d});
function join(list){const pos=[],nor=[],uv=[];for(const g0 of list){const g=g0.index?g0.toNonIndexed():g0;pos.push(...g.attributes.position.array);nor.push(...g.attributes.normal.array);uv.push(...g.attributes.uv.array)}
 const out=new THREE.BufferGeometry();out.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));out.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));out.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));return out}
const bx=(w,h,d,x,y,z)=>new THREE.BoxGeometry(w,h,d).translate(x,y,z);

// side profile [z,y] with softened corners; arches are cut into the bottom edge where the wheels are
function shape(pts,arches,soft=.14){const list=[];
 for(let i=0;i<pts.length;i++){const [x,y]=pts[i],[nx,ny]=pts[(i+1)%pts.length];list.push([x,y]);
  if(arches&&i===0)for(const [c,r,cy] of [...arches].sort((a,b)=>a[0]-b[0])){const dy=y-cy,half=Math.sqrt(Math.max(0,r*r-dy*dy)),a0=Math.asin(Math.max(-1,Math.min(1,dy/r)));
   if(c-half<=x||c+half>=nx)continue;for(let k=0;k<=10;k++){const a=Math.PI-a0-(Math.PI-2*a0)*k/10;list.push([c+Math.cos(a)*r,cy+Math.sin(a)*r,1])}}}
 const s=new THREE.Shape(),n=list.length,toward=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,t=Math.min(soft,d*.45)/d;return [a[0]+dx*t,a[1]+dy*t]};
 for(let i=0;i<n;i++){const p=list[i],a=toward(p,list[(i+n-1)%n]),b=toward(p,list[(i+1)%n]);
  if(p[2]){i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]);continue}
  i?s.lineTo(a[0],a[1]):s.moveTo(a[0],a[1]);s.quadraticCurveTo(p[0],p[1],b[0],b[1])}
 return s}

// wheels: axle along y, like a cylinder
const tyres={},rims={};
function tyre(r){return tyres[r]||(tyres[r]=new THREE.LatheGeometry([[0,-.11],[.6,-.11],[.66,-.15],[.86,-.165],[.97,-.12],[1,-.06],[1,.06],[.97,.12],[.86,.165],[.66,.15],[.6,.11],[0,.11]].map(([x,y])=>new THREE.Vector2(x*r,y)),22))}
function rim(r){if(rims[r])return rims[r];const list=[];
 for(const s of [-1,1]){list.push(new THREE.TorusGeometry(r*.58,r*.055,6,22).rotateX(Math.PI/2).translate(0,s*.145,0),new THREE.CylinderGeometry(r*.16,r*.16,.05,10).translate(0,s*.15,0));
  for(let i=0;i<5;i++)list.push(bx(r*.5,.03,r*.13,r*.34,s*.135,0).rotateY(i*Math.PI*.4))}
 const g=join(list);g.userData.wheel=r;return rims[r]=g}

const plates=["AKM 214","WRD 508","BOA 731","KNM 462","FNA 905"].map(t=>{const k=document.createElement("canvas");k.width=128;k.height=40;const g=k.getContext("2d");g.fillStyle="#f4f4ee";g.fillRect(0,0,128,40);g.strokeStyle="#111";g.lineWidth=3;g.strokeRect(2,2,124,36);g.fillStyle="#111";g.font="900 24px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(t,64,21);
 const tx=new THREE.CanvasTexture(k);tx.encoding=THREE.sRGBEncoding;return new THREE.MeshBasicMaterial({map:tx})});
const plateG=new THREE.PlaneGeometry(.52,.16),add=(g,geo,m)=>{const o=new THREE.Mesh(geo,m);o.castShadow=false;o.receiveShadow=true;g.add(o);return o};

// front, back and side details. w: width, l: half length, y: lamp height, m: [z,y] of the mirrors, seams: door lines
function trim(g,{w,l,y,m,seams=[],top}){const dark=[],bright=[];
 dark.push(bx(w*.34,.16,.05,0,y-.04,l+.1),bx(w*.94,.17,.14,0,y-.26,l+.05),bx(w*.94,.17,.14,0,y-.26,-l-.05));
 for(let i=-2;i<=2;i++)bright.push(bx(w*.32,.012,.02,0,y-.04+i*.03,l+.13));
 for(const s of [-1,1]){const x=s*(w/2+.006);
  if(m){dark.push(bx(.2,.04,.05,x+s*.08,m[1],m[0]),bx(.09,.13,.2,x+s*.19,m[1]+.05,m[0]))}
  for(const z of seams){dark.push(bx(.008,top-.55,.018,x,(top+.55)/2,z));bright.push(bx(.02,.04,.18,x,top-.12,z-.2))}
  dark.push(bx(.06,.14,l*.95,s*(w/2-.02),.4,0));
  bright.push(bx(.4,.19,.03,s*w*.32,y,l+.075))}
 add(g,join(dark),trimMat);add(g,join(bright),chrome);
 const p=plates[Math.random()*plates.length|0];for(const s of [1,-1]){const q=add(g,plateG,p);q.position.set(0,y-.2,s*(l+.135));if(s<0)q.rotation.y=Math.PI}}
return {shape,tyre,rim,trim,chrome,trimMat,join,bx}})();
