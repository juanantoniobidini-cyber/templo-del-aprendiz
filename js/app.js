import {works,tenida} from './aprendiz.js';
import {build,update,camera,enterOfficers,speaker} from './scene.js';
import {engines,el} from './puzzles.js';
import {play,isOn,toggle} from './sound.js';
const $=s=>document.querySelector(s),KEY='templo-aprendiz-v1',FULL=[0,0,1000,700];
const fresh=()=>({entered:false,done:[],hints:0,final:false});
let st=fresh();try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.done))st={...st,...s,done:s.done.filter(d=>works.some(w=>w.id===d))};}catch{}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st));}catch{}};
const dlg=$('#dlg');let busy=false;

$('#stage').innerHTML=build(Object.fromEntries(works.map(w=>[w.id,w.name])));
function refresh(quick){
 const n=st.done.length,t=works.length,all=n===t;update(st.done,t,quick);
 $('#count').textContent=n===1?`1 luz de ${t}`:`${n} luces de ${t}`;
 $('#next').textContent=st.final?'Completaste el templo. Podés repetir cualquier trabajo.':all?'El templo está iluminado. La logia te espera en el Oriente.':'Tocá un objeto del templo o elegí un trabajo de la lista, en el orden que quieras.';
 $('#list').replaceChildren(...works.map(w=>el('li',{},el('button',{class:st.done.includes(w.id)?'done':'',onclick:()=>openWork(w)},el('span',{},w.name),el('small',{},st.done.includes(w.id)?'Encendida':'A oscuras')))),
  el('li',{},el('button',{class:'tenida',disabled:!all,onclick:startTenida},el('span',{},'La Tenida'),el('small',{},all?'Abierta':`Se abre con las ${t} luces`))));
 const s=$('#spot-tenida');s.setAttribute('tabindex',all?'0':'-1');s.setAttribute('aria-hidden',String(!all));
}
const closeBtn=()=>el('button',{class:'plain close',onclick:()=>dlg.close()},'Cerrar');
function openWork(w){
 if(busy)return;let k=0,won=false;
 const msg=el('p',{class:'msg',role:'status'}),root=el('div',{class:'play t-'+w.type}),tip=el('p',{class:'hint',role:'status'});
 const say=(t,bad)=>{msg.textContent=t;msg.classList.toggle('bad',!!bad);if(bad)play('no');};
 const win=()=>{if(won||!dlg.open||!root.isConnected)return;won=true;const first=!st.done.includes(w.id);if(first){st.done.push(w.id);save();}play('light');
  const left=works.length-st.done.length;
  dlg.replaceChildren(el('div',{class:'won'},el('h2',{id:'dlg-title',tabIndex:-1},first?'Se encendió una luz':'Resuelto otra vez'),el('p',{},w.lesson),el('h3',{},'Para pensar tu plancha'),el('p',{class:'think'},w.question),
   el('button',{class:'primary',onclick(){dlg.close();}},left||!first?'Volver al templo':'Ver el templo iluminado')));
  dlg.querySelector('h2').focus();refresh();};
 dlg.replaceChildren(el('div',{class:'top'},el('h2',{id:'dlg-title'},w.name),closeBtn()),el('p',{class:'intro'},w.intro),root,msg,tip);
 const own=engines[w.type](w,root,{win,say});
 tip.before(el('button',{class:'plain',onclick(){const r=own?.(k);const text=typeof r==='string'?r:w.hints[Math.min(k,w.hints.length-1)];if(tip.textContent!==text){st.hints++;save();}k++;tip.textContent=text;}},'Pedir una pista'));
 dlg.showModal();dlg.scrollTop=0;
}
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});

async function startTenida(){
 if(busy||st.done.length<works.length)return;busy=true;document.body.classList.add('in-tenida');scrollTo(0,0);center();
 const box=$('#speech');play('knock');enterOfficers();await camera([250,178,500,350]);
 let i=0;const step=()=>{
  if(i===tenida.length)return finish();
  const t=tenida[i];speaker(t.who);const reply=el('p',{class:'msg',role:'status'}),row=el('div',{class:'choices'});
  const next=el('button',{class:'primary',onclick(){i++;step();}},i===tenida.length-1?'Cerrar los trabajos':'Continuar');
  if(t.options)t.options.forEach((o,n)=>row.append(el('button',{class:'token',onclick(e){if(n===t.ok){play('chime');reply.textContent=t.yes;reply.classList.remove('bad');row.replaceChildren(next);next.focus();}else{play('no');e.currentTarget.disabled=true;reply.textContent=t.no;reply.classList.add('bad');}}},o)));
  else row.append(next);
  const h=el('h2',{tabIndex:-1},t.who);box.replaceChildren(h,el('p',{class:'say'},t.say),reply,row);box.hidden=false;h.focus({preventScroll:true});
 };step();
}
async function finish(){
 st.final=true;save();$('#speech').hidden=true;speaker('');play('light');await camera(FULL);
 busy=false;document.body.classList.remove('in-tenida');refresh();
 dlg.replaceChildren(el('div',{class:'won'},el('h2',{id:'dlg-title'},'El templo quedó iluminado'),el('p',{},`Encendiste las once luces ${st.hints?`con ${st.hints===1?'una pista':st.hints+' pistas'}`:'sin pedir una sola pista'}. Este recorrido es un juego de estudio y no reemplaza la instrucción de tu logia.`),
  el('h3',{},'Para llevar a la próxima reunión'),el('p',{class:'think'},'Elegí la pregunta que más te incomodó y escribí una página sobre ella. Ahí hay una plancha.'),el('ul',{class:'questions'},...works.map(w=>el('li',{},w.question))),el('button',{class:'primary',onclick:()=>dlg.close()},'Volver al templo')));
 dlg.showModal();dlg.scrollTop=0;
}
function center(){const s=$('#stage');s.scrollLeft=(s.scrollWidth-s.clientWidth)/2;}
document.querySelectorAll('.spot').forEach(s=>{const go=()=>s.dataset.id?openWork(works.find(w=>w.id===s.dataset.id)):startTenida();s.addEventListener('click',go);s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
const snd=()=>{$('#sound').textContent=`Sonido: ${isOn()?'sí':'no'}`;$('#sound').setAttribute('aria-pressed',String(isOn()));};snd();$('#sound').onclick=()=>{toggle();snd();};
$('#reset').onclick=()=>{if(confirm('Se van a apagar todas las luces y vas a perder tu avance. ¿Empezar de nuevo?')){st=fresh();save();location.reload();}};

refresh(true);
if(!st.entered){
 const porch=$('#porch'),tm=$('#temple');porch.hidden=false;tm.inert=true;document.body.classList.add('outside');let n=0;
 $('#knock').onclick=()=>{if(n>=3)return;n++;play('knock');porch.classList.remove('hit');porch.getBoundingClientRect();porch.classList.add('hit');$('#knocks').textContent=['','Uno.','Dos.','La puerta se abre.'][n];
  if(n===3){st.entered=true;save();porch.classList.add('open');setTimeout(()=>{porch.remove();tm.inert=false;document.body.classList.remove('outside');center();},1900);}};
}
center();let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==vw){vw=innerWidth;center();}});
