const reduce = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('enhanced');
const toggle = document.querySelector<HTMLButtonElement>('.motion-switch')!;
const translation = document.querySelector<HTMLAnchorElement>('[data-translation]')!;
const pausedInUrl = () => new URLSearchParams(location.search).get('motion') === 'off';
let paused = pausedInUrl();
export const moving = () => !paused && !reduce.matches;
export const motion = new EventTarget();

function sync() {
  const resuming = document.documentElement.classList.contains('still') && moving();
  document.documentElement.classList.toggle('still', !moving());
  toggle.hidden = reduce.matches;
  translation.search = paused ? '?motion=off' : '';
  const label = (paused ? toggle.dataset.play : toggle.dataset.pause)!;
  toggle.title = label;
  toggle.setAttribute('aria-label', label);
  motion.dispatchEvent(new Event('change'));
  // Restore loops without replaying entrance animations over the current content.
  if (resuming) {
    for (const animation of document.getAnimations()) {
      if (
        animation instanceof CSSAnimation &&
        animation.timeline === document.timeline &&
        animation.effect?.getTiming().iterations === 1
      )
        animation.finish();
    }
  }
}
// Back and Forward between anchors should keep the last explicit motion setting.
function keepPreference() {
  if (paused === pausedInUrl()) return;
  const url = new URL(location.href);
  if (paused) url.searchParams.set('motion', 'off');
  else url.searchParams.delete('motion');
  history.replaceState(history.state, '', url);
}
window.addEventListener('popstate', keepPreference);
toggle.addEventListener('click', () => {
  paused = !paused;
  sync();
  keepPreference();
});
reduce.addEventListener('change', sync);
sync();

// Each scene owns at most one frame. A return value of false parks it until the next input.
export function scene(element: Element, paint: (elapsed: number, dt: number) => boolean) {
  let visible = false,
    frame = 0,
    last = 0,
    elapsed = 0;
  function tick(now: number) {
    frame = 0;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    elapsed += dt;
    if (paint(elapsed, dt)) request();
    else last = 0;
  }
  function request() {
    if (!frame && visible && moving() && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    frame = last = 0;
    request();
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(element);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  return request;
}
