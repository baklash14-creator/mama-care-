// Synthesised sound, no audio files. It starts after the first tap or key press.
"use strict";
const SFX=(()=>{
 let ctx=null,master=null,noise=null,ambGain=null,ambFilter=null,muted=false,mGain=null,mTimer=null,mOn=false,mNext=0,mStep=0;
 try{muted=localStorage.getItem("salonelife:mute")==="1"}catch(e){}
 function start(){
  if(ctx){if(ctx.state==="suspended")ctx.resume();return}
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  try{
   ctx=new AC();master=ctx.createGain();master.gain.value=muted?0:.6;master.connect(ctx.destination);
   noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const src=ctx.createBufferSource();src.buffer=noise;src.loop=true;
   ambFilter=ctx.createBiquadFilter();ambFilter.type="lowpass";ambFilter.frequency.value=260;
   mGain=ctx.createGain();mGain.gain.value=0;mGain.connect(master);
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

 // original Salone highlife loop (palm-wine guitar, bass, conga and shaker), 104 bpm
 const CH=[[392,494,587],[392,494,587],[523,659,784],[587,740,880]],BASS=[98,98,131,147],
  MEL=[[[0,784],[3,880],[6,784],[10,587]],[[0,659],[4,784],[8,880],[12,784]],[[0,1047],[3,880],[6,784],[10,659]],[[0,587],[4,740],[8,880],[12,740]]];
 function mt(f,t,dur,type,vol,lp){const o=ctx.createOscillator(),g=ctx.createGain(),fl=ctx.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f,t);fl.type="lowpass";fl.frequency.value=lp||2400;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(fl);fl.connect(g);g.connect(mGain);o.start(t);o.stop(t+dur+.05)}
 function mb(freq,q,t,dur,vol,type){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;f.type=type||"bandpass";f.frequency.value=freq;f.Q.value=q;
  g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(mGain);s.start(t,Math.random(),dur+.05)}
 function beat(s,t){const bar=(s>>4)&3,st=s&15,ch=CH[bar];
  if(st%2===0)mb(7000,1,t,.05,st%4===0?.1:.05,"highpass");
  if(st===0||st===6||st===10){mt(190,t,.05,"sine",.35);mt(120,t+.03,.16,"sine",.3)}
  if(st===4||st===12)mb(1800,2,t,.07,.22,"bandpass");
  if(st===0||st===3||st===6||st===8||st===11||st===14)mt(BASS[bar]*(st===8||st===14?1.5:1),t,.24,"triangle",.4,500);
  if(st%2===0)mt(ch[[0,2,1,2,0,2,1,2][st/2]]*(st%8===6?2:1),t,.22,"triangle",.14,2200);
  for(const [k,f] of MEL[bar])if(k===st)mt(f,t,.32,"sawtooth",.09,1800)}
 function sched(){if(!ctx)return;while(mNext<ctx.currentTime+.25){beat(mStep,mNext);mNext+=60/104/4;mStep=(mStep+1)%64}}
 return{
  start,
  radio(on){if(!ctx||!mGain)return false;const want=!!on&&ok();if(want===mOn)return mOn;mOn=want;mGain.gain.setTargetAtTime(want?.9:0,ctx.currentTime,.25);
   if(want){mNext=ctx.currentTime+.1;mStep=0;mTimer=setInterval(sched,40)}else{clearInterval(mTimer);mTimer=null}return mOn},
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
