import { contact } from '../profile';
import { moving, motion } from './motion';
import { heroMotion } from './hero';
import { weave } from './silk';
import { timeline } from './timeline';

const clock = document.querySelector<HTMLElement>('.clock')!;
const time = clock.querySelector('time')!;
const local = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Prague',
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'shortOffset',
});
let refresh: ReturnType<typeof setTimeout>;
function showTime() {
  clearTimeout(refresh);
  if (document.hidden) return;
  const now = new Date();
  time.dateTime = now.toISOString();
  time.textContent = local.format(now);
  clock.hidden = false;
  refresh = setTimeout(showTime, 60000 - (now.getTime() % 60000));
}
showTime();
document.addEventListener('visibilitychange', showTime);

const copy = document.querySelector<HTMLButtonElement>('#copy')!;
const status = document.querySelector<HTMLElement>('.mail [role=status]')!;
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  let timeout: ReturnType<typeof setTimeout>;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      status.textContent = copy.dataset.copied!;
      copy.classList.add('done');
    } catch {
      status.textContent = copy.dataset.failed!;
      copy.classList.remove('done');
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      copy.classList.remove('done');
      status.textContent = '';
    }, 2500);
  });
}

heroMotion();
document.querySelectorAll<HTMLCanvasElement>('.silk').forEach(weave);
timeline();
const sculpture = document.querySelector<HTMLElement>('.sculpture')!;
document.querySelectorAll('.services summary').forEach((item, i) => {
  const morph = () => {
    sculpture.dataset.stage = String(i);
  };
  item.addEventListener('pointerenter', morph);
  item.addEventListener('click', morph);
  item.addEventListener('focus', morph);
});

const counter = document.querySelector<HTMLElement>('.years b')!;
let countFrame = 0;
const finish = () => {
  cancelAnimationFrame(countFrame);
  counter.textContent = '15';
};
motion.addEventListener('change', finish);
function count() {
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min(1, (now - start) / 1300);
    counter.textContent = String(Math.round(15 * (1 - (1 - t) ** 3))).padStart(2, '0');
    if (t < 1) countFrame = requestAnimationFrame(tick);
  };
  countFrame = requestAnimationFrame(tick);
}
const seen = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in-view');
      if (entry.target.contains(counter) && moving()) count();
      seen.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -6%' },
);
document
  .querySelectorAll('.about,.services,.history,.history li,.region,#contact')
  .forEach((el) => seen.observe(el));
