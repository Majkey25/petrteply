import { scene, moving } from './motion';

// A family of curves sharing a spine. The pointer pulls the nearest strands.
// A tap or a launch sends a second wave along the whole fabric.
export function weave(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const area = canvas.parentElement!;
  const dark = area.id === 'contact';
  let w = 0,
    h = 0,
    x = 0.7,
    y = 0.5,
    tx = x,
    ty = y,
    pull = 0,
    target = 0,
    age = 5,
    origin = 0.6;
  function resize() {
    const ratio = Math.min(1.6, devicePixelRatio);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx!.setTransform(ratio, 0, 0, ratio, 0, 0);
  }
  new ResizeObserver(resize).observe(canvas);
  function point(event: PointerEvent) {
    const bounds = canvas.getBoundingClientRect();
    tx = (event.clientX - bounds.left) / bounds.width;
    ty = (event.clientY - bounds.top) / bounds.height;
  }
  function release() {
    target = 0;
  }
  area.addEventListener('pointermove', (event) => {
    if (!moving()) return;
    point(event);
    target = 1;
  });
  area.addEventListener('pointerdown', (event) => {
    if (!moving()) return;
    point(event);
    origin = tx;
    age = 0;
  });
  for (const type of ['pointerleave', 'pointercancel', 'pointerup'])
    area.addEventListener(type, release);
  area.addEventListener('launch', () => {
    origin = 0.28;
    age = 0;
  });
  let previous = -1;
  scene(canvas, (t, dt) => {
    if (!w || !h || (t - previous < 1 / 35 && previous > 0)) return true;
    const step = previous < 0 ? dt : t - previous;
    previous = t;
    age += step;
    const ease = 1 - Math.exp(-step * 9);
    x += (tx - x) * ease;
    y += (ty - y) * ease;
    pull += (target - pull) * ease;
    ctx.clearRect(0, 0, w, h);
    const rows = w < 650 ? 28 : 44;
    const count = Math.ceil(w / 10);
    const bend = [];
    for (let i = 0; i <= count; i++) {
      const u = i / count;
      const distance = age * 1.35 - Math.abs(u - origin);
      bend.push({
        pull: pull * Math.exp(-32 * (u - x) ** 2),
        ripple: age > 1.8 ? 0 : Math.sin(distance * 14) * Math.exp(-distance * distance * 9) * 0.18,
      });
    }
    ctx.lineWidth = w < 650 ? 0.75 : 0.9;
    for (let row = 0; row < rows; row++) {
      const a = row / (rows - 1),
        phase = t * 0.72 + a * 2.7;
      ctx.beginPath();
      for (let i = 0; i <= count; i++) {
        const u = i / count;
        const spine =
          0.56 +
          0.23 * Math.sin(u * 6.8 + phase) +
          0.12 * Math.cos(10 * u - t * 0.53 + 3.4 * a) +
          0.14 * (a - 0.5);
        const v = spine + (y - spine + 0.21 * (a - 0.5)) * 0.86 * bend[i].pull + bend[i].ripple;
        ctx.lineTo(u * w, v * h);
      }
      ctx.strokeStyle = dark ? '#577aff' : '#2059fa';
      ctx.globalAlpha = 0.16 + 0.24 * a;
      ctx.stroke();
    }
    canvas.classList.add('painted');
    return true;
  });
}
