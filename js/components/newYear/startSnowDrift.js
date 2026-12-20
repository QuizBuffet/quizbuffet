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

  // Same motion and size as the banner's CSS snow (.ny::before / .ny::after):
  // layer A falls 140px per 11s drifting right 30px, dots 1-1.5px at 0.75 opacity;
  // layer B falls 220px per 17s drifting left 40px, dots 1.5-2px at 0.5 opacity.
  const LAYERS = [
    { vy: 140 / 11, vx: 30 / 11,  sizes: [1, 1.5], alpha: 0.75, rate: 2.2 },
    { vy: 220 / 17, vx: -40 / 17, sizes: [1.5, 2], alpha: 0.5,  rate: 0.9 },
  ];
  const flakes = [];
  const MAX = 160;
  const FALL = 520; // px a flake travels below the banner before it is gone
  let last = performance.now();
  const acc = LAYERS.map(() => 0);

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

    // Spawn along the banner's bottom edge while it is visible (and the slide showing in the
    // home banner slot, see initHomeBanner.js), scaled to its width
    // so the density matches the snow inside the banner.
    const visible = rect.bottom > -40 && rect.top < h && !document.hidden && banner.classList.contains('is-current');
    LAYERS.forEach((L, li) => {
      acc[li] += dt * (visible ? L.rate * rect.width / 760 : 0);
      while (acc[li] >= 1 && flakes.length < MAX) {
        acc[li] -= 1;
        flakes.push({
          L,
          x: rect.left + sx + 6 + Math.random() * (rect.width - 12),
          y0: rect.bottom + sy - 2,
          y: rect.bottom + sy - 2,
          r: L.sizes[Math.floor(Math.random() * L.sizes.length)],
          gold: Math.random() < 0.2,
        });
      }
      if (acc[li] > 1) acc[li] = 1;
    });

    // No snow on screen: take the canvas out. While it is in the page, the content lifted above it
    // becomes one page-tall GPU layer, and phones dropped its tiles further down (2026-12-19).
    if (!flakes.length) {
      if (canvas.isConnected) canvas.remove();
      requestAnimationFrame(frame);
      return;
    }
    if (!canvas.isConnected) document.body.appendChild(canvas);
    ctx.clearRect(0, 0, w, h);
    for (let i = flakes.length - 1; i >= 0; i--) {
      const f = flakes[i];
      f.y += f.L.vy * dt;
      f.x += f.L.vx * dt;
      const t = (f.y - f.y0) / FALL;
      if (t >= 1) { flakes.splice(i, 1); continue; }

      const px = f.x - sx;
      const py = f.y - sy;
      if (py < -10 || py > h + 10) continue;

      // Only the color changes: white (or gold) at the banner, icy blue lower down.
      const c = Math.min(t * 1.6, 1);
      const from = f.gold ? [246, 220, 143] : [255, 255, 255];
      const to = [90, 170, 255];
      const r = Math.round(from[0] + (to[0] - from[0]) * c);
      const g = Math.round(from[1] + (to[1] - from[1]) * c);
      const b = Math.round(from[2] + (to[2] - from[2]) * c);
      const alpha = f.L.alpha * (t < 0.8 ? 1 : 1 - (t - 0.8) / 0.2);
      // Hard dot with a 1px soft edge, like radial-gradient(color 0 r, transparent r+1).
      const grad = ctx.createRadialGradient(px, py, 0, px, py, f.r + 1);
      grad.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
      grad.addColorStop(f.r / (f.r + 1), `rgba(${r},${g},${b},${alpha})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, f.r + 1, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
