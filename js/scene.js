const P=(x,y)=>`${x.toFixed(1)},${y.toFixed(1)}`;
const at=(u,z)=>[500+u*500/z,247+453/z];

function floor(){
  let s='';const rows=14,z0=1,z1=2.78,st=(z1-z0)/rows;
  for(let r=0;r<rows;r++)for(let c=0;c<10;c++){
    const a=z0+r*st,b=a+st,u=-1+c*.2,v=u+.2;
    s+=`<polygon points="${P(...at(u,a))} ${P(...at(v,a))} ${P(...at(v,b))} ${P(...at(u,b))}" fill="${(r+c)%2?'#e6e3da':'#1b1d2b'}"/>`;
  } return s;
}
function stars(){
  let s='',n=0;
  // posiciones fijas dentro del trapecio del techo
  for(let i=0;i<66;i++){const t=((i*37)%66)/66,y=8+t*150,half=490-(y/170)*310,x=500+(((i*61)%66)/33-1)*half*.95;
    s+=`<circle class="star" data-n="${n++%11}" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2.6-t*1.5).toFixed(1)}"/>`;}
  return s;
}
const column=x=>`<g transform="translate(${x} 0)">
 <rect x="-52" y="620" width="104" height="26" fill="#7d5a22"/><rect x="-43" y="600" width="86" height="22" fill="#a97e33"/>
 <rect x="-32" y="190" width="64" height="412" fill="url(#brass)"/>
 ${[-20,-8,6,19].map(i=>`<path d="M${i} 194V600" stroke="#6d4c1a" stroke-width="2.5" opacity=".55"/>`).join('')}
 <path d="M-34 190Q-52 160-56 142H56Q52 160 34 190Z" fill="#c1933f"/><rect x="-60" y="128" width="120" height="16" fill="#dcb25a"/>
 ${[-32,0,32].map((i,k)=>`<g transform="translate(${i} ${k==1?100:112})"><circle r="19" fill="#9c2438"/><path d="M-7-16-9-28-2-21 2-29 4-21 10-27 7-16Z" fill="#c1933f"/><path d="M-6-4Q0 8 8 2" stroke="#e08a8f" stroke-width="3" fill="none"/></g>`).join('')}</g>`;

