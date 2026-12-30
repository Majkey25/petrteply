import { motion, moving } from './motion';

export function heroMotion() {
  const hero = document.querySelector<HTMLElement>('.hero')!;
  const button = hero.querySelector<HTMLButtonElement>('.kinetic')!;
  const letters = Array.from(button.querySelectorAll('span'));
  const portrait = hero.querySelector<HTMLElement>('.portrait')!;
  const tracks = portrait.querySelectorAll<HTMLElement>('.orbits, .flight');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let flights: Animation[] = [];
  let active: HTMLElement | undefined;
  function reset() {
    active?.classList.remove('lifted');
    active = undefined;
    tracks.forEach((track) => track.style.removeProperty('transform'));
    portrait.style.removeProperty('transform');
  }
  function cancel() {
    for (const animation of flights) animation.cancel();
    flights = [];
    button.classList.remove('flying');
  }
  function sync() {
    reset();
    cancel();
    button.disabled = !moving();
    if (moving()) {
      button.title = button.dataset.label!;
      button.setAttribute('aria-label', button.title);
    } else {
      button.removeAttribute('title');
      button.removeAttribute('aria-label');
    }
  }
  sync();
  motion.addEventListener('change', sync);
  let width = innerWidth;
  window.addEventListener('resize', () => {
    // Scrolling can collapse a mobile address bar without changing the layout.
    if (width === innerWidth) return;
    width = innerWidth;
    cancel();
  });
  hero.addEventListener('pointermove', (event) => {
    if (!moving() || !fine.matches || event.pointerType === 'touch') return;
    const px = event.clientX / innerWidth - 0.5;
    const py = event.clientY / innerHeight - 0.5;
    portrait.style.transform = `perspective(1000px) rotateY(${px * 22}deg) rotateX(${-py * 16}deg) translate3d(${px * 26}px,${py * 22}px,0)`;
    tracks.forEach((track) => (track.style.transform = `rotate(${(px + py) * 28}deg)`));
  });
  hero.addEventListener('pointerleave', reset);
  button.addEventListener('pointermove', (event) => {
    if (!moving() || !fine.matches || event.pointerType === 'touch' || flights.length) return;
    const box = button.getBoundingClientRect();
    const next = letters[Math.floor(((event.clientX - box.left) / box.width) * letters.length)];
    if (active !== next) {
      active?.classList.remove('lifted');
      active = next;
      active?.classList.add('lifted');
    }
  });
  button.addEventListener('pointerleave', () => {
    active?.classList.remove('lifted');
    active = undefined;
  });

  // Fly the real glyphs around the portrait, including on the stacked mobile layout.
  button.addEventListener('click', () => {
    if (!moving()) return;
    if (flights.length) {
      cancel();
      return;
    }
    reset();
    hero.dispatchEvent(new Event('launch'));
    button.classList.add('launched', 'flying');
    const box = portrait.getBoundingClientRect();
    const centers = letters.map((letter) => letter.getBoundingClientRect());
    const animations = letters.map((letter, i) => {
      const rect = centers[i];
      const frames: Keyframe[] = [];
      for (let n = 0; n <= 48; n++) {
        const u = n / 48;
        const orbit = Math.min(1, Math.sin(u * Math.PI) * 1.6);
        const angle = (u * 2 - i * 0.095) * Math.PI;
        const dx = box.x + box.width * (0.5 + 0.52 * Math.cos(angle)) - rect.x - rect.width / 2;
        const dy = box.y + box.height * (0.5 + 0.46 * Math.sin(angle)) - rect.y - rect.height / 2;
        frames.push({
          transform: `translate(${dx * orbit}px,${dy * orbit}px) rotate(${360 * u}deg) scale(${1 - 0.58 * orbit})`,
          color: orbit > 0.68 ? '#214ff5' : getBaseColor(i),
        });
      }
      return letter.animate(frames, { duration: 1750, delay: i * 38, easing: 'ease-in-out' });
    });
    flights = animations;
    Promise.allSettled(animations.map((a) => a.finished)).then(() => {
      if (flights === animations) cancel();
    });
  });
  function getBaseColor(i: number) {
    return i === letters.length - 1 ? '#214ff5' : '#101216';
  }
}
