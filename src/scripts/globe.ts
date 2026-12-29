import { motion, moving, scene } from './motion';

const rad = Math.PI / 180;
const places = [
  { lon: 17.13, lat: 48.85, zone: 'Europe/Prague' },
  { lon: -0.13, lat: 51.51, zone: 'Europe/London' },
  { lon: -74, lat: 40.71, zone: 'America/New_York' },
  { lon: 139.69, lat: 35.68, zone: 'Asia/Tokyo' },
];
function xyz(lon: number, lat: number) {
  const r = Math.cos(lat * rad);
  return [r * Math.sin(lon * rad), Math.sin(lat * rad), r * Math.cos(lon * rad)];
}

export function initGlobe() {
  const world = document.querySelector<HTMLElement>('.world')!;
  const canvas = world.querySelector('canvas')!;
  const context = canvas.getContext('2d');
  if (!context) return;

  // Keep the inline SVG as a complete fallback until land data is ready.
  const observer = new IntersectionObserver(
    async ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      try {
        const response = await fetch(canvas.dataset.source!);
        if (!response.ok) return;
        const bytes = new Uint8Array(await response.arrayBuffer());
        if (bytes.length < 2 || bytes.length % 2) return;
        const land: number[][] = [];
        for (let i = 0; i < bytes.length; i += 2)
          land.push(xyz((bytes[i] - 119.5) * 1.5, (59.5 - bytes[i + 1]) * 1.5));
        drawWorld(world, canvas, context, land);
      } catch {
        /* The static globe still shows Hodonín offline. */
      }
    },
    { rootMargin: '500px' },
  );
  observer.observe(world);
}

