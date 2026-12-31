(() => {
  const $ = (s) => document.querySelector(s);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const music = $('#bgMusic'), musicPlay = $('#musicPlay'), equalizer = $('#equalizer');
  const soundToggle = $('#soundToggle'), soundLabel = $('#soundLabel');
  let musicOn = false;

  // Music is deliberately user-initiated: browsers block autoplay with sound.
  async function toggleMusic() {
    if (!musicOn) {
      try { await music.play(); musicOn = true; musicPlay.textContent = 'Ⅱ'; equalizer.classList.add('playing'); soundToggle.classList.add('active'); soundLabel.textContent = 'SOUND ON'; }
      catch (_) { soundLabel.textContent = 'ADD MP3'; }
    } else {
      music.pause(); musicOn = false; musicPlay.textContent = '▶'; equalizer.classList.remove('playing'); soundToggle.classList.remove('active'); soundLabel.textContent = 'SOUND OFF';
    }
  }
  musicPlay.addEventListener('click', toggleMusic);
  soundToggle.addEventListener('click', toggleMusic);
  $('#volume').addEventListener('input', e => music.volume = Number(e.target.value));
  music.volume = .55;

  // Video showcase controls. Replace the placeholder MP4 in assets/videos/.
  const video = $('#featureVideo');
  let videoOn = false;
  $('#videoPlay').addEventListener('click', () => {
    if (!videoOn) { video.src = video.dataset.video; videoOn = true; $('#videoPlay').textContent = 'Ⅱ'; }
    else { video.src = 'about:blank'; videoOn = false; $('#videoPlay').textContent = '▶'; }
  });

  // Share the live GitHub Pages URL (or copy the current URL as a fallback).
  $('#shareButton').addEventListener('click', async () => {
    const data = { title: 'Welcome 2027', text: 'A new chapter. A thousand possibilities. Happy New Year 2027!', url: location.href };
    try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(location.href); $('#shareButton').innerHTML = 'Link copied ✓'; } }
    catch (_) { /* user cancelled the native share sheet */ }
  });

  // GSAP cinematic reveals and subtle parallax.
  if (window.gsap && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.to('.countdown', { opacity: 1, duration: .8, delay: .4 });
    gsap.to('.countdown', { opacity: 0, duration: .5, delay: 2.8 });
    gsap.from('.hero-title', { y: 70, rotateX: -18, opacity: 0, duration: 1.7, delay: 2.4, ease: 'power4.out' });
    gsap.from('.hero-kicker,.hero-sub,.hero-actions', { y: 22, opacity: 0, duration: 1, delay: 3.2, stagger: .18, ease: 'power3.out' });
    gsap.utils.toArray('.reveal').forEach(el => {
      if (el.closest('.hero')) return;
      gsap.to(el, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
    });
    gsap.utils.toArray('.gallery-card').forEach((card, i) => {
      gsap.fromTo(card, { y: 55 + i * 12, rotateY: i === 1 ? -5 : 4 }, { y: 0, rotateY: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: card, start: 'top 88%' } });
    });
    gsap.to('.manifesto-art', { y: '-54%', rotate: 8, ease: 'none', scrollTrigger: { trigger: '.manifesto', scrub: 1 } });
    gsap.to('.final-title span', { textShadow: '0 0 65px rgba(232,195,117,.55)', repeat: -1, yoyo: true, duration: 2.5, ease: 'sine.inOut' });
  } else {
    document.querySelectorAll('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
  }

  // Mouse-following ambient light.
  const glow = $('.cursor-glow');
  window.addEventListener('pointermove', e => { if (glow) { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; } }, { passive: true });

  // Canvas fireworks: lightweight particle bursts with varied palettes and gravity.
  const canvas = $('#fireworks'), ctx = canvas.getContext('2d');
  let W, H, dpr, particles = [], lastLaunch = 0, finaleMode = false;
  const palettes = [['#f6d88f','#d7a84d','#fff2c5'],['#8bb8ff','#d4e5ff','#6689ff'],['#c5a0ff','#f2d7ff','#8c6bda'],['#ff8f86','#ffd0a0','#f6d88f'],['#f7f1dc','#d8c9a3','#a4c9df']];
  function resize() { dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; canvas.width = W*dpr; canvas.height = H*dpr; canvas.style.width = W+'px'; canvas.style.height = H+'px'; ctx.setTransform(dpr,0,0,dpr,0,0); }
  addEventListener('resize', resize); resize();
  function burst(x, y, count = 85) {
    const palette = palettes[Math.floor(Math.random()*palettes.length)], ring = Math.random() > .58;
    for (let i=0;i<count;i++) {
      const a = Math.PI*2*i/count + (Math.random()-.5)*.08, speed = (ring ? 2.7 : 1.1) + Math.random()*(ring ? 1.3 : 3.5);
      particles.push({x,y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:55+Math.random()*45,max:100,size:Math.random()*1.8+.7,color:palette[i%palette.length],gravity:.018+Math.random()*.025,drag:.986});
    }
    if (particles.length > 1600) particles.splice(0, particles.length-1600);
  }
  function launch() { burst(W*(.12+Math.random()*.76), H*(.12+Math.random()*.48), finaleMode ? 135 : 75); }
  function tick(t) {
    ctx.clearRect(0,0,W,H);
    for (let i=particles.length-1;i>=0;i--) {
      const p=particles[i]; p.x+=p.vx; p.y+=p.vy; p.vx*=p.drag; p.vy=p.vy*p.drag+p.gravity; p.life--;
      ctx.globalAlpha=Math.max(0,p.life/p.max); ctx.fillStyle=p.color; ctx.shadowBlur=10; ctx.shadowColor=p.color; ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
      if (p.life<=0) particles.splice(i,1);
    }
    ctx.globalAlpha=1; ctx.shadowBlur=0;
    if (!reduceMotion && t-lastLaunch > (finaleMode ? 450 : 1450)) { launch(); lastLaunch=t; }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  $('#fireworksButton').addEventListener('click', () => { finaleMode=true; for(let i=0;i<7;i++) setTimeout(launch,i*180); setTimeout(()=>finaleMode=false,5000); });
  $('#replayIntro').addEventListener('click', () => { window.scrollTo({top:0,behavior:'smooth'}); for(let i=0;i<4;i++) setTimeout(launch,i*400); });

  // A small burst when the finale enters view.
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => { if(entries.some(e=>e.isIntersecting)){ finaleMode=true; for(let i=0;i<5;i++) setTimeout(launch,i*350); setTimeout(()=>finaleMode=false,4500); io.disconnect(); } }, {threshold:.35});
    io.observe($('#finale'));
  }
})();