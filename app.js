'use strict';
const $=id=>document.getElementById(id);
const copy=x=>JSON.parse(JSON.stringify(x));
const types=['tap','order','memory','catch'];
const storeKey='onkey-monkey-games-v1', progressKey='onkey-monkey-progress-v1';
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
function validate(data){
 if(!Array.isArray(data)||data.length!==16)throw Error('Filen skal indeholde 16 år.');
 return data.map((v,i)=>{
  if(!v||v.year!==2011+i||typeof v.title!=='string'||!v.title.trim()||v.title.length>70||typeof v.desc!=='string'||v.desc.length>300||!types.includes(v.type)||!Number.isInteger(v.goal)||v.goal<3||v.goal>12)throw Error('Ugyldige data ved '+(2011+i));
  return {year:v.year,title:v.title,desc:v.desc,type:v.type,goal:v.goal}
 })
}
let games;try{games=validate(read(storeKey,DEFAULT_GAMES))}catch{games=copy(DEFAULT_GAMES)}
let completed=read(progressKey,[]);if(!Array.isArray(completed))completed=[];
let selected=2011,active=false,round=0,timer=null,cleanup=()=>{};
const requested=Number(new URLSearchParams(location.search).get('year'));if(requested>=2011&&requested<=2026&&Number.isInteger(requested))selected=requested;
function game(){return games[selected-2011]}
function stop(){active=false;round++;clearTimeout(timer);cleanup();cleanup=()=>{}}
function button(label,fn,cls='tile'){let b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.onclick=fn;return b}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function progress(){
 $('bar').style.width=(completed.length/16*100)+'%';
 $('progress').textContent=completed.length+' af 16 år gennemført';
}
function select(year,update=true){
 stop();selected=year;let g=game();
 $('title').textContent=g.title;$('desc').textContent=g.desc;
 $('meta').textContent='ÅR '+year+' · MINISPIL '+(year-2010);
 $('age').textContent=year===2011?'Prolog': 'Monkey · cirka '+(year-2012)+' år';
 $('board').replaceChildren();let msg=document.createElement('p');msg.textContent='Tryk på Start minispil';$('board').append(msg);
 $('status').textContent=completed.includes(year)?'Gennemført ✓':'';
 $('start').textContent='Start minispil';
 document.querySelectorAll('#timeline button').forEach(b=>b.setAttribute('aria-current',String(+b.dataset.year===year)));
 if(update){try{let u=new URL(location.href);u.searchParams.set('year',year);history.replaceState(null,'',u)}catch{}}
 progress();
}
for(let y=2011;y<=2026;y++){
 let b=button(y,()=>select(y),'');b.dataset.year=y;b.style.setProperty('--h',String((y-2011)*22));$('timeline').append(b);
 let opt=document.createElement('option');opt.value=y;opt.textContent=y;$('editYear').append(opt);
}
function win(){stop();$('status').textContent='Gennemført! ★';$('start').textContent='Spil igen';if(!completed.includes(selected)){completed.push(selected);write(progressKey,completed)}progress()}
function start(){
 stop();active=true;const id=round;const g=game();const board=$('board');board.replaceChildren();$('status').textContent='0 / '+g.goal;$('start').textContent='Start igen';
 let count=0;function hit(){count++;$('status').textContent=count+' / '+g.goal;if(count>=g.goal){win();return true}return false}
 if(g.type==='tap'||g.type==='catch'){
  let target=button(g.type==='tap'?'⭐':'🟣',()=>{if(!active)return;if(hit())return;place()},'target');
  function place(){let maxX=Math.max(0,board.clientWidth-target.offsetWidth-12),maxY=Math.max(0,board.clientHeight-target.offsetHeight-12);target.style.left=(6+Math.random()*maxX)+'px';target.style.top=(6+Math.random()*maxY)+'px'}
  board.append(target);place();
  if(g.type==='catch'){let tick=()=>{if(active&&id===round){place();timer=setTimeout(tick,1200)}};timer=setTimeout(tick,1200)}
 }else if(g.type==='order'){
  let grid=document.createElement('div');grid.className='board-grid';board.append(grid);let next=1;
  shuffle(Array.from({length:g.goal},(_,i)=>i+1)).forEach(n=>{
   let b=button(n,()=>{if(!active||b.disabled)return;if(n!==next){$('status').textContent='Prøv '+next;return}b.disabled=true;b.classList.add('done');next++;hit()});grid.append(b)
  })
 }else{
  let grid=document.createElement('div');grid.className='board-grid';board.append(grid);
  let symbols=['★','●','◆','♥','☀','☾','♣','✿','▲','☁','♫','✦'],cards=shuffle([...symbols.slice(0,g.goal),...symbols.slice(0,g.goal)]);
  let open=[],locked=false;
  cards.forEach(sym=>{
   let b=button('?',()=>{
    if(!active||locked||b.disabled||open.includes(b))return;
    b.textContent=sym;open.push(b);
    if(open.length===2){locked=true;let [a,d]=open;
     timer=setTimeout(()=>{if(!active||id!==round)return;
      if(a.textContent===d.textContent){a.disabled=d.disabled=true;a.classList.add('done');d.classList.add('done');hit()}
      else{a.textContent=d.textContent='?'}
      open=[];locked=false
     },650)
    }
   });grid.append(b)
  })
 }
}
$('start').onclick=start;
function loadEditor(){let g=games[+$('editYear').value-2011];$('editTitle').value=g.title;$('editDesc').value=g.desc;$('editType').value=g.type;$('editGoal').value=g.goal}
$('editorToggle').onclick=()=>{$('editor').hidden=!$('editor').hidden;if(!$('editor').hidden){$('editYear').value=selected;loadEditor();$('editor').scrollIntoView({behavior:'smooth'})}};
$('editYear').onchange=loadEditor;
$('save').onclick=()=>{
 let i=+$('editYear').value-2011,next=copy(games);
 next[i]={year:2011+i,title:$('editTitle').value.trim(),desc:$('editDesc').value.trim(),type:$('editType').value,goal:Number($('editGoal').value)};
 try{games=validate(next);let ok=write(storeKey,games);select(2011+i);$('editStatus').textContent=ok?'Gemt i denne browser. Eksportér for at dele.':'Kun gemt i denne session. Eksportér JSON for at beholde ændringerne.'}catch(e){$('editStatus').textContent=e.message}
};
$('export').onclick=()=>{
 let url=URL.createObjectURL(new Blob([JSON.stringify(games,null,2)],{type:'application/json'}));
 let a=document.createElement('a');a.href=url;a.download='onkey-monkey-games.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)
};
$('import').onchange=async e=>{
 let f=e.target.files[0];if(!f)return;
 try{let next=validate(JSON.parse(await f.text()));games=next;let ok=write(storeKey,games);select(selected);loadEditor();$('editStatus').textContent=ok?'Importeret og gemt lokalt.':'Importeret i denne session.'}catch(err){$('editStatus').textContent='Kunne ikke importere: '+err.message}e.target.value=''
};
$('reset').onclick=()=>{if(!confirm('Gendan standardspillene i denne browser?'))return;games=copy(DEFAULT_GAMES);write(storeKey,games);select(selected);loadEditor();$('editStatus').textContent='Standardspillene er gendannet.'};
select(selected,false);
if(new URLSearchParams(location.search).get('edit')==='1')$('editorToggle').click();
