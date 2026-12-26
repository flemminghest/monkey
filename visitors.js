'use strict';
const $=id=>document.getElementById(id);
const people={
 heidi:{name:'Heidi',points:3,expression:'curious',tone:[523,659]},
 mor:{name:'Mor',points:5,expression:'happy',tone:[659,784,880]},
 onkey:{name:'Onkey',points:8,expression:'cry',tone:[392,330,294]}
};
const buttons=[...document.querySelectorAll('.choice')];
let audio=null,sound=true,state='idle',score=0,order=[],round=-1,answered=false,elapsed=0,origin=0,raf=0,previousSecond=3;
function unlock(){
 try{const Audio=window.AudioContext||window.webkitAudioContext;if(!audio&&Audio)audio=new Audio();if(audio?.state==='suspended')audio.resume().catch(()=>{})}catch{}
}
function chime(notes){
 if(!sound||!audio||audio.state!=='running')return;
 const t=audio.currentTime;
 notes.forEach((f,i)=>{const o=audio.createOscillator(),v=audio.createGain(),s=t+i*.105;o.type='sine';o.frequency.value=f;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(.065,s+.018);v.gain.exponentialRampToValueAtTime(.001,s+.16);o.connect(v);v.connect(audio.destination);o.start(s);o.stop(s+.17)});
}
function shuffled(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function showRound(n){
 round=n;answered=false;previousSecond=3;
 const who=order[n],p=people[who];
 $('stage').dataset.expression=p.expression;
 const v=$('visitor');v.hidden=false;v.className='visitor from-'+['left','right','back'][Math.floor(Math.random()*3)];
 $('visitorImg').src='visitors/'+who+'.png';
 void v.offsetWidth;v.classList.add('enter');
 $('round').textContent='Runde '+(n+1)+' / 15';
 $('feedback').textContent='Hvem kommer?';
 buttons.forEach(b=>{b.disabled=false;b.classList.remove('correct','wrong')});
 chime(p.tone);
}
function choose(who){
 if(state!=='playing'||answered||round<0)return;
 const ms=elapsed+performance.now()-origin;
 if(ms>=45000||(Math.floor(ms/3000)!==round))return;
 answered=true;const correct=order[round],p=people[correct];
 buttons.forEach(b=>{b.disabled=true;if(b.dataset.person===correct)b.classList.add('correct');else if(b.dataset.person===who)b.classList.add('wrong')});
 if(who===correct){score+=p.points;$('score').textContent=score;$('feedback').textContent='Rigtigt! +'+p.points+' point';chime([784,988])}
 else{$('feedback').textContent='Det var '+p.name;chime([220,196])}
}
function end(){
 state='finished';cancelAnimationFrame(raf);$('clock').textContent='0';$('seconds').textContent='0';$('countdown').style.setProperty('--remaining','0%');
 $('feedback').textContent='Tid ude! '+score+' point';$('visitor').hidden=true;
 buttons.forEach(b=>b.disabled=true);$('start').hidden=false;$('start').textContent='Spil igen ↻';$('pause').hidden=true;
 try{const best=Math.max(score,Number(localStorage.getItem('monkey-visitors-best'))||0);localStorage.setItem('monkey-visitors-best',String(best))}catch{}
 chime([523,659,784,1047]);
}
function tick(now){
 if(state!=='playing')return;
 const ms=elapsed+now-origin;if(ms>=45000){end();return}
 const n=Math.floor(ms/3000);
 if(n!==round)showRound(n);
 const left=3000-(ms%3000),secs=Math.ceil(left/1000);
 $('clock').textContent=Math.ceil((45000-ms)/1000);
 $('seconds').textContent=secs;$('countdown').style.setProperty('--remaining',(left/3000*100)+'%');
 if(secs!==previousSecond){previousSecond=secs;if(secs===1&&!answered)chime([440])}
 if(left<150&&!answered){buttons.forEach(b=>b.disabled=true);$('feedback').textContent='Svartiden er slut';}
 raf=requestAnimationFrame(tick);
}
function start(){
 unlock();score=0;elapsed=0;round=-1;answered=false;order=shuffled([...Array(5)].flatMap(()=>['heidi','mor','onkey']));
 $('score').textContent='0';$('clock').textContent='45';state='playing';origin=performance.now();
 $('start').hidden=true;$('pause').hidden=false;$('pause').textContent='Pause';cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);
}
function pause(){
 if(state==='playing'){elapsed+=performance.now()-origin;state='paused';cancelAnimationFrame(raf);$('feedback').textContent='På pause';buttons.forEach(b=>b.disabled=true);$('pause').textContent='Fortsæt'}
 else if(state==='paused'){unlock();state='playing';origin=performance.now();$('pause').textContent='Pause';$('feedback').textContent=answered?'Svar registreret':'Hvem kommer?';buttons.forEach(b=>b.disabled=answered);raf=requestAnimationFrame(tick)}
}
$('start').onclick=start;$('pause').onclick=pause;
buttons.forEach(b=>b.onclick=()=>choose(b.dataset.person));
$('sound').onclick=()=>{sound=!sound;$('sound').textContent=sound?'🔊 Lyd til':'🔇 Lyd fra';$('sound').setAttribute('aria-pressed',String(sound));if(sound){unlock();chime([659])}};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&state==='playing')pause()});
document.addEventListener('keydown',e=>{if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||state!=='playing')return;const i=['1','2','3'].indexOf(e.key);if(i>=0)choose(buttons[i].dataset.person)});
