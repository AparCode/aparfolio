/* A restrained, time-based snowfall inside the opening scene; no library or image animation.
   It stops when the scene is off screen, the tab is hidden, the visitor pauses it, or reduced motion is on. */
(() => {
  const canvas = document.getElementById('snowfall'), ctx = canvas.getContext('2d'), buttons = [...document.querySelectorAll('.snow-toggle')];
  if (!ctx) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let flakes = [], width = 0, height = 0, frame = 0, last = 0, paused = false, inView = true;
  function resize() {
    if (canvas.clientWidth === width && canvas.clientHeight === height) return;
    width = canvas.clientWidth; height = canvas.clientHeight;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const small = width < 650 || (navigator.hardwareConcurrency || 4) <= 2;
    const count = small ? 34 : Math.min(90, Math.floor(width / 16));
    flakes = Array.from({length:count}, (_, i) => { const depth = Math.random(); return {x:(i + .5) * width / count, y:Math.random() * height, r:.8 + depth * 1.9, speed:9 + depth * 22, alpha:.3 + depth * .45, phase:Math.random() * Math.PI * 2}; });
    draw(0, 0);
  }
  function draw(dt, time) {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = document.documentElement.dataset.mode === 'music' ? '#ffd3ee' : '#ffffff';
    for (const f of flakes) {
      f.y += f.speed * dt; f.x += (3 + Math.sin(time * .0002 + f.phase) * 5) * dt;
      if (f.y > height + 8) { f.y = -8; f.x = Math.random() * width; }
      if (f.x > width + 8) f.x = -8;
      ctx.globalAlpha = f.alpha; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill();
    }
  }
  function tick(time) { const dt = last ? Math.min((time - last) / 1000, .05) : 0; last = time; draw(dt, time); frame = requestAnimationFrame(tick); }
  function sync() {
    cancelAnimationFrame(frame); last = 0;
    if (!reduced.matches && !paused && inView && !document.hidden) frame = requestAnimationFrame(tick); else draw(0, 0);
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    paused = !paused;
    buttons.forEach(b => { b.textContent = paused ? 'Let it snow' : 'Pause the snow'; });
    sync();
  }));
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }).observe(canvas);
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('modechange', () => draw(0, last));
  reduced.addEventListener('change', sync);
  resize(); sync();
})();
