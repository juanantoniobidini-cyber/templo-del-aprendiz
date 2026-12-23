import {icons} from './scene.js';
import {play} from './sound.js';
export const el=(tag,props={},...kids)=>{const n=document.createElement(tag);for(const[k,v]of Object.entries(props)){if(k==='class')n.className=v;else if(k==='html')n.innerHTML=v;else if(k.startsWith('on'))n.addEventListener(k.slice(2),v);else if(k in n&&k!=='list')n[k]=v;else n.setAttribute(k,v);}n.append(...kids);return n;};
export const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z ]/g,'').trim().replace(/\s+/g,' ');

// Cada motor recibe (work, root, {win, say}) y puede devolver una función de pista propia.
export const engines={
order(w,root,{win,say}){
 let placed=[];const pool=shuffle(w.answer),slots=el('div',{class:'slots'}),bank=el('div',{class:'bank'});
 const draw=()=>{
  slots.replaceChildren(...w.answer.map((a,i)=>el('button',{class:'slot'+(placed[i]?' full':''),disabled:!placed[i],'aria-label':placed[i]?`Quitar ${placed[i]}`:`Lugar ${i+1}, inicial ${a[0]}`,onclick(){placed.splice(i,1);say('');draw();}},placed[i]||a[0])));
  bank.replaceChildren(...pool.map(t=>el('button',{class:'token',disabled:placed.includes(t),onclick(){placed.push(t);play('tap');draw();if(placed.length===w.answer.length){if(placed.every((p,i)=>p===w.answer[i]))win();else{const n=placed.filter((p,i)=>p===w.answer[i]).length;say(`${n} de ${w.answer.length} palabras están en su lugar. Tocá una para quitarla.`,1);}}}},t)));
 };draw();root.append(slots,bank);
},
match(w,root,{win,say}){
 let sel=null;const where={},pool=shuffle(w.tokens),bank=el('div',{class:'bank'}),board=el('div',{class:'targets '+(w.layout||'')});
 const draw=()=>{
  bank.replaceChildren(...pool.filter(t=>where[t]===undefined).map(t=>el('button',{class:'token'+(sel===t?' sel':''),'aria-pressed':String(sel===t),onclick(){sel=sel===t?null:t;say(sel?`Ahora tocá el lugar para ${t}.`:'');draw();}},t)));
  board.replaceChildren(...w.targets.map((g,i)=>{const mine=pool.filter(t=>where[t]===i);
   const b=el('button',{class:'target'+(sel?' open':''),onclick(){
    if(!sel){if(mine.length){delete where[mine.at(-1)];say('');draw();}else say('Primero elegí una pieza.');return;}
    if(mine.length>=g.accept.length){say('Ese lugar está completo. Tocalo sin pieza elegida para vaciarlo.',1);sel=null;draw();return;}
    where[sel]=i;sel=null;say('');play('tap');draw();
    if(Object.keys(where).length===w.tokens.length){const bad=w.tokens.filter(t=>!w.targets[where[t]].accept.includes(t));
     if(!bad.length)win();else{bad.forEach(t=>delete where[t]);draw();say(bad.length===w.tokens.length?'Ninguna pieza estaba en su lugar. Probá otra vez.':'Quedaron las piezas correctas. Ubicá las que volvieron.',1);}}
   }},el('span',{},g.text),el('b',{},mine.join(' y ')||'\u00a0'));
   if(g.area)b.style.gridArea=g.area;return b;}));
 };draw();root.append(bank,board);
},
stone(w,root,{win,say}){
 const W=520,H=330,cols=4,rows=3,v=[];
 for(let r=0;r<=rows;r++)for(let c=0;c<=cols;c++)v.push([20+c*120+((r*7+c*13)%5-2)*7*(r%3?1:.8),15+r*100+((r*11+c*17)%5-2)*5]);
 const all=shuffle([...w.vices,...w.virtues]);let left=w.vices.length;
 const svg=el('div',{class:'stone',html:`<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="Piedra bruta">${all.map((n,i)=>{const r=i/cols|0,c=i%cols,a=r*(cols+1)+c,q=[v[a],v[a+1],v[a+cols+2],v[a+cols+1]],cx=q.reduce((s,p)=>s+p[0],0)/4,cy=q.reduce((s,p)=>s+p[1],0)/4;
  return `<g class="chunk" role="button" tabindex="0" data-n="${n}" aria-label="${n}"><polygon points="${q.join(' ')}" fill="${['#a4a9b3','#b3b7bf','#999eaa'][i%3]}"/><path class="crack" d="M${cx-30} ${cy-38}l18 22-8 14 24 16-6 24"/><text x="${cx}" y="${cy+6}">${n}</text></g>`;}).join('')}</svg>`});
 svg.querySelectorAll('.chunk').forEach(g=>{const hit=()=>{if(g.classList.contains('off'))return;const n=g.dataset.n;
  if(w.virtues.includes(n)){play('no');g.classList.remove('shake');g.getBoundingClientRect();g.classList.add('shake');say(`${n} no sobra. Es parte de lo que sostiene la piedra.`,1);return;}
  play('mallet');if(!g.classList.contains('hurt')){g.classList.add('hurt');say('Se marcó. Un golpe más.');return;}
  g.classList.add('off');g.setAttribute('aria-hidden','true');g.removeAttribute('tabindex');left--;say(left?`Cayó: ${n}. ${left===1?'Queda 1 aspereza':`Quedan ${left} asperezas`}.`:'');if(!left)setTimeout(win,650);};
  g.addEventListener('click',hit);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hit();}});});
 root.append(svg);
},
ruler(w,root,{win,say}){
 const names=['Trabajo','Servicio','Descanso'];let a=3,b=11;
 const bar=el('div',{class:'ruler'}),mk=(label,val,set)=>el('label',{class:'range'},label,el('input',{type:'range',min:1,max:23,value:val,oninput(e){set(+e.target.value,e.target);draw();}}));
 const draw=()=>{const p=[a,b-a,24-b];bar.replaceChildren(...p.map((n,i)=>el('div',{class:'part p'+i,style:`flex:${n} 0 0`},el('b',{},String(n)),el('span',{},names[i]))));};
 root.append(bar,mk('Primera marca',a,(n,t)=>{a=Math.min(n,b-1);t.value=a;}),mk('Segunda marca',b,(n,t)=>{b=Math.max(n,a+1);t.value=b;}),
  el('button',{class:'primary',onclick(){if(a===8&&b===16)win();else say(`Quedaron ${a}, ${b-a} y ${24-b} pulgadas. Alguna parte se queja.`,1);}},'Medir el día'));draw();
},
cipher(w,root,{win,say}){
 const glyph=L=>{const i=L.charCodeAt(0)-65;let d,dot='';
  if(i<18){const k=i%9,r=k/3|0,c=k%3;d=(r>0?'M5 5H35':'')+(r<2?'M5 35H35':'')+(c>0?'M5 5V35':'')+(c<2?'M35 5V35':'');if(i>8)dot='<circle cx="20" cy="20" r="4"/>';}
  else{const k=(i-18)%4;d=['M5 8 20 32 35 8','M8 5 32 20 8 35','M32 5 8 20 32 35','M5 32 20 8 35 32'][k];if(i>21)dot=`<circle cx="${[20,14,26,20][k]}" cy="${[14,20,20,26][k]}" r="4"/>`;}
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${d}"/>${dot}</svg>`;};
 const key=(from,dots,x)=>{let s='';if(!x){s='<path d="M40 5V115M80 5V115M5 40H115M5 80H115"/>';for(let i=0;i<9;i++)s+=`<text x="${20+(i%3)*40}" y="${27+(i/3|0)*40}">${String.fromCharCode(from+i)}</text>`+(dots?`<circle cx="${20+(i%3)*40}" cy="${34+(i/3|0)*40}" r="2.5"/>`:'');}
  else{s='<path d="M8 8 112 112M112 8 8 112"/>';[[60,30],[26,66],[94,66],[60,102]].forEach(([a,b],i)=>s+=`<text x="${a}" y="${b}">${String.fromCharCode(from+i)}</text>`+(dots?`<circle cx="${a}" cy="${b+7}" r="2.5"/>`:''));}
  return `<svg viewBox="0 0 120 120">${s}</svg>`;};
 root.append(el('div',{class:'message',role:'img','aria-label':'Mensaje cifrado de cuatro palabras',html:w.text.split(' ').map(p=>`<span>${[...p].map(glyph).join('')}</span>`).join('')}),
  el('div',{class:'key',role:'img','aria-label':'Clave: A a I en cuadrícula, J a R en cuadrícula con punto, S a V en cruz, W a Z en cruz con punto',html:key(65)+key(74,1)+key(83,0,1)+key(87,1,1)}),
  el('form',{class:'answer',onsubmit(e){e.preventDefault();const v=norm(e.target.elements.a.value).replaceAll(' ',''),t=w.text.replaceAll(' ','');if(v===t)win();else if(!v)say('Escribí el mensaje descifrado.',1);else{let n=0;while(n<v.length&&v[n]===t[n])n++;say(n?`Vas bien hasta «${v.slice(0,n)}». Revisá lo que sigue.`:'La primera letra no coincide. Volvé a mirar la clave.',1);}}},
   el('label',{},'Mensaje descifrado',el('input',{name:'a',autocomplete:'off',autocapitalize:'characters',spellcheck:false})),el('button',{class:'primary'},'Comprobar')));
},
memory(w,root,{win,say}){
 let open=[],found=0,tries=0;const cards=shuffle(w.pairs.flatMap(([i,t])=>[{k:i,i},{k:i,t}]));
 const names={mazo:'Mazo',cincel:'Cincel',regla:'Regla',escuadra:'Escuadra',compas:'Compás',nivel:'Nivel'};
 root.append(el('div',{class:'cards'},...cards.map((c,n)=>{const face=c.t||names[c.i];const b=el('button',{class:'card','aria-label':`Carta ${n+1}, tapada`,onclick(){
  if(open.length===2||b.classList.contains('up'))return;b.classList.add('up');b.setAttribute('aria-label',face);play('tap');open.push([b,c,n]);
  if(open.length===2){tries++;const[x,y]=open;if(x[1].k===y[1].k){open=[];found++;x[0].classList.add('ok');y[0].classList.add('ok');say(`${names[c.k]}: ${w.pairs.find(p=>p[0]===c.k)[1].toLowerCase()}.`);if(found===w.pairs.length)setTimeout(win,700);}
   else setTimeout(()=>{[x,y].forEach(([q,,m])=>{q.classList.remove('up');q.setAttribute('aria-label',`Carta ${m+1}, tapada`);});open=[];},1000);}
 }},el('span',{class:'face',html:c.i?`<svg viewBox="0 0 60 60" fill="none">${icons[c.i]}</svg><small>${names[c.i]}</small>`:`<em>${c.t}</em>`}));return b;})));
},
pick(w,root,{win,say}){
 const sel=new Set(),box=el('div',{class:'bank big'});
 w.options.forEach(o=>box.append(el('button',{class:'token','aria-pressed':'false',onclick(e){const b=e.currentTarget;if(sel.has(o))sel.delete(o);else if(sel.size===w.need){say('Ya elegiste tres. Quitá una para cambiarla.',1);return;}else sel.add(o);b.classList.toggle('sel',sel.has(o));b.setAttribute('aria-pressed',String(sel.has(o)));say(`${sel.size} de 3 elegidas.`);}},o)));
 root.append(box,el('button',{class:'primary',onclick(){if(sel.size<3){say('Tienen que ser tres.',1);return;}const n=[...sel].filter(s=>w.accept.includes(s)).length;n===3?win():say(n?`${n} de las tres ${n===1?'es correcta':'son correctas'}.`:'Ninguna de esas tres.',1);}},'Dejar en el altar'));
},
mosaic(w,root,{win,say}){
 const near=i=>[i,i>2?i-3:-1,i<6?i+3:-1,i%3?i-1:-1,i%3<2?i+1:-1].filter(x=>x>=0);
 let g=Array.from({length:9},(_,i)=>i%2),todo=new Set(shuffle([0,1,2,3,4,5,6,7,8]).slice(0,4)),n=0,over=false;
 const flip=i=>near(i).forEach(j=>g[j]^=1),solved=()=>g.every((x,i)=>x===(i%2^g[0]));
 todo.forEach(flip);if(solved()){flip(4);todo.has(4)?todo.delete(4):todo.add(4);}
 const box=el('div',{class:'mosaic'}),cnt=el('p',{class:'note'});
 const bs=g.map((_,i)=>el('button',{onclick(){if(over)return;flip(i);todo.has(i)?todo.delete(i):todo.add(i);n++;play('tap');draw();if(solved()){over=true;setTimeout(win,600);}}}));
 const draw=()=>{bs.forEach((b,i)=>{b.className=g[i]?'w':'b';b.setAttribute('aria-label',`Fila ${(i/3|0)+1}, columna ${i%3+1}: ${g[i]?'blanca':'negra'}`);});cnt.textContent=n===1?'1 toque':`${n} toques`;};
 box.append(...bs);draw();root.append(box,cnt);
 return k=>{if(k>0){const i=[...todo][0];if(i!==undefined)bs[i].classList.add('tip');}};
},
riddles(w,root,{win,say}){
 let i=0;const box=el('div');root.append(box);
 const draw=()=>{const r=w.riddles[i];box.replaceChildren(el('p',{class:'note'},`Enigma ${i+1} de ${w.riddles.length}`),el('blockquote',{},r.q),
  el('form',{class:'answer',onsubmit(e){e.preventDefault();const v=norm(e.target.elements.a.value).replace(/^(EL|LA|LAS|LOS|UN|UNA) /,'');if(r.a.some(a=>norm(a)===v)){i++;play('chime');if(i===w.riddles.length)win();else{say('Correcto. Escuchá el siguiente.');draw();box.querySelector('input').focus();}}else say(v?'El Experto niega con la cabeza. Probá otra palabra.':'Escribí una palabra.',1);}},
   el('label',{},'Tu respuesta',el('input',{name:'a',autocomplete:'off',spellcheck:false})),el('button',{class:'primary'},'Responder')));};draw();
 return ()=>w.riddles[Math.min(i,3)].h;
}};
