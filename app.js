import * as THREE from 'https://esm.sh/three@0.160.0';
import {GLTFLoader} from 'https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';
const $=id=>document.getElementById(id);const scene=new THREE.Scene();scene.background=new THREE.Color(0x9bb7b2);scene.fog=new THREE.Fog(0x9bb7b2,38,170);
const camera=new THREE.PerspectiveCamera(65,innerWidth/innerHeight,.1,400);const isMobile=matchMedia('(max-width: 700px)').matches;const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:isMobile?'low-power':'high-performance',alpha:false,stencil:false,depth:true});renderer.setPixelRatio(Math.min(devicePixelRatio,isMobile ? 0.7 : 1));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=false;renderer.shadowMap.autoUpdate=false;renderer.toneMapping=THREE.NoToneMapping;$('scene').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdceeff,0x52604b,2));const sun=new THREE.DirectionalLight(0xffe4bb,3.2);sun.position.set(-35,55,30);sun.castShadow=false;sun.shadow.camera.left=-90;sun.shadow.camera.right=90;sun.shadow.camera.top=90;sun.shadow.camera.bottom=-90;scene.add(sun);
const mat=(c,r=.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});const asphalt=new THREE.MeshStandardMaterial({color:0x343a38,roughness:1}),sidewalk=mat(0xaaa99b),grass=mat(0x526b4e),white=mat(0xe7e1cf),glass= new THREE.MeshStandardMaterial({color:0x7d9e9b,roughness:.25,metalness:.15}),skin=mat(0x75432e),shirt=mat(0x283f35),pants=mat(0x26313b),lime=mat(0xc7f36b);
function box(w,h,d,m,x,y,z,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;scene.add(o);return o}
function ground(w,h,m,x,z){return box(w,.18,h,m,x,-.12,z,false)}
ground(220,220,grass,0,0);ground(16,190,asphalt,0,0);ground(190,16,asphalt,0,0);ground(2,190,white,-8.5,0);ground(2,190,white,8.5,0);ground(190,2,white,0,-8.5);ground(190,2,white,0,8.5);
for(let i=-85;i<=85;i+=10){box(.12,.025,1.8,white,0,.005,i,false);box(1.8,.025,.12,white,i,.006,0,false)}
// City blocks: shops, apartments and roadside details
const buildingColors=[0xc7b49a,0xd5c6a8,0x9aafa1,0xb7a28d,0xd4d0bd,0x8eaaa6,0xc2a58b];
function building(x,z,w,d,h,idx){
 const base=mat(buildingColors[idx%buildingColors.length],.98);box(w,h,d,base,x,h/2,z);
 box(w+.45,.3,d+.45,mat(0x51483d),x,h+.15,z);
 box(w*.5,.16,.9,mat(0x665345),x,h*.48,z-d/2-.42);
 box(w*.53,.14,.12,mat([0xb94e3f,0xd6a33e,0x477d70][idx%3]),x,h*.48+.14,z-d/2-.9);
 box(1.1,2,.16,mat(0x49382e),x,h*.18,z-d/2-.09);
 for(let y=2.1;y<h-1;y+=2.65)for(let xx=-w/2+1.1;xx<w/2-.4;xx+=2.35){
  box(1.12,1.22,.1,glass,x+xx,y,z-d/2-.075,false);
  box(1.28,.12,.15,mat(0xe2d4bc),x+xx,y-.67,z-d/2-.12,false);
 }
 box(w+.65,.24,d+.65,mat(0x6a5848),x,h+.34,z);
 if(h>11){for(let xx=-w/2+1;xx<w/2-1;xx+=3.1){box(2.25,.08,.55,mat(0x817a6b),x+xx,h*.66,z-d/2-.38);for(let k=0;k<4;k++)box(.055,.65,.06,mat(0x4b514b),x+xx-.95+k*.62,h*.66+.32,z-d/2-.61);}}
}let seed=19;const rand=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
for(let side of [-1,1])for(let z=-78;z<=78;z+=17){const x=side*(18+rand()*7);building(x,z,8+rand()*5,9+rand()*4,7+rand()*13,Math.floor(rand()*buildingColors.length));}
// Freetown main-street upgrade: paved sidewalks, kerbs, shopfronts and road furniture.
const paving=mat(0xb7b2a2),kerb=mat(0xd8d0bb),shopWall=[0xe6d5b7,0xd7c6a8,0xd9dfd9,0xcab99d].map(c=>mat(c));
ground(9,190,paving,-13,0);ground(9,190,paving,13,0);
for(const side of [-1,1]){
 box(.35,.28,190,kerb,side*8.25,.04,0,false);
 box(.22,.22,190,mat(0x817d70),side*18,.02,0,false);
 for(let z=-88;z<90;z+=3.2){
  box(8.4,.035,.055,mat(0x8c897e),side*13,.015,z,false);
 }
}
// Continuous centre markings and pedestrian crossings at intersections.
for(let z=-88;z<88;z+=8)box(.16,.025,3.6,white,0,.015,z,false);
for(const z of [-42,42])for(let x=-7;x<=7;x+=1.8)box(1.05,.035,3.8,white,x,.02,z,false);
function shopFront(side,z,label,color){
 const x=side*14.4,front=side*11.35;
 box(6.1,5.8,8.2,shopWall[(Math.abs(z/17)|0)%shopWall.length],x,2.9,z);
 box(6.25,.28,8.35,mat(0x665447),x,5.95,z);
 // Road-facing shop fascia, glass display and doorway.
 box(.18,1.05,6.2,mat(color,.7),front,4.65,z);
 box(.12,2.25,2.65,glass,front,2.45,z-1.65);
 box(.12,2.25,2.65,glass,front,2.45,z+1.65);
 box(.16,2.5,.95,mat(0x49382d),front,1.3,z);
 box(.24,.12,8.5,mat(0x51463b),front,3.65,z);
 const sign= new THREE.Mesh(new THREE.BoxGeometry(.22,.95,5.8),mat(color,.55));
 sign.position.set(front-side*.16,5.15,z);scene.add(sign);
 // Bright awning over the pavement.
 box(1.65,.18,7.4,mat(color),side*10.55,3.45,z);
 for(let zz=-2.7;zz<=2.7;zz+=.9)box(1.65,.12,.08,mat(0xf0dfbd),side*10.55,3.55,z+zz);
 const board=new THREE.Mesh(new THREE.BoxGeometry(.08,.62,4.8),mat(0x172a2b));
 board.position.set(front-side*.3,5.2,z);scene.add(board);
 // High-contrast shop name strip.
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#142426';ctx.fillRect(0,0,512,128);
 ctx.fillStyle='#f4f3e9';ctx.font='bold 58px Arial';ctx.textAlign='center';ctx.fillText(label,256,83);
 const tex=new THREE.CanvasTexture(canvas);const textMesh=new THREE.Mesh(new THREE.PlaneGeometry(4.5,.56),new THREE.MeshBasicMaterial({map:tex}));
 textMesh.rotation.y=side===1?-Math.PI/2:Math.PI/2;textMesh.position.set(front-side*.36,5.2,z);scene.add(textMesh);
}
shopFront(-1,-52,'ORANGE',0xe97824);shopFront(1,-34,'AFRICELL',0x2369b5);
shopFront(-1,-8,'LOCAL MARKET',0xb94f3c);shopFront(1,16,'SALONE STORES',0x347b69);
shopFront(-1,42,'PHONE & DATA',0xd49b31);shopFront(1,64,'CITY MART',0x3b7181);
// Roadside benches, bins and signposts add human-scale street detail.
for(const z of [-62,-20,22,58]){
 box(1.5,.16,.42,mat(0x684b34),-9.8,1,z);
 for(const x of [-10.4,-9.2])box(.1,.8,.1,mat(0x3c403b),x,.55,z);
 box(.55,1.1,.55,mat(0x3c6653),9.6,.55,z+5);
}
for(const [z,label] of [[-58,'COTTON TREE'],[-12,'LUMLEY  /  ABERDEEN'],[36,'HASTINGS']]){
 box(.16,4,.16,mat(0x414b46),-9.3,2,z);
 box(.25,1.15,4.4,mat(0x176b52),-9.15,3.2,z);
}
// Hills in the far background
for(let i=0;i<13;i++){const hill=new THREE.Mesh(new THREE.SphereGeometry(15+rand()*17,12,8),mat(i%2?0x718d78:0x819b82));hill.position.set(-95+rand()*190,-7,-105-rand()*30);hill.scale.y=.55;scene.add(hill)}
// Trees
function tree(x,z){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,3,7),mat(0x604631));trunk.position.set(x,1.5,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(2.1,9,7),mat(0x315a3c));crown.position.set(x,4,z);crown.scale.set(1,1.15,1);crown.castShadow=true;scene.add(crown)}
for(let z=-85;z<=85;z+=12){tree(-11,z);tree(11,z);}
// Street lights
for(let z=-70;z<=70;z+=22){for(const x of [-10,10]){box(.14,4,.14,mat(0x303a38),x,2,z);box(1.2,.12,.12,mat(0x303a38),x+(x<0?.5:-.5),4,z);box(.65,.15,.35,mat(0xffe5a0),x+(x<0?.95:-.95),3.9,z)}}
// Small market stalls
for(let i=0;i<5;i++){const x=-17-i%2*2,z=-28+i*11;box(3,1.7,2.2,mat(0x986a45),x,.9,z);box(3.6,.22,2.8,mat([0xb94e3f,0xd5a13e,0x477e72][i%3]),x,2,z);}

