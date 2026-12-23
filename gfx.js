// Graphics upgrade: sky with sun, clouds and stars; real day and night; textured, worn ground;
// reflective paint, glass and water; lit windows; soft contact shadows. Loaded last.
"use strict";
(()=>{
const lin=c=>new THREE.Color(c),mix=(a,b,t)=>a.clone().lerp(b,t),clamp=v=>Math.max(0,Math.min(1,v)),smooth=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};

// ---- sky: drawn by a shader so it changes smoothly with the hour and the weather ----
const skyU={top:{value:lin(0x2f74c4)},hor:{value:lin(0xbfd9ea)},sunDir:{value:new THREE.Vector3(0,1,0)},sunCol:{value:lin(0xfff0cc)},cloudCol:{value:lin(0xffffff)},night:{value:0},cover:{value:0},time:{value:0}};
const skyShader=new THREE.ShaderMaterial({uniforms:skyU,side:THREE.BackSide,depthWrite:false,fog:false,toneMapped:false,
 vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`uniform vec3 top,hor,sunDir,sunCol,cloudCol;uniform float night,cover,time;varying vec3 d;
 float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
 float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
 void main(){vec3 v=normalize(d);float up=max(v.y,0.);
  vec3 c=mix(hor,top,pow(up,.55));
  float s=max(dot(v,sunDir),0.);c+=sunCol*(smoothstep(.9990,.9996,s)*1.2+pow(s,24.)*.28)*(1.-cover);
  if(night>0.){vec2 g=v.xz/(up+.35)*130.;c+=vec3(step(.994,h(floor(g)))*smoothstep(.45,.1,length(fract(g)-.5))*night*smoothstep(.03,.25,up)*(1.-cover));}
  float k=fbm(v.xz/(up+.16)*1.7+vec2(time*.008,0.));
  float m=smoothstep(.52-cover*.4,.82-cover*.3,k)*smoothstep(.0,.14,up);
  c=mix(c,cloudCol*(1.05-.3*smoothstep(.55,.9,k)),m*.92);
  gl_FragColor=vec4(c,1.);}`});
dome.material=skyShader;
if(typeof clouds!=="undefined")cloudMat.visible=false;

// reflections come from the same sky, refreshed as the day moves on
const pmrem=new THREE.PMREMGenerator(renderer),envScene=new THREE.Scene(),envDome=new THREE.Mesh(new THREE.SphereGeometry(50,32,16),skyShader),shiny=new Set();
envScene.add(envDome);let env=null,envKey="";
function refreshEnv(){const key=(S.hour|0)+":"+Math.round((typeof wet==="number"?wet:0)*3);if(key===envKey)return;envKey=key;
 const next=pmrem.fromScene(envScene,0,.1,100);for(const m of shiny){m.envMap=next.texture;if(!env)m.needsUpdate=true}if(env)env.dispose();env=next}

// ---- materials ----
const noiseGLSL=`float gh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+1.),f.x),f.y);}`;
// stains and patches in world space, so repeated tiles stop looking repeated
function grime(m){m.onBeforeCompile=s=>{
  s.vertexShader="varying vec3 gW;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ngW=(modelMatrix*vec4(transformed,1.)).xyz;");
  s.fragmentShader="varying vec3 gW;\n"+noiseGLSL+"\n"+s.fragmentShader.replace("#include <map_fragment>","#include <map_fragment>\nvec2 q=gW.xz+gW.y*.7;diffuseColor.rgb*=.55+.6*gn(q*.23)+.3*gn(q*1.3);")};
 m.customProgramCacheKey=()=>"grime"}
const windows={};
function windowGlow(){return windows.t||(windows.t=canvasTex(256,256,g=>{g.fillStyle="#000";g.fillRect(0,0,256,256);
 [[0,0],[2,0],[1,1],[0,2],[2,2]].forEach(([i,j],k)=>{g.fillStyle=k%2?"#ffd58a":"#ffc466";g.fillRect(23+i*82,25+j*80,22,42);g.fillRect(48+i*82,25+j*80,23,42)})}))}
