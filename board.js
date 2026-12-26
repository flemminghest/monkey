'use strict';
const byId=id=>document.getElementById(id);
let data=DEFAULT_GAMES;
try{const local=JSON.parse(localStorage.getItem('onkey-monkey-games-v1'));if(Array.isArray(local)&&local.length===16&&local.every((g,i)=>g.year===2011+i&&typeof g.title==='string'&&typeof g.desc==='string'))data=local}catch{}
let selected=2011;
const query=Number(new URLSearchParams(location.search).get('year'));
if(Number.isInteger(query)&&query>=2011&&query<=2026)selected=query;
const buttons=[];
for(let i=0;i<16;i++){
 const y=2011+i,b=document.createElement('button');
 b.className='year';b.style.left=(5.9+i*(89.1/15))+'%';b.type='button';
 b.setAttribute('aria-label','Vælg '+y);b.title=String(y);
 b.addEventListener('click',()=>choose(y));byId('years').append(b);buttons.push(b);
}
function choose(y,update=true){
 selected=Math.max(2011,Math.min(2026,y));const g=data[selected-2011];
 byId('marker').style.left=(5.9+(selected-2011)*89.1/15)+'%';
 byId('label').textContent='ÅR '+selected+' · MINISPIL '+(selected-2010);
 byId('title').textContent=g.title;byId('description').textContent=g.desc;
 byId('launch').href=selected===2011?'visitors.html':'game.html?year='+selected;
 byId('prev').disabled=selected===2011;byId('next').disabled=selected===2026;
 buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected-2011)));
 if(update){try{history.replaceState(null,'','?year='+selected)}catch{}}
}
byId('prev').onclick=()=>choose(selected-1);
byId('next').onclick=()=>choose(selected+1);
document.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();choose(selected+(e.key==='ArrowRight'?1:-1))});
choose(selected,false);
