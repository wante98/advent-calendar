function makeFlakeSprite() {
  const sprite = document.createElement('canvas');
  sprite.width = 32;
  sprite.height = 32;
  const ctx = sprite.getContext('2d');
  const glow = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, 'rgba(255,255,255,1)');
  glow.addColorStop(0.45, 'rgba(255,255,255,.75)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 32, 32);
  return sprite;
}

function makeFlake() {
  const depth = Math.random();
  return {
    x: Math.random(),
    y: Math.random(),
    radius: 2 + depth * 5,
    speed: 22 + depth * 58,
    alpha: 0.3 + depth * 0.6,
    phase: Math.random() * Math.PI * 2,
  };
}

/**
 * 在 canvas 上開始下雪，回傳停止函式。分頁隱藏時自動暫停。
 * density：每片雪花分配的像素面積，數字越小雪越大。
 */
export function startSnow(canvas, { density, max }) {
  const ctx = canvas.getContext('2d');
  const sprite = makeFlakeSprite();
  const flakes = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    width = innerWidth;
    height = innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(max, Math.round((width * height) / density));
    while (flakes.length < count) flakes.push(makeFlake());
    flakes.length = count;
  };

  const tick = (now) => {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      f.y += (f.speed * dt) / height;
      f.phase += dt * 0.9;
      if (f.y > 1.02) {
        f.y = -0.02;
        f.x = Math.random();
      }
      ctx.globalAlpha = f.alpha;
      ctx.drawImage(sprite, f.x * width + Math.sin(f.phase) * 14 - f.radius, f.y * height - f.radius, f.radius * 2, f.radius * 2);
    }
    frame = requestAnimationFrame(tick);
  };

  const run = () => {
    cancelAnimationFrame(frame);
    if (document.hidden) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  };

  resize();
  run();
  addEventListener('resize', resize);
  document.addEventListener('visibilitychange', run);

  return () => {
    cancelAnimationFrame(frame);
    removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', run);
    ctx.clearRect(0, 0, width, height);
  };
}