const lights=new Set(),done=new Map();
function upgrade(o){if(done.has(o))return done.get(o);let m=o;
 if(o.isMeshLambertMaterial&&o.map&&!o.transparent&&!o.alphaTest&&o.map.image&&o.map.image.width===256&&o.map.image.height===256){
  const g=o.map.image.getContext("2d"),p=g.getImageData(19,21,1,1).data,isWall=p[0]===244&&p[1]===241&&p[2]===234,
   q=g.getImageData(8,0,1,1).data,isRoof=!isWall&&o.map.repeat.x===2&&o.map.repeat.y===2;
  m=new THREE.MeshStandardMaterial({map:o.map,color:o.color.clone(),bumpMap:o.map,bumpScale:isRoof?.08:.035,roughness:isRoof?.45:.93,metalness:isRoof?.45:0,envMapIntensity:isRoof?.8:.3});
  o.map.anisotropy=renderer.capabilities.getMaxAnisotropy();
  if(isWall){m.emissive.set(0xffffff);m.emissiveMap=windowGlow();m.emissiveIntensity=0;lights.add(m)}else if(!isRoof){grime(m);m.color.multiplyScalar(.72)}
  if(isRoof)shiny.add(m)}
 else if(o.isMeshPhongMaterial&&!o.transparent){
  const isGlass=o===glass,isWater=o.color.equals(new THREE.Color("#1d7fb0").convertSRGBToLinear());
  m=new THREE.MeshStandardMaterial({color:o.color.clone(),roughness:isGlass?.06:isWater?.12:.28,metalness:isGlass?.9:isWater?.35:.3,envMapIntensity:isGlass?1.1:isWater?.9:.7});
  if(isGlass)m.color.set(0x56707f);
  if(isWater){m.normalMap=waves;m.normalScale.set(.7,.7)}
  shiny.add(m)}
 done.set(o,m);done.set(m,m);return m}
// ripples for the sea and rivers
const waves=(()=>{const N=128,k=document.createElement("canvas");k.width=k.height=N;const g=k.getContext("2d"),img=g.createImageData(N,N),T=Math.PI*2/N;
 const hgt=(x,y)=>Math.sin(T*(3*x+y))+.6*Math.sin(T*(2*x-5*y)+1.7)+.35*Math.sin(T*(9*x+7*y)+.4);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const v=new THREE.Vector3(hgt(x-1,y)-hgt(x+1,y),hgt(x,y-1)-hgt(x,y+1),1.4).normalize(),i=(y*N+x)*4;img.data.set([v.x*127+128,v.y*127+128,v.z*127+128,255],i)}
 g.putImageData(img,0,0);const t=new THREE.CanvasTexture(k);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(24,9);return t})();

// ---- soft shadows where people and vehicles touch the ground ----
const blobTex=canvasTex(64,64,g=>{g.clearRect(0,0,64,64);const p=g.createRadialGradient(32,32,4,32,32,31);p.addColorStop(0,"rgba(0,0,0,.6)");p.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=p;g.fillRect(0,0,64,64)});
const blobMat=new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false}),blobGeo=new THREE.PlaneGeometry(1,1),grounded=new WeakSet();
function ground(g,w,l,y){if(grounded.has(g))return;grounded.add(g);const m=new THREE.Mesh(blobGeo,blobMat);m.rotation.x=-Math.PI/2;m.position.y=y;m.scale.set(w,l,1);g.add(m)}
const shoe=mat(0x1c1a19);
function sweep(){
 scene.traverse(o=>{if(o.isMesh&&o!==dome&&!Array.isArray(o.material))o.material=upgrade(o.material);
  if(o.userData&&o.userData.leg){ground(o,1,.9,.03);for(const k of o.userData.knee)for(const c of k.children)if(c.geometry===ball&&c.material===mat(0xeeeeee))c.material=shoe}});
 for(const c of cars)ground(c.g,c.kind==="okada"?1.2:3,c.kind==="okada"?2.4:c.kind==="poda"?6.4:5.4,.09);envKey="";refreshEnv()}