const skins=['#e8bd98','#c98f66','#8b5a3c','#f0cdb0','#a8704c'],hairs=['#2a211d','#8a8683','#4b3020','#d5d1cb','#15120f'];
export function person(i,o={}){
  const h=hairs[(i*3+1)%5],k=skins[(i*2)%5];
  return `<g class="bob" style="animation-delay:${-i*.7}s"><ellipse cy="2" rx="42" ry="7" fill="#05070f" opacity=".45"/>
  <path d="M-25 0-21-120H21L25 0H5L0-85-5 0Z" fill="#12141f"/><path d="M-34-205Q0-226 34-205L40-105Q0-92-40-105Z" fill="#1c2030"/>
  <path d="M-9-214 0-165 9-214Z" fill="#f4f2ea"/><path d="M-3-208H3L4-172 0-164-4-172Z" fill="#12141f"/>
  ${o.collar?`<path d="M-31-207 0-140 31-207" fill="none" stroke="#a3263a" stroke-width="10"/><circle cy="-137" r="9" fill="#d3a548"/>`:''}
  <path d="M-25-130H25V-70H-25Z" fill="#fbfaf4" stroke="#b9b5a6"/><path d="M-25-130 0-153 25-130Z" fill="#efece1" stroke="#b9b5a6"/>
  <circle cx="-38" cy="-100" r="9" fill="#fbfaf4"/><circle cx="38" cy="-100" r="9" fill="#fbfaf4"/>
  <rect x="-8" y="-228" width="16" height="20" fill="${k}"/><ellipse cy="-245" rx="20" ry="24" fill="${k}"/>
  <path d="M-21-245Q-24-275 0-274 24-275 21-245 14-262 0-260-14-262-21-245Z" fill="${h}"/>${i%3==1?`<path d="M-17-240Q0-206 17-240 8-230 0-231-8-230-17-240Z" fill="${h}"/>`:''}</g>`;
}
export const flame=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="26" fill="url(#glow)"/><path class="flame" d="M0-22C10-8 9 4 0 6-9 4-9-6 0-22Z" fill="#ffd98a"/><path class="flame" d="M0-9C4-2 4 3 0 4-4 3-4-2 0-9Z" fill="#fff7dc"/></g>`;

// Dibujos de las herramientas (caja 0..60)
export const icons={
 mazo:'<path d="M27 25h7v31h-7z" fill="#9b6b35"/><path d="M12 6h37l-4 22H16z" fill="#c99a55"/>',
 cincel:'<path d="M26 4h9v16h-9z" fill="#9b6b35"/><path d="M27 20h7v24l4 12H23l4-12z" fill="#9aa4b5"/>',
 regla:'<g transform="rotate(-40 30 30)"><path d="M0 23h60v14H0z" fill="#d3a548"/><path d="M8 23v7M16 23v5M24 23v7M32 23v5M40 23v7M48 23v5" stroke="#3b2a0d" stroke-width="2"/></g>',
 escuadra:'<path d="M7 12h10v31h37v10H7z" fill="#d3a548"/>',
 compas:'<path d="M30 8 12 54M30 8l18 46" stroke="#9aa4b5" stroke-width="6" stroke-linecap="round"/><path d="M20 36q10 7 20 0" stroke="#d3a548" stroke-width="4" fill="none"/><circle cx="30" cy="9" r="6" fill="#d3a548"/>',
 nivel:'<path d="M30 6 54 50H44L30 24 16 50H6z" fill="#d3a548"/><path d="M14 38h32v6H14z" fill="#d3a548"/><path d="M30 12v31" stroke="#a3263a" stroke-width="2"/><circle cx="30" cy="45" r="4" fill="#a3263a"/>'
};

const spots={
 lugares:[232,262,60,`<path d="M-42-62 40-32V46L-42 56Z" fill="#ded8c4" stroke="#7d5a22" stroke-width="5"/><path d="M-26-36 25-18V28L-26 34Z" fill="none" stroke="#28407c" stroke-width="3"/><path d="M-26 0 25 5M0-27V31" stroke="#a3263a" stroke-width="2"/>`],
 memoria:[768,262,60,`<path d="M42-62-40-32V46L42 56Z" fill="#8f2135" stroke="#d3a548" stroke-width="5"/><g transform="translate(-27 -27) scale(.9)">${icons.escuadra}</g><g transform="translate(-27 -31) scale(.9)">${icons.compas}</g>`],
 pilares:[372,452,48,[-28,0,28].map((x,i)=>`<g transform="translate(${x} ${i==1?-8:4})"><path d="M-9 40h18v6H-9zM-6-26H6V40H-6zM-10-34h20v8h-20z" fill="${['#e6e3da','#c9c5b6','#d3a548'][i]}"/></g>`).join('')],
 luces:[500,462,54,`<path d="M-40-14H40L46 44H-46Z" fill="#8f2135"/><path d="M-46-22H46V-10H-46Z" fill="#d3a548"/><path d="M-28-24Q-14-34 0-26 14-34 28-24L32-40Q14-48 0-41-14-48-32-40Z" fill="#fbfaf4" stroke="#8d8570"/><path d="M-14-32 0-54 14-32" fill="none" stroke="#9aa4b5" stroke-width="4"/><path d="M-13-46 0-30 13-46" fill="none" stroke="#d3a548" stroke-width="4"/>`],
 elementos:[628,452,48,`<path d="M-24 0H24Q20 24 0 24-20 24-24 0Z" fill="#a97e33"/><path d="M-3 22-18 48M3 22 18 48M0 22V48" stroke="#a97e33" stroke-width="5"/><path class="flame" d="M0-44C20-20 18 0 0 2-18 0-16-18-6-26-6-18 0-20 0-44Z" fill="#e8772e"/><path class="flame" d="M0-22C9-8 8 0 0 1-8 0-7-10 0-22Z" fill="#ffd98a"/>`],
 piedra:[262,610,62,`<path d="M-50 32-56-4-34-34-2-44 30-36 54-10 48 30 10 42Z" fill="#8f949f"/><path d="M-34-34-10-12-56-4M-10-12 30-36M-10-12 10 42M-10-12 54-10" stroke="#5d626e" stroke-width="3" fill="none"/><path d="M-10-12-34-34-2-44 30-36Z" fill="#b6bac2"/>`],
 vitriol:[386,618,54,`<path d="M-46 14H46V22H-46zM-38 22h8v22h-8zM30 22h8v22h-8z" fill="#5b3a22"/><path d="M-36-12Q-36-36-14-36 8-36 8-12L2 0V13H-28V0Z" fill="#e6dfc9"/><circle cx="-22" cy="-12" r="6" fill="#1b1d2b"/><circle cx="-5" cy="-12" r="6" fill="#1b1d2b"/><path d="M-13-4-16 3h5zM-20 6v7M-13 6v7M-6 6v7" stroke="#1b1d2b" fill="#1b1d2b" stroke-width="2"/><path d="M18-24H40M18 12H40" stroke="#a97e33" stroke-width="5"/><path d="M21-22H37Q37-12 29-6 37 0 37 10H21Q21 0 29-6 21-12 21-22Z" fill="#a9c3d8" opacity=".8"/><path d="M23 9Q29-2 35 9Z" fill="#d3a548"/>`],
 mosaico:[505,622,50,`<g transform="scale(1 .55)">${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${-42+(i%3)*28}" y="${-42+(i/3|0)*28}" width="28" height="28" fill="${[0,1,2,5,6].includes(i)?'#fbfaf4':'#a3263a'}"/>`).join('')}<rect x="-42" y="-42" width="84" height="84" fill="none" stroke="#d3a548" stroke-width="5"/></g>`],
 regla:[622,618,54,`<g transform="rotate(-9)"><rect x="-52" y="-2" width="104" height="17" fill="#d3a548"/>${Array.from({length:12},(_,i)=>`<path d="M${-46+i*8.4}-2v${i%3?6:10}" stroke="#3b2a0d" stroke-width="2"/>`).join('')}</g><g transform="translate(-36 -46) rotate(18 30 30) scale(.85)">${icons.mazo}</g>`],
 cifra:[728,618,54,`<path d="M-38-40H30Q42-40 42-28V-20H30V34Q30 42 20 42H-46Q-38 40-38 30Z" fill="#ded8c4" stroke="#8d8570" stroke-width="2"/><path d="M-26-26v14h14M0-26h14v14M-26 0h14v14M0 14V0h14v14M-26 26l7-8 7 8" stroke="#1b1d2b" stroke-width="3.5" fill="none"/>`],
 enigmas:[818,572,64,`<g transform="translate(0 72) scale(.62)">${person(2,{collar:1})}<path d="M54-10V-250" stroke="#d3a548" stroke-width="6"/><circle cx="54" cy="-256" r="9" fill="#d3a548"/></g>`]
};
export const spotOrder=Object.keys(spots);

