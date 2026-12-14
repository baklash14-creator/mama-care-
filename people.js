// More lifelike people: fabric and hair texture, collar, belt, watch, breathing, and heads that turn to look at you.
(()=>{
const fabric=canvasTex(128,128,g=>{g.fillStyle="#ffffff";g.fillRect(0,0,128,128);
 for(let i=0;i<128;i+=2){g.fillStyle="rgba(0,0,0,.055)";g.fillRect(i,0,1,128);g.fillStyle="rgba(0,0,0,.04)";g.fillRect(0,i,128,1)}
 g.lineWidth=2;for(let i=0;i<9;i++){const y=rnd(10,118),x=rnd(0,100);g.strokeStyle=i%2?"rgba(0,0,0,.10)":"rgba(255,255,255,.28)";g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+24,y+rnd(-9,9),x+rnd(40,70),y+rnd(-6,6));g.stroke()}});
const hairTex=canvasTex(128,128,g=>{g.fillStyle="#2a211c";g.fillRect(0,0,128,128);for(let i=0;i<700;i++){const x=rnd(0,128),y=rnd(0,128),r=rnd(1.5,3.2);g.fillStyle=Math.random()<.5?"#0c0807":"#3d322b";g.beginPath();g.arc(x,y,r,0,7);g.fill()}},2,2);
const hairMat=new THREE.MeshLambertMaterial({color:0xffffff,map:hairTex,bumpMap:hairTex,bumpScale:1.5}),cache={};
const dressed=new WeakSet(),skinOf=g=>{let s=0x6b4330;g.traverse(m=>{if(m.geometry===headGeo&&m.material&&m.material.color)s=m.material.color.getHex()});return s};
function fab(m){if(!m||!m.color)return m;const k=m.color.getHex();return cache[k]||(cache[k]=new THREE.MeshLambertMaterial({color:k,map:fabric}))}
function dress(g){if(dressed.has(g)||!g.userData||!g.userData.leg)return;dressed.add(g);const u=g.userData;
 for(const c of g.children){const geo=c.geometry;if(!geo)continue;
  if(geo===chest){c.material=fab(c.material);u.chest=c}
  else if(geo===upper||geo===thigh||geo===shin)c.material=fab(c.material);
  else if(geo.parameters&&geo.parameters.radius===.232&&geo.type==="SphereGeometry")c.material=hairMat}
 // arms and legs are inside joint groups
 g.traverse(c=>{const geo=c.geometry;if(geo&&(geo===upper||geo===thigh||geo===shin))c.material=fab(c.material)});
 const shirt=u.chest?u.chest.material.color.getHex():0xffffff,skin=skinOf(g);
 // belt, buckle, collar
 if(!u.noBelt){const belt=mesh(new THREE.CylinderGeometry(.262,.262,.05,16),0x2b1a10,0,1.12,0,g);belt.scale.set(1,1,.72);belt.castShadow=false;
  const bk=box(.07,.05,.02,0xc9a227,0,1.12,.2,g);bk.castShadow=false}
 const col=mesh(new THREE.TorusGeometry(.1,.026,6,14),shirt,0,1.69,0,g);col.rotation.x=Math.PI/2;col.material=fab(col.material);col.castShadow=false;
 // a watch on some people
 if(Math.random()<.45&&u.arm&&u.elbow){const w=box(.075,.03,.075,0x222222,0,-.3,0,u.elbow[0]);box(.05,.034,.05,0x9fb4c0,0,-.3,0,u.elbow[0]).castShadow=false;w.castShadow=false}
 // head pivot so the head can turn and nod
 const pivot=new THREE.Group();pivot.position.set(0,1.75,0);const mv=g.children.filter(c=>c.position.y>1.8&&c.geometry&&c.parent===g);
 for(const c of mv){g.remove(c);c.position.y-=1.75;pivot.add(c)}g.add(pivot);u.head=pivot;u.breath=rnd(0,6)}
// every new person gets dressed, and the ones already in the game
const p0=person;person=function(...a){const g=p0(...a);dress(g);return g};
scene.traverse(o=>{if(o.userData&&o.userData.leg)dress(o)});
// breathing when still
const w0=walk;walk=function(g,dt,speed){w0(g,dt,speed);const u=g.userData;if(!u||!u.breath&&u.breath!==0)return;u.breath+=dt*1.7;
 if(u.chest){const b=Math.sin(u.breath)*.014;u.chest.scale.y=1+b;u.chest.scale.x=1.08*(1+b*.5)}
 if(u.head&&!speed)u.head.rotation.x=Math.sin(u.breath*.5)*.02};
// heads turn to look at you when you are close
const f0=extraFrame;extraFrame=(dt,p)=>{f0(dt,p);
 for(const f of folk){const u=f.g.userData,h=u&&u.head;if(!h)continue;const dx=p.x-f.g.position.x,dz=p.z-f.g.position.z,d=Math.hypot(dx,dz);
  let want=0;if(d<9&&f.g.visible){let a=Math.atan2(dx,dz)-f.g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));if(Math.abs(a)<2)want=Math.max(-.9,Math.min(.9,a))}
  h.rotation.y+=(want-h.rotation.y)*Math.min(1,dt*4)}};
})();
