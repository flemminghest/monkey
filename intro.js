(() => {
  const stage = document.querySelector('#intro');
  const canvas = document.querySelector('#snow');
  const ctx = canvas.getContext('2d');
  const message = document.querySelector('#message');
  const sound = document.querySelector('#sound');
  const progress = document.querySelector('#progress');
  const duration = 14000;
  let width, height, start, frame, lastPhase = -1, audio, enabled = false;
  let seed = 41;
  function random() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  const mints = Array.from({length: 460}, (_, i) => {
    const x = random();
    const depth = random();
    // A broad pile along the bottom, with small mounds near both edges.
    const mound = .025 * (Math.sin(x * 23) ** 2) + .025 * Math.abs(x - .5) * 2;
    return {x, floor: .985 - depth * (.075 + mound), birth: i * 19 + random()*430,
      fall: 1100 + random()*1000, radius: .006 + random()*.008,
      spin: random()*6.28, angle: random()*5, drift: (random()-.5)*.11,
      shade: random(), bounce: .012 + random()*.026};
  });
  function resize() {
    width = innerWidth; height = stage.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = width*dpr; canvas.height = height*dpr;
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function mint(x,y,r,angle,shade) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(angle);
    const ry = r * .64;
    ctx.fillStyle = '#447c6660';
    ctx.beginPath(); ctx.ellipse(1.3,2.4,r,ry,0,0,Math.PI*2); ctx.fill();
    const g = ctx.createLinearGradient(-r,-ry,r,ry);
    g.addColorStop(0,'#ffffff'); g.addColorStop(.5,'#f3fff8');
    g.addColorStop(1,shade > .5 ? '#a0dfc8' : '#c8e8ed');
    ctx.fillStyle=g; ctx.strokeStyle='#a5d3c3'; ctx.lineWidth=.65;
    ctx.beginPath(); ctx.ellipse(0,0,r,ry,0,0,Math.PI*2);
    ctx.ellipse(0,0,r*.34,ry*.37,0,0,Math.PI*2,true);
    ctx.fill('evenodd'); ctx.stroke();
    ctx.restore();
  }
  function draw(t) {
    ctx.clearRect(0,0,width,height);
    const unit = Math.min(width,height*1.6);
    for (const p of mints) {
      let age=t-p.birth;
      if(age<0) continue;
      let u=age/p.fall, x=p.x, y;
      if(u<1) {
        y=-.06+(p.floor+.06)*u*u;
        x += p.drift*(1-u) + Math.sin(u*5+p.spin)*.012*(1-u);
      } else {
        const b=age-p.fall;
        const bounceTime=420;
        const q=Math.min(1,b/bounceTime);
        y=p.floor - p.bounce * Math.sin(q*Math.PI) * (1-q*.5);
      }
      const moving=Math.min(u,1);
      mint(x*width,y*height,Math.max(3,unit*p.radius),p.angle+p.spin*moving,p.shade);
    }
  }
  function tone(freq, when, length, type='sine', volume=.055) {
    if(!enabled || !audio) return;
    const t=audio.currentTime+when, osc=audio.createOscillator(), gain=audio.createGain();
    osc.type=type; osc.frequency.setValueAtTime(freq,t);
    gain.gain.setValueAtTime(0,t); gain.gain.linearRampToValueAtTime(volume,t+.018);
    gain.gain.exponentialRampToValueAtTime(.001,t+length);
    osc.connect(gain); gain.connect(audio.destination); osc.start(t); osc.stop(t+length+.02);
  }
  function cue(phase) {
    if(phase===0) {tone(523,0,.25);tone(659,.10,.27);tone(784,.20,.4)}
    if(phase===1) {tone(440,0,.15,'triangle');tone(587,.12,.25,'triangle')}
    if(phase===2) {tone(880,0,.12,'triangle',.1);tone(1175,.06,.22,'sine',.09);tone(1568,.14,.3)}
    if(phase===3) {tone(659,0,.3);tone(784,.12,.35);tone(1047,.25,.5)}
    if(phase===4) {tone(784,0,.22);tone(988,.12,.3);tone(1319,.24,.5)}
  }
  function phaseAt(t) { return t<2800?0:t<4200?1:t<6900?2:t<10200?3:4; }
  function animate(now) {
    if(start===undefined) start=now;
    const t=now-start, phase=phaseAt(t);
    if(phase!==lastPhase) {
      lastPhase=phase;
      stage.classList.toggle('enter',phase>=0);
      stage.classList.toggle('look',phase===1);
      stage.classList.toggle('five',phase===2);
      stage.classList.toggle('flash',phase===2);
      stage.classList.toggle('embrace',phase>=3);
      message.textContent=['','','High five!','Et kram!','Onkey VS. Monkey'][phase];
      cue(phase);
    }
    draw(t);
    progress.style.width=Math.min(100,t/duration*100)+'%';
    if(t<duration) frame=requestAnimationFrame(animate);
    else finish();
  }
  function finish() {
    cancelAnimationFrame(frame);
    try {sessionStorage.setItem('onkey-monkey-intro-seen','1')} catch {}
    location.replace('index.html');
  }
  function replay() {
    cancelAnimationFrame(frame); start=undefined; lastPhase=-1;
    stage.classList.remove('enter','look','five','flash','embrace');
    message.textContent=''; progress.style.width='0';
    // Reset the entrance positions before starting the next walk.
    void stage.offsetWidth;
    frame=requestAnimationFrame(animate);
  }
  sound.addEventListener('click',async () => {
    if(enabled) enabled=false;
    else {
      try {
        const AudioContext=window.AudioContext||window.webkitAudioContext;
        audio ||= new AudioContext();
        await audio.resume(); enabled=true; cue(0);
      } catch { enabled=false; }
    }
    sound.textContent=enabled?'🔊 Lyd til':'🔇 Slå lyd til';
    sound.setAttribute('aria-pressed',String(enabled));
  });
  document.querySelector('#skip').onclick=finish;
  document.querySelector('#replay').onclick=replay;
  addEventListener('resize',resize);
  resize();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stage.classList.add('embrace'); message.textContent='Onkey VS. Monkey'; draw(14000);
    progress.style.width='100%';
  } else replay();
})();
