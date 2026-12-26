'use strict';
const scene=document.getElementById('scene'),buttons=[...document.querySelectorAll('button[data-state]')],status=document.getElementById('status');
const expressions={
 curious:['Monkey kigger nysgerrigt på klodsen.','Baby-Monkey sidder på græsset med en rød klods og kigger nysgerrigt på den.'],
 happy:['Monkey smiler glad.','Baby-Monkey smiler glad med klodsen i hænderne.'],
 cry:['Monkey græder med tårer på kinderne.','Baby-Monkey græder med tårer på kinderne og holder klodsen.']
};
function select(state){
 if(!expressions[state])return;
 scene.dataset.state=state;scene.setAttribute('aria-label',expressions[state][1]);
 status.textContent=expressions[state][0];
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.state===state)));
}
buttons.forEach((b,i)=>{
 b.addEventListener('click',()=>select(b.dataset.state));
 b.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();let next=(i+(e.key==='ArrowRight'?1:2))%3;buttons[next].focus();select(buttons[next].dataset.state)});
});