// ---- light by the hour ----
const lamp=new THREE.PointLight(0xffb866,0,16,1.6);scene.add(lamp);
const DAY={top:lin(0x2a6fc0),hor:lin(0xb7d3e6)},GOLD={top:lin(0x4a6aa8),hor:lin(0xf2b27a)},NIGHT={top:lin(0x060b1c),hor:lin(0x1b2744)},GREY={top:lin(0x4b5661),hor:lin(0x7d8891)};
const bg=scene.fog.color;
function light(){const h=S.hour,w=typeof wet==="number"?wet:0,elev=Math.sin((h-6.2)/12.4*Math.PI),dayF=smooth(-.12,.3,elev),gold=clamp(1-Math.abs(elev)/.4),night=1-dayF,p=hero.position;
 const top=mix(mix(NIGHT.top,DAY.top,dayF),GOLD.top,gold*.8),hor=mix(mix(NIGHT.hor,DAY.hor,dayF),GOLD.hor,gold*.85);
 top.lerp(mix(NIGHT.top,GREY.top,dayF),w*.9);hor.lerp(mix(NIGHT.hor,GREY.hor,dayF),w*.9);
 skyU.top.value.copy(top);skyU.hor.value.copy(hor);skyU.night.value=night;skyU.cover.value=w;skyU.time.value=performance.now()/1000;
 skyU.cloudCol.value.copy(mix(mix(lin(0x252f48),lin(0xffffff),dayF),lin(0xffc79a),gold*.7)).lerp(mix(lin(0x151a24),lin(0x6b747e),dayF),w);
 bg.copy(hor);scene.background.copy(hor);
 const a=(h-6.2)/12.4*Math.PI,dir=new THREE.Vector3(Math.cos(a)*.75,Math.max(.12,elev),.45).normalize();
 skyU.sunDir.value.copy(dir);skyU.sunCol.value.copy(mix(lin(0xfff0cc),lin(0xff9a4d),gold));
 // by night the same light acts as a dim blue moon
 sun.position.copy(p).addScaledVector(dir,48);
 sun.color.copy(mix(mix(lin(0x8fa8e0),lin(0xfff0d8),dayF),lin(0xffa860),gold*.75));
 sun.intensity=(.22+1.13*dayF)*(1-.72*w);
 sky.color.copy(mix(mix(lin(0x55689c),lin(0xcfe2ff),dayF),lin(0xffc9a0),gold*.5));sky.groundColor.setHex(0x7a5a42);
 sky.intensity=.24+.26*dayF+(typeof flash==="number"?flash*3:0);
 renderer.toneMappingExposure=.92+.08*night;
 const dusk=smooth(.55,.05,elev);for(const m of lights)m.emissiveIntensity=dusk*1.1*(typeof POWER==="object"&&!POWER.on?0:1);
 lamp.intensity=dusk*1.1;lamp.position.set(p.x+1,3.6,p.z+1);
 waves.offset.set(performance.now()/26000%1,performance.now()/17000%1);
 refreshEnv()}

// ---- sharper on strong phones, lighter on weak ones ----
let ratio=Math.min(devicePixelRatio,1.8),slow=0,then=performance.now(),frames=0;
renderer.setPixelRatio(ratio);resize();
function pace(){frames++;const now=performance.now();if(now-then<3000)return;const fps=frames*1000/(now-then);frames=0;then=now;if(document.hidden)return;
 slow=fps<26?slow+1:0;if(slow<2||ratio<=1)return;slow=0;
 ratio=Math.max(1,ratio-.3);renderer.setPixelRatio(ratio);resize()}

const rolling=new WeakMap();
function roll(){for(const c of cars){let w=rolling.get(c);if(!w){w={z:c.g.position.z,x:c.g.position.x,rims:[]};c.g.traverse(o=>{if(o.isMesh&&o.geometry.userData.wheel)w.rims.push(o)});rolling.set(c,w)}
 const d=Math.hypot(c.g.position.z-w.z,c.g.position.x-w.x);w.z=c.g.position.z;w.x=c.g.position.x;if(d&&d<3)for(const r of w.rims)r.rotation.x+=d/r.geometry.userData.wheel}}
sweep();
let next=0;const draw=renderer.render.bind(renderer);
let busy=false;
renderer.render=(s,c)=>{if(s!==scene||busy)return draw(s,c);busy=true;
 if((next-=1)<0){next=180;sweep()}light();roll();busy=false;pace();draw(s,c)};
})();
