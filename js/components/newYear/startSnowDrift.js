// Snow that spills out of the bottom of the New Year banner, drifts down the page,
// and turns icy blue as it falls before melting away. One fixed canvas, no clicks
// captured; spawns only while the banner is on screen and stops when it is gone.
let running = false;

export function startSnowDrift(banner) {
  if (running || !banner) return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  running = true;

  const canvas = document.createElement('canvas');
  canvas.className = 'ny-snow-drift';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let w = 0, h = 0;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const flakes = [];
  const MAX = 70;
  const FALL = 520; // px a flake travels below the banner before it is gone
  let last = performance.now();
  let spawnAcc = 0;

  const frame = now => {
    if (!banner.isConnected) {
      running = false;
      window.removeEventListener('resize', resize);
      canvas.remove();
      return;
    }
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const rect = banner.getBoundingClientRect();
    const sx = window.scrollX, sy = window.scrollY;

    // Spawn along the banner's bottom edge while it is visible.
    const visible = rect.bottom > -40 && rect.top < h && !document.hidden;
    spawnAcc += dt * (visible ? 14 : 0);
    while (spawnAcc >= 1 && flakes.length < MAX) {
      spawnAcc -= 1;
      flakes.push({
        x: rect.left + sx + 12 + Math.random() * (rect.width - 24),
        y0: rect.bottom + sy - 6,
        y: rect.bottom + sy - 6,
        r: 1.2 + Math.random() * 2.4,
        vy: 26 + Math.random() * 34,
        sway: 10 + Math.random() * 22,
        phase: Math.random() * Math.PI * 2,
        spin: 0.8 + Math.random() * 1.6,
      });
    }
    if (spawnAcc > 1) spawnAcc = 1;

    ctx.clearRect(0, 0, w, h);
    for (let i = flakes.length - 1; i >= 0; i--) {
      const f = flakes[i];
      f.y += f.vy * dt;
      f.phase += f.spin * dt;
      const t = (f.y - f.y0) / FALL;
      if (t >= 1) { flakes.splice(i, 1); continue; }

      const px = f.x + Math.sin(f.phase) * f.sway - sx;
      const py = f.y - sy;
      if (py < -10 || py > h + 10) continue;

      // White at the banner, icy blue lower down, fading out near the end.
      const c = Math.min(t * 1.6, 1);
      const r = Math.round(255 - 165 * c), g = Math.round(255 - 75 * c), b = 255;
      const alpha = (t < 0.75 ? 0.95 : 0.95 * (1 - (t - 0.75) / 0.25));
      const grad = ctx.createRadialGradient(px, py, 0, px, py, f.r * 2.6);
      grad.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
      grad.addColorStop(0.45, `rgba(${r},${g},${b},${alpha * 0.55})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, f.r * 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