// More street-level detail: parked taxis, a poda-poda, kiosks and palm trees.
function vehicle(x,z,color,bus=false){
 const g=new THREE.Group();
 const body=new THREE.Mesh(new THREE.BoxGeometry(bus?3:2,bus?1.25:.75,bus?6:4),mat(color,.55));body.position.y=.85;body.castShadow=true;g.add(body);
 const cabin=new THREE.Mesh(new THREE.BoxGeometry(bus?2.7:1.7,bus?1:.75,bus?3:2),glass);cabin.position.y=bus?1.95:1.55;g.add(cabin);
 for(const wx of [-1,1])for(const wz of [-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.4,.4,.2,12),mat(0x17191a));w.rotation.z=Math.PI/2;w.position.set(wx*(bus?1.5:1),.42,wz*(bus?2:1.3));g.add(w);}
 g.position.set(x,0,z);g.rotation.y=Math.PI/2;scene.add(g);
}
vehicle(-5.5,-20,0xd1a02e,true);vehicle(5.5,34,0xe7e2d6);vehicle(-5.5,54,0x315b70);
function palm(x,z){
 const t=new THREE.Mesh(new THREE.CylinderGeometry(.2,.32,5.5,8),mat(0x765438));t.position.set(x,2.75,z);scene.add(t);
 for(let i=0;i<7;i++){const l=new THREE.Mesh(new THREE.ConeGeometry(.4,4.3,5),mat(0x326342));l.position.set(x+Math.cos(i*Math.PI/3.5)*1.25,5.3,z+Math.sin(i*Math.PI/3.5)*1.25);l.rotation.z=1.1;scene.add(l);}
}
[[-15,-42],[15,-16],[-14,28],[14,64],[-17,75]].forEach(p=>palm(p[0],p[1]));
function kiosk(x,z,color){box(3.2,2.1,2.4,mat(0x9c754e),x,1.05,z);box(3.7,.2,2.8,mat(color),x,2.2,z);box(2.5,.9,.12,mat(0x3e3025),x,1.4,z-1.25);}
kiosk(-15,-12,0xb64d3e);kiosk(15,12,0xd1a23e);kiosk(-15,48,0x477e72);
// Pedestrians strolling on the pavement.
const pedestrians=[];
// Player model
const player=new THREE.Group();scene.add(player);player.position.set(0,0,23);
const avatarLoader=new GLTFLoader();
let avatarModel=null;
const AVATAR_URL='https://cdn.mint.gg/owned-artifacts/0b6b76619b7d387795458c8d842a054d549526ba7d8f7626550691be3c62f440';
avatarLoader.load(AVATAR_URL,gltf=>{
 avatarModel=gltf.scene;
 const bounds=new THREE.Box3().setFromObject(avatarModel),height=bounds.max.y-bounds.min.y;
 avatarModel.scale.setScalar(1.78/height);
 const scaled=new THREE.Box3().setFromObject(avatarModel);
 avatarModel.position.y=-scaled.min.y;
 avatarModel.rotation.y=Math.PI;
 avatarModel.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material){o.material.roughness=Math.max(.55,o.material.roughness||.7);}}});
 player.add(avatarModel);
 // Use the same detailed, textured human mesh for street pedestrians.
 for(let i=0;i<7;i++){
  const npc=avatarModel.clone(true);npc.position.set((i%2?1:-1)*11,avatarModel.position.y,-50+i*14);npc.rotation.y=i%2?Math.PI:0;scene.add(npc);
  pedestrians.push({p:npc,z:npc.position.z,phase:i*.8});
 }
},undefined,err=>{console.warn('Realistic avatar could not load',err);toast('Character model could not load. Check your connection.');});
const shadow=new THREE.Mesh(new THREE.CircleGeometry(.55,20),new THREE.MeshBasicMaterial({color:0x17201a,transparent:true,opacity:.25}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.015;player.add(shadow);
const keys={};let move={x:0,y:0},running=false,paused=false,energy=100,coins=2500,steps=0,interacted=false;let yaw=0,pitch=.18,dragging=false,lastX=0,lastY=0;
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key==='Shift')running=true;if(e.key==='Escape')togglePause()});addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false;if(e.key==='Shift')running=false});
renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){dragging=true;lastX=e.clientX;lastY=e.clientY}});addEventListener('pointerup',()=>dragging=false);addEventListener('pointermove',e=>{if(dragging){yaw-=(e.clientX-lastX)*.004;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-lastY)*.002,-.1,.65);lastX=e.clientX;lastY=e.clientY}});
const cameraOffset=new THREE.Vector3(0,5.2,9.5);function toast(s){$('toast').textContent=s;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2100)}
function modal(title,desc,html='',action='CONTINUE',fn=()=>closeModal()){$('modalTitle').textContent=title;$('modalText').textContent=desc;$('modalContent').innerHTML=html;$('modalAction').textContent=action;$('modalAction').onclick=fn;$('modal').classList.remove('hidden')}
function closeModal(){$('modal').classList.add('hidden')}
$('closeModal').onclick=closeModal;$('pauseBtn').onclick=togglePause;function togglePause(){paused=!paused;if(paused)modal('Game paused','Take a break. Your progress in this session is safe.','', 'RESUME',()=>{paused=false;closeModal()});else closeModal()}
let cityMap=null,playerPin=null,leafletPromise=null;
function loadLeaflet(){
 if(window.L)return Promise.resolve();
 if(leafletPromise)return leafletPromise;
 leafletPromise=new Promise((resolve,reject)=>{
  if(!document.querySelector('link[data-leaflet]')){const link=document.createElement('link');link.rel='stylesheet';link.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';link.dataset.leaflet='1';document.head.appendChild(link);}
  const script=document.createElement('script');script.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';script.onload=resolve;script.onerror=()=>{leafletPromise=null;reject(new Error('Map library failed to load'));};document.head.appendChild(script);
 });
 return leafletPromise;
}
function openCityMap(){
 $('mapPanel').classList.remove('hidden');
 loadLeaflet().then(()=>{
  if(!cityMap){
   cityMap=L.map('realMap',{zoomControl:true}).setView([8.484,-13.234],14);
   L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'}).addTo(cityMap);
   const places=[
    ['Cotton Tree',8.4845,-13.2345],['Lumley Beach',8.492,-13.289],['Aberdeen',8.490,-13.280],
    ['Freetown National Stadium',8.490,-13.236],['Congo Cross',8.493,-13.244],
    ['National Railway Museum',8.487,-13.221],['Fourah Bay College',8.490,-13.220],['Kissy Ferry Terminal',8.488,-13.180],['Waterloo',8.338,-13.071],['Hastings',8.379,-13.136],['Bo',7.964,-11.740],['Makeni',8.883,-12.050],['Kenema',7.876,-11.190],['Koidu',8.643,-10.970]
   ];
   places.forEach(([name,lat,lon])=>L.marker([lat,lon]).addTo(cityMap).bindPopup('<b>'+name+'</b><br>Sierra Leone'));
   playerPin=L.circleMarker([8.484,-13.234],{radius:7,color:'#162216',fillColor:'#c7f36b',fillOpacity:1}).addTo(cityMap).bindPopup('Your character');
  }
  setTimeout(()=>cityMap.invalidateSize(),100);
  const lat=8.484-player.position.z*.0004,lon=-13.234+player.position.x*.0004;
  if(playerPin)playerPin.setLatLng([lat,lon]);
 }).catch(()=>toast('Map could not load. Check your connection.'));
}
$('mapBtn').onclick=openCityMap;$('closeMap').onclick=()=>$('mapPanel').classList.add('hidden');
let ownedHome=false,hasCar=false,jobLevel=0;
function updateCash(){ $('cash').textContent=coins.toLocaleString(); }
function lifeHub(){modal('SALONE LIFE HUB','Build your life in Freetown. Choose what you want to do.','<div class="life-grid"><button id="lifeAvatar">👤<b>AVATAR</b><small>Change your style</small></button><button id="lifeJobs">💼<b>JOBS</b><small>Find work and earn</small></button><button id="lifeHome">⌂<b>PROPERTY</b><small>Find a home</small></button><button id="lifeCar">🚕<b>VEHICLES</b><small>Get a car</small></button><button id="lifeMap">▦<b>CITY MAP</b><small>Explore Salone</small></button><button id="lifeSocial">◎<b>COMMUNITY</b><small>Meet the city</small></button></div>','CLOSE');$('modalAction').onclick=closeModal;
$('lifeAvatar').onclick=avatarStudio;$('lifeJobs').onclick=jobBoard;$('lifeHome').onclick=propertyMenu;$('lifeCar').onclick=vehicleMenu;$('lifeMap').onclick=()=>{closeModal();openCityMap()};$('lifeSocial').onclick=()=>modal('CITY COMMUNITY','You can explore the city and meet computer-controlled residents. Online multiplayer is not connected yet.','<p>Multiplayer and live chat are planned for a later version.</p>','BACK',lifeHub);}
function avatarStudio(){modal('AVATAR STUDIO','Choose a look for your citizen. Changes apply to your character.','<div class="choice-grid"><button data-look="0x263f38">SALONE GREEN</button><button data-look="0x244b80">BLUE STREET</button><button data-look="0x8b542e">EARTH TONE</button><button data-look="0x202329">CITY BLACK</button></div>','BACK',lifeHub);document.querySelectorAll('[data-look]').forEach(b=>b.onclick=()=>{if(avatarModel){avatarModel.traverse(o=>{if(o.isMesh&&o.material&&/shirt|top|cloth/i.test(o.name)){o.material.color.set(Number(b.dataset.look));}});toast('Outfit colour updated');}else toast('Character is still loading.');});}
function jobBoard(){modal('JOBS IN FREETOWN','Take a starter job and earn virtual Leones.','<div class="job-row"><b>🛒 Market assistant</b><small>Starter shift · LE 300</small><button id="jobMarket">TAKE SHIFT</button></div><div class="job-row"><b>🏦 Bank messenger</b><small>Delivery task · LE 500</small><button id="jobBank">TAKE SHIFT</button></div><div class="job-row"><b>🚕 Taxi helper</b><small>City service · LE 400</small><button id="jobTaxi">TAKE SHIFT</button></div>','BACK',lifeHub);[['jobMarket',300,'Market assistant'],['jobBank',500,'Bank messenger'],['jobTaxi',400,'Taxi helper']].forEach(([id,pay,name])=>$(id).onclick=()=>{coins+=pay;jobLevel++;updateCash();$('missionTitle').textContent=name+' shift';$('missionText').textContent='You completed a starter shift and earned LE '+pay+'.';toast(name+' completed: +LE '+pay);closeModal();});}
function propertyMenu(){modal('FIND A HOME','Choose a place to live in your virtual Freetown.','<div class="job-row"><b>🏠 Small city room</b><small>Starter home · LE 1,000</small><button id="homeBuy">'+(ownedHome?'OWNED':'RENT HOME')+'</button></div><p>More neighbourhoods and interiors will be added as the world expands.</p>','BACK',lifeHub);$('homeBuy').onclick=()=>{if(ownedHome){toast('This is your current home.');return;}if(coins<1000){toast('Not enough virtual Leones.');return;}coins-=1000;ownedHome=true;updateCash();toast('You rented your first home!');closeModal();}}
function vehicleMenu(){modal('CITY GARAGE','Get a starter vehicle for exploring the city.','<div class="job-row"><b>🚕 Blue city taxi</b><small>Starter vehicle · LE 1,500</small><button id="carBuy">'+(hasCar?'OWNED':'GET VEHICLE')+'</button></div><p>Vehicle ownership is currently a game feature preview; driving controls are not yet implemented.</p>','BACK',lifeHub);$('carBuy').onclick=()=>{if(hasCar){toast('Your taxi is ready.');return;}if(coins<1500){toast('Not enough virtual Leones.');return;}coins-=1500;hasCar=true;updateCash();toast('Blue city taxi unlocked!');closeModal();}}
$('phoneBtn').onclick=lifeHub;
$('missionBtn').onclick=()=>modal('First day in Freetown','Walk through the streets and discover the neighbourhood. Use the joystick or WASD to move.','<p>Objective progress: <b id="progressText">'+Math.min(100,Math.round(steps/7))+'%</b></p>','GOT IT');
function interact(){if(player.position.distanceTo(new THREE.Vector3(0,0,23))<100){if(player.position.distanceTo(new THREE.Vector3(0,0,23))<7&&!interacted){interacted=true;coins+=250;$('cash').textContent=coins.toLocaleString();$('missionTitle').textContent='A warm welcome';$('missionText').textContent='You met a neighbour and earned LE 250.';toast('Neighbour: Welcome to Freetown! +LE 250');}else modal('Explore Freetown','Walk to the market stalls, look around, and discover places in your city.','<p>Nearby: local market • homes • roadside shops</p>')}}$('interactBtn').onclick=interact;
$('runBtn').onpointerdown=()=>running=true;$('runBtn').onpointerup=()=>running=false;$('runBtn').onpointerleave=()=>running=false;$('touchRun').onpointerdown=()=>running=true;$('touchRun').onpointerup=()=>running=false;
const stick=$('stick'),knob=$('knob');let stickOn=false;stick.addEventListener('pointerdown',e=>{stickOn=true;stick.setPointerCapture(e.pointerId);stickMove(e)});stick.addEventListener('pointermove',e=>{if(stickOn)stickMove(e)});stick.addEventListener('pointerup',()=>{stickOn=false;move={x:0,y:0};knob.style.left='50%';knob.style.top='50%'});function stickMove(e){const r=stick.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,len=Math.min(34,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),x=Math.cos(a)*len,y=Math.sin(a)*len;knob.style.left='calc(50% + '+x+'px)';knob.style.top='calc(50% + '+y+'px)';move={x:x/34,y:y/34}}
let lastFrame=0;const frameInterval=isMobile?1000/24:1000/40;function animate(now=0){requestAnimationFrame(animate);if(now-lastFrame<frameInterval)return;lastFrame=now;if(!paused&&!document.hidden){const forward=(keys.w||keys.arrowup?-1:0)+(keys.s||keys.arrowdown?1:0)-move.y;const side=(keys.d||keys.arrowright?1:0)+(keys.a||keys.arrowleft?-1:0)+move.x;const len=Math.hypot(forward,side);if(len>.08){const speed=running&&energy>0?8.5:4.6;const angle=Math.atan2(side,forward)+yaw;player.position.x+=Math.sin(angle)*speed/60;player.position.z+=Math.cos(angle)*speed/60;player.rotation.y=angle+Math.PI;steps+=speed/60;if(running)energy=Math.max(0,energy-.035);else energy=Math.min(100,energy+.018);}else{energy=Math.min(100,energy+.035);}player.position.x=THREE.MathUtils.clamp(player.position.x,-88,88);player.position.z=THREE.MathUtils.clamp(player.position.z,-88,88);$('energyText').textContent=Math.round(energy)+'%';$('energyBar').style.width=energy+'%';if(steps>8&&!interacted){$('missionText').textContent='Keep exploring — you are getting to know the city.';$('missionTitle').textContent='Discover Freetown';}const target=new THREE.Vector3(player.position.x,player.position.y+1.5,player.position.z);const offset=cameraOffset.clone().applyAxisAngle(new THREE.Vector3(0,1,0),yaw);camera.position.lerp(target.clone().add(offset),.09);camera.lookAt(target.clone().add(new THREE.Vector3(0,.35,0)));}pedestrians.forEach(n=>{n.p.position.z=n.z+Math.sin(performance.now()*.00035+n.phase)*2;n.p.rotation.y=Math.cos(performance.now()*.00035+n.phase)>0?0:Math.PI;});try{renderer.render(scene,camera)}catch(err){console.error('Render error',err);paused=true;toast('Graphics paused. Please reload the game.')}}

/* Stability: pause rendering while the tab is hidden and recover the WebGL context. */
let renderFailures=0;
renderer.domElement.addEventListener('webglcontextrestored',()=>{paused=false;renderFailures=0;toast('City graphics restored.');});
window.addEventListener('error',e=>{console.error('SALONE LIFE runtime error',e.error||e.message);});

camera.position.set(0,7,33);camera.lookAt(0,1,23);animate();addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,isMobile ? 0.7 : 1));renderer.setSize(innerWidth,innerHeight)});document.addEventListener('visibilitychange',()=>{if(document.hidden)paused=true;});renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();paused=true;toast('Phone graphics paused. Reload to restore the city.');});
setTimeout(()=>{$('loading').style.opacity='0';setTimeout(()=>$('loading').remove(),750);toast('Welcome to Freetown. Explore your new city!')},1900);