const seats=[];for(let i=0;i<6;i++){const z=1.55+i*.22;seats.push([-.84,z]);seats.push([.84,z]);}
seats.pop(); // once lugares
const officers=[[500,372,.36,'Venerable Maestro'],[418,384,.34,'Orador'],[582,384,.34,'Secretario'],[380,412,.38,'Primer Vigilante'],[620,412,.38,'Segundo Vigilante'],[452,402,.37,'Hospitalario']];

export function build(names){
 const fig=(cls,i,inner,x,y,s)=>`<g class="walker ${cls}" data-i="${i}" data-to="translate(${x}px,${y}px) scale(${s})" style="transform:translate(500px,1010px) scale(1)">${inner}</g>`;
 return `<svg id="scene" viewBox="0 0 1000 700" role="group" aria-label="Interior del templo">
 <defs><linearGradient id="brass"><stop stop-color="#7d5a22"/><stop offset=".4" stop-color="#e0b965"/><stop offset="1" stop-color="#7d5a22"/></linearGradient>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#152454"/><stop offset="1" stop-color="#3a62ab"/></linearGradient>
 <radialGradient id="glow"><stop stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
 <radialGradient id="dark" cx="500" cy="440" r="620" gradientUnits="userSpaceOnUse"><stop stop-color="#0a1030" stop-opacity=".55"/><stop offset=".45" stop-color="#080d26"/><stop offset="1" stop-color="#050818"/></radialGradient></defs>
 <path d="M0 0H1000L680 170H320Z" fill="url(#sky)"/><path d="M0 0 320 170V410L0 700Z" fill="#7c1c2e"/><path d="M1000 0 680 170V410L1000 700Z" fill="#7c1c2e"/>
 <path d="M0 520 320 338V410L0 700ZM1000 520 680 338V410L1000 700Z" fill="#4a2a1c"/>
 <rect x="320" y="170" width="360" height="240" fill="#96263a"/>${stars()}
 <path d="M0 18Q60 90 110 78C148 68 178 122 215 132S245 184 320 184H680C755 184 748 142 785 132S852 88 890 78 940 90 1000 18" fill="none" stroke="#d3a548" stroke-width="5"/>
 ${[[110,78],[215,132],[785,132],[890,78],[410,184],[590,184]].map(([x,y])=>`<path d="M${x-9} ${y}q9-13 18 0-9 13-18 0" fill="none" stroke="#d3a548" stroke-width="4"/>`).join('')}
 ${floor()}
 <path d="M345 410H655L672 424H328ZM328 424H672V432H328Z" fill="#c9c5b6"/><path d="M328 424H672V432H328Z" fill="#8d8b85"/>
 <g><circle cx="372" cy="232" r="17" fill="#e0b965"/>${Array.from({length:12},(_,i)=>`<path d="M372 209v-8" stroke="#e0b965" stroke-width="3" transform="rotate(${i*30} 372 232)"/>`).join('')}<path d="M636 212a21 21 0 1 0 0 40 24 24 0 0 1 0-40Z" fill="#dfe4ec"/></g>
 <path d="M438 410V268Q500 226 562 268V410Z" fill="#4c0f1c"/><path d="M432 270Q500 214 568 270L560 284Q500 240 440 284Z" fill="#d3a548"/>
 <g id="delta"><circle cx="500" cy="212" r="52" fill="url(#glow)"/><path d="M500 184 530 236H470Z" fill="#ffd98a" stroke="#7d5a22" stroke-width="3"/><path d="M486 220Q500 207 514 220 500 232 486 220Z" fill="#fbfaf4" stroke="#1b1d2b" stroke-width="2"/><circle cx="500" cy="220" r="4.5" fill="#1b1d2b"/></g>
 <path d="M474 408V318Q500 300 526 318V408Z" fill="#a3263a" stroke="#d3a548" stroke-width="4"/>
 ${officers.map((o,i)=>fig('officer',i,person(i+4,{collar:1}),o[0],o[1]+30,o[2])).join('')}
 ${seats.map(([u,z],i)=>[u,z,i]).sort((a,b)=>b[1]-a[1]).map(([u,z,i])=>{const[x,y]=at(u,z);return fig('brother',i,person(i),x.toFixed(1),y.toFixed(1),(.98/z).toFixed(3));}).join('')}
 ${column(78)}${column(922)}
 <rect id="darkness" width="1000" height="700" fill="url(#dark)"/>
 ${spotOrder.map(id=>{const[x,y,r,art]=spots[id];return `<g class="spot" id="spot-${id}" data-id="${id}" role="button" tabindex="0" aria-label="${names[id]}" transform="translate(${x} ${y})"><circle class="halo" r="${r+12}" fill="url(#glow)"/><rect class="hit" x="${-r}" y="${-r}" width="${2*r}" height="${2*r}" rx="8"/><g class="art">${art}</g><g class="lit">${flame(r-14,-r+16,.75)}</g></g>`;}).join('')}
 <g class="spot" id="spot-tenida" role="button" tabindex="0" aria-label="Abrir la Tenida" transform="translate(500 345)"><circle class="halo" r="85" fill="url(#glow)"/><rect class="hit" x="-52" y="-72" width="104" height="130"/></g>
 </svg>`;
}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const go=(el,quick)=>{if(quick)el.style.transition='none';el.style.transform=el.dataset.to;el.classList.add('in');if(quick){el.getBoundingClientRect();el.style.transition='';}};
export function update(done,total,quick){
 document.querySelector('#darkness').style.opacity=.9*(1-done.length/total);
 document.querySelectorAll('.star').forEach(s=>s.classList.toggle('on',+s.dataset.n<done.length));
 document.querySelectorAll('.brother').forEach(b=>{if(+b.dataset.i<done.length&&!b.classList.contains('in'))go(b,quick);});
 spotOrder.forEach(id=>document.querySelector('#spot-'+id).classList.toggle('done',done.includes(id)));
 document.querySelector('#spot-tenida').classList.toggle('ready',done.length===total);
}
export function enterOfficers(){document.querySelectorAll('.officer').forEach((o,i)=>setTimeout(()=>go(o),i*380));}
export function speaker(who){document.querySelectorAll('.officer').forEach((o,i)=>o.classList.toggle('talking',officers[i][3]===who));}
export function camera(to){
 const svg=document.querySelector('#scene'),from=svg.getAttribute('viewBox').split(' ').map(Number),t0=performance.now(),d=calm()?1:1800;
 return new Promise(r=>{(function f(t){const k=Math.min(1,Math.max(0,(t-t0)/d)),e=k<.5?2*k*k:1-(2-2*k)**2/2;svg.setAttribute('viewBox',from.map((a,i)=>a+(to[i]-a)*e).join(' '));k<1?requestAnimationFrame(f):r();})(t0);});
}
