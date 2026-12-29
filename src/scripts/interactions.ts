import { contact } from '../profile';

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

const motion = matchMedia(
  '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',
);
const hero = document.querySelector<HTMLElement>('.hero')!;
const tracks = hero.querySelectorAll<HTMLElement>('.orbits, .flight');
const reset = () => tracks.forEach((track) => track.style.removeProperty('transform'));
hero.addEventListener('pointermove', (event) => {
  if (!motion.matches || event.pointerType === 'touch') return;
  const angle = 12 * (event.clientX / innerWidth - 0.5);
  tracks.forEach((track) => {
    track.style.transform = `rotate(${angle}deg)`;
  });
});
hero.addEventListener('pointerleave', reset);
motion.addEventListener('change', reset);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -10%' },
  );
  document
    .querySelectorAll('.region, .history li, .years')
    .forEach((item) => observer.observe(item));
}