function drawWorld(
  world: HTMLElement,
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  land: number[][],
) {
  const times = world.querySelector<HTMLElement>('.times')!;
  const buttons = Array.from(world.querySelectorAll<HTMLButtonElement>('.cities button'));
  const clocks = places.map(
    ({ zone }) =>
      new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' }),
  );
  function refresh() {
    const now = new Date();
    buttons.forEach((button, i) => {
      const time = button.querySelector('time')!;
      time.textContent = clocks[i].format(now);
      time.dateTime = now.toISOString();
    });
    setTimeout(refresh, 60000 - (now.getTime() % 60000));
  }
  refresh();

  const graticule: number[][][] = [];
  for (let l = -180; l < 180; l += 20) {
    graticule.push(Array.from({ length: 61 }, (_, i) => xyz(l, i * 3 - 90)));
  }
  for (let l = -75; l <= 75; l += 15) {
    graticule.push(Array.from({ length: 121 }, (_, i) => xyz(i * 3 - 180, l)));
  }
  const pins = places.map(({ lon, lat }) => xyz(lon, lat));
  const size = Math.round(560 * Math.min(2, devicePixelRatio));
  canvas.width = canvas.height = size;
  ctx.setTransform(size / 440, 0, 0, size / 440, size / 2, size / 2);
  const ocean = ctx.createRadialGradient(-55, -72, 20, 0, 0, 199);
  ocean.addColorStop(0, '#ffffff');
  ocean.addColorStop(0.8, '#e6eeff');
  ocean.addColorStop(1, '#c7d7ff');
  let chosen = 0,
    lon = -205,
    lat = 4,
    velocity = 0,
    returning = true;
  let dragging: number | undefined;
  const radius = 199;
  const circle = (x: number, y: number, r: number) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
  };
  function render() {
    const sl = Math.sin(lon * rad),
      cl = Math.cos(lon * rad),
      sp = Math.sin(lat * rad),
      cp = Math.cos(lat * rad);
    function project([x, y, z]: number[]) {
      const depth = sl * x + cl * z;
      return [(x * cl - z * sl) * radius, (depth * sp - y * cp) * radius, depth * cp + y * sp];
    }
    ctx.clearRect(-220, -220, 440, 440);
    circle(0, 0, 215);
    ctx.strokeStyle = '#4167f4';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([1, 8]);
    ctx.lineDashOffset = lon;
    ctx.stroke();
    ctx.setLineDash([]);
    circle(0, 0, radius);
    ctx.fillStyle = ocean;
    ctx.fill();
    ctx.strokeStyle = '#9bb7ff';
    ctx.lineWidth = 0.85;
    ctx.stroke();
    ctx.strokeStyle = '#b3caff';
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    for (const line of graticule) {
      let visible = false;
      for (const point of line) {
        const [x, y, z] = project(point);
        if (z > 0) {
          if (visible) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        visible = z > 0;
      }
    }
    ctx.stroke();
    ctx.fillStyle = '#214ff5';
    ctx.beginPath();
    for (const point of land) {
      const [x, y, z] = project(point);
      if (z <= 0) continue;
      const r = 0.5 + 1.35 * z;
      ctx.moveTo(x + r, y);
      ctx.arc(x, y, r, 0, Math.PI * 2);
    }
    ctx.fill();
    if (chosen > 0) {
      const [ax, ay, az] = project(pins[0]);
      const [bx, by, bz] = project(pins[chosen]);
      if (az > 0 && bz > 0) {
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.quadraticCurveTo(
          (ax + bx) / 2,
          (ay + by) / 2 - Math.min(84, Math.hypot(ax - bx, ay - by) * 0.52),
          bx,
          by,
        );
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#101216';
        ctx.stroke();
      }
    }
    pins.forEach((pin, index) => {
      const [x, y, z] = project(pin);
      if (z <= 0) return;
      if (index === chosen) {
        circle(x, y, 15);
        ctx.fillStyle = '#13245930';
        ctx.fill();
      }
      circle(x, y, index === chosen ? 7 : 4);
      ctx.fillStyle = '#101216';
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }

  const wake = scene(canvas, (_, dt) => {
    if (dragging !== undefined) return false;
    if (returning) {
      const target = places[chosen];
      const delta = target.lon - lon;
      const ease = 1 - Math.exp(-dt * 3.2);
      lon += delta * ease;
      lat += (target.lat - lat) * ease;
      if (Math.abs(delta) + Math.abs(target.lat - lat) < 0.12) {
        lon = target.lon;
        lat = target.lat;
        returning = false;
      }
    } else if (Math.abs(velocity) > 2) {
      lon += velocity * dt;
      velocity *= Math.exp(-dt * 3.6);
    } else return false;
    render();
    return true;
  });
  function select(index: number) {
    chosen = index;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    velocity = 0;
    const target = places[index];
    if (!moving()) {
      lon = target.lon;
      lat = target.lat;
      returning = false;
      render();
      return;
    }
    lon += 360 * Math.round((target.lon - lon) / 360);
    if (Math.abs(target.lon - lon) < 1 && Math.abs(target.lat - lat) < 1) lon -= 360;
    returning = true;
    wake();
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => select(i)));
  function spin(speed: number) {
    returning = false;
    if (moving()) {
      velocity = speed;
      wake();
    } else {
      lon += speed / 4;
      render();
    }
  }
  world.querySelectorAll<HTMLButtonElement>('.globe-controls button').forEach((button, i) => {
    button.addEventListener('click', () => spin(i ? 320 : -320));
  });
  let px = 0,
    py = 0,
    last = 0;
  canvas.addEventListener('pointerdown', (event) => {
    if (dragging !== undefined || event.button !== 0) return;
    dragging = event.pointerId;
    canvas.setPointerCapture(dragging);
    px = event.clientX;
    py = event.clientY;
    last = event.timeStamp;
    velocity = 0;
    returning = false;
  });
  canvas.addEventListener('pointermove', (event) => {
    if (dragging !== event.pointerId) return;
    const speed = 165 / canvas.clientWidth;
    const delta = (px - event.clientX) * speed;
    lon += delta;
    lat = Math.max(-85, Math.min(85, lat + (event.clientY - py) * speed));
    velocity = Math.max(-500, Math.min(500, (delta * 1000) / Math.max(8, event.timeStamp - last)));
    px = event.clientX;
    py = event.clientY;
    last = event.timeStamp;
    render();
  });
  canvas.addEventListener('lostpointercapture', (event) => {
    if (event.pointerId !== dragging) return;
    dragging = undefined;
    if (!moving() || event.timeStamp - last > 100) velocity = 0;
    wake();
  });
  function settle() {
    if (!moving()) {
      velocity = 0;
      if (returning) select(chosen);
    }
  }
  motion.addEventListener('change', settle);
  settle();
  render();
  canvas.hidden = times.hidden = false;
}
