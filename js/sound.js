let ctx,on=true;try{on=localStorage.getItem('templo-sonido')!=='no';}catch{}
export const isOn=()=>on;
export const toggle=()=>{on=!on;try{localStorage.setItem('templo-sonido',on?'si':'no');}catch{}return on;};
function tone(f,d,v=.15,type='sine',delay=0,end=f){const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+d);}
export function play(n){if(!on)return;try{ctx??=new AudioContext();ctx.resume();
 if(n==='tap')tone(420,.07,.06,'triangle');
 if(n==='mallet'){tone(190,.18,.4,'triangle',0,70);tone(1500,.05,.06,'square');}
 if(n==='knock'){tone(120,.35,.6,'triangle',0,45);}
 if(n==='no')tone(150,.2,.12,'triangle',0,110);
 if(n==='chime')[523,784].forEach((f,i)=>tone(f,1,.1,'sine',i*.1));
 if(n==='light')[392,523,659,784].forEach((f,i)=>tone(f,2,.09,'sine',i*.16));
}catch{}}
