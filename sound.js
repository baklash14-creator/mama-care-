// Synthesised sound, no audio files. It starts after the first tap or key press.
"use strict";
const SFX=(()=>{
 let ctx=null,master=null,noise=null,ambGain=null,ambFilter=null,muted=false;
 try{muted=localStorage.getItem("salonelife:mute")==="1"}catch(e){}
 function start(){
  if(ctx){if(ctx.state==="suspended")ctx.resume();return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  try{
   ctx=new AC();master=ctx.createGain();master.gain.value=muted?0:.6;master.connect(ctx.destination);
   noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const src=ctx.createBufferSource();src.buffer=noise;src.loop=true;
   ambFilter=ctx.createBiquadFilter();ambFilter.type="lowpass";ambFilter.frequency.value=260;
   ambGain=ctx.createGain();ambGain.gain.value=0;src.connect(ambFilter);ambFilter.connect(ambGain);ambGain.connect(master);src.start();
  }catch(e){ctx=null}}
 for(const n of ["pointerdown","keydown","touchstart"])addEventListener(n,start,{passive:true});
 const ok=()=>ctx&&!muted&&S.sound!==false&&ctx.state==="running";
 function tone(f,at,dur,type,vol,to){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+at;
  o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+dur);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.05)}
 function burst(freq,q,at,dur,vol,type){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain(),t=ctx.currentTime+at;
  s.buffer=noise;f.type=type||"bandpass";f.frequency.value=freq;f.Q.value=q;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+Math.min(.02,dur/3));g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(f);f.connect(g);g.connect(master);s.start(t,Math.random(),dur+.05)}
 return{
  start,
  muted:()=>muted,
  toggle(){muted=!muted;try{localStorage.setItem("salonelife:mute",muted?"1":"0")}catch(e){}start();if(master)master.gain.setTargetAtTime(muted?0:.6,ctx.currentTime,.05);if(ok())tone(880,0,.12,"triangle",.15);return muted},
  step(fast,sand){if(!ok())return;burst(sand?380:fast?1000:700,1.1,0,sand?.12:.07,sand?.14:.2);tone(sand?70:95,0,.06,"sine",.12,45)},
  cash(){if(!ok())return;tone(1318,0,.12,"triangle",.18);tone(1760,.08,.22,"triangle",.18)},
  spend(){if(!ok())return;tone(520,0,.12,"triangle",.14,300)},
  goal(){if(!ok())return;burst(1500,.5,0,1.8,.55,"bandpass");burst(2600,.8,.1,1.2,.2);tone(2400,0,.3,"sine",.12);[523,659,784].forEach((f,i)=>tone(f,.15+i*.1,.3,"triangle",.14))},
  mission(){if(!ok())return;[523,659,784,1047].forEach((f,i)=>tone(f,i*.1,.25,"triangle",.16))},
  promote(){if(!ok())return;[392,523,659,784,1047].forEach((f,i)=>tone(f,i*.12,.3,"square",.08))},
  cough(){if(!ok())return;burst(520,2,0,.12,.3);burst(480,2,.2,.14,.28);tone(140,0,.1,"sawtooth",.08,90)},
  horn(){if(!ok())return;tone(420,0,.3,"square",.06);tone(530,0,.3,"square",.05)},
  // road: 0 to 1 how close the traffic is, sea: 0 to 1 how close the beach is
  ambience(road,sea){if(!ambGain)return;ambFilter.frequency.setTargetAtTime(260+sea*700,ctx.currentTime,.4);ambGain.gain.setTargetAtTime(muted||S.sound===false?0:road*.3+sea*.1,ctx.currentTime,.3)}
 }})();
