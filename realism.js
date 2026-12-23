// Realism: road wear, puddles, litter, speed bumps, headlights at night, golden-hour light.
(()=>{
const flat=(g,x,z,sx,sz,col,op,y=.03)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:col,transparent:op<1,opacity:op,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.scale.set(sx,sz,1);scene.add(m);return m};
const disc=new THREE.CircleGeometry(1,14),puddles=[];
// worn road: potholes, tar patches, cracks and puddles. They are seeded so every visit looks the same.
let seed=7;const rr=(a,b)=>{seed=(seed*16807)%2147483647;return a+(seed/2147483647)*(b-a)};
for(let z=40;z>-780;z-=rr(14,26))at(z,()=>{
 const x=rr(9.6,16.4);
 if(rr(0,1)<.55){flat(disc,x,z,rr(.35,.7),rr(.3,.55),0x1d1d1f,.9);flat(disc,x+.05,z,rr(.5,.9),rr(.45,.7),0x333336,.55,.025)}
 else flat(disc,x,z,rr(.9,1.6),rr(.5,1.2),0x2b2b2e,.75,.028);
 // puddle in a dip, only visible after rain
 const p=flat(disc,rr(9.8,16.2),z+rr(-4,4),rr(.8,1.5),rr(.6,1.1),0x7da6bf,.55,.035);p.visible=false;puddles.push(p);
 // litter and rubbish on the pavement edges
 for(let i=0;i<3;i++){const left=Math.random()<.5,lx=left?rr(-3.2,-.8):rr(21.8,24),c=[0xe53935,0xfafafa,0x1e88e5,0xfdd835,0x6d4c41][i%5];
  const m=mesh(new THREE.BoxGeometry(rr(.12,.35),.04,rr(.1,.3)),c,lx,.03,z+rr(-6,6));m.rotation.y=rr(0,3);m.castShadow=false}
 // a gutter with dirty water beside the road on some blocks
 if(rr(0,1)<.5)flat(new THREE.PlaneGeometry(1,1),8.2,z,.35,rr(5,10),0x4a4f3c,.8,.02)});
// speed bumps with paint near the school, market and clinic
for(const z of [-10,-24,-118,-196,-280])at(z,()=>{for(const x of [11.8,14.2]){const b=mesh(new THREE.BoxGeometry(2.4,.12,.6),0xe0b400,x,.06,z);b.castShadow=false;
 for(let i=0;i<4;i++){const s=mesh(new THREE.BoxGeometry(.3,.125,.61),0x1a1a1a,x-.9+i*.6,.06,z);s.castShadow=false}}});

// headlights: a glow plus a soft beam on the road, visible only in the dark
const beamTex=canvasTex(64,128,g=>{const l=g.createLinearGradient(0,128,0,0);l.addColorStop(0,"rgba(255,244,200,.75)");l.addColorStop(1,"rgba(255,244,200,0)");g.fillStyle=l;g.beginPath();g.moveTo(22,128);g.lineTo(42,128);g.lineTo(64,0);g.lineTo(0,0);g.fill()});
const beamMat=new THREE.MeshBasicMaterial({map:beamTex,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}),
 glowMat=new THREE.MeshBasicMaterial({color:0xfff3c4,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}),
 tailMat=new THREE.MeshBasicMaterial({color:0xff2a1a,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false}),
 beamG=new THREE.PlaneGeometry(2.6,9),glowG=new THREE.CircleGeometry(.22,10);
const lit=new WeakSet(),lamps=[];
function addLights(c){if(lit.has(c)||c.kind==="boat")return;lit.add(c);const g=c.g,ry=g.rotation.y;g.rotation.y=0;g.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(g),px=g.position.x,pz=g.position.z;g.rotation.y=ry;g.updateMatrixWorld(true);
 const hw=Math.max(.45,(bb.max.x-bb.min.x)/2-.35),fz=bb.max.z-pz+.02,bz=bb.min.z-pz-.02,y=Math.max(.45,Math.min(.9,(bb.max.y-bb.min.y)*.28)),L=new THREE.Group();
 for(const s of [-1,1]){const f=new THREE.Mesh(glowG,glowMat);f.position.set(s*hw,y,fz);L.add(f);const t=new THREE.Mesh(glowG,tailMat);t.position.set(s*hw,y,bz);t.rotation.y=Math.PI;t.scale.setScalar(.7);L.add(t)}
 const beam=new THREE.Mesh(beamG,beamMat);beam.rotation.x=-Math.PI/2;beam.position.set(0,.05,fz+4.2);L.add(beam);L.visible=false;g.add(L);lamps.push(L)}
function dark(){const h=S.hour;return h<6.2||h>18.4}
let scan=0,state=null;
const f0=extraFrame;extraFrame=(dt,p)=>{f0(dt,p);
 scan-=dt;if(scan<=0){scan=2;for(const c of cars)addLights(c)}
 const d=dark()||(typeof wet==="number"&&wet>.6),want=d?1:0;
 if(state!==want){state=want;for(const L of lamps)L.visible=!!want}
 for(const q of puddles)q.visible=typeof wet==="number"&&wet>.25;
 // golden hour: warm low sun at dawn and sunset
 const h=S.hour,k=Math.max(0,1-Math.abs(h-6.2)/1.2,1-Math.abs(h-18.2)/1.5);
 if(k>0){sun.color.setRGB(1,.95-.38*k,.82-.55*k);sky.color.setRGB(1,.96-.25*k,.9-.4*k)}else{sun.color.setHex(0xfff2d0);sky.color.setHex(0xffffff)}};
})();
