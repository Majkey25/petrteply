import { motion, moving } from './motion';

export function timeline() {
  const section = document.querySelector<HTMLElement>('.history')!;
  const jobs = Array.from(section.querySelectorAll('li'));
  const links = section.querySelectorAll('.year-links a');
  const digits = section.querySelectorAll('.year-dial span');
  let active = -1,
    frame = 0;

  // Anchor navigation, touch scrolling and wheel scrolling share the same position.
  function track() {
    frame = 0;
    const line = Math.min(innerHeight * 0.45, 355);
    const index = Math.max(
      0,
      jobs.findLastIndex((job) => job.getBoundingClientRect().top <= line),
    );
    if (active === index) return;
    const year = jobs[index].querySelector('time')!.textContent!;
    const forward = active < index;
    for (let i = 0; i < jobs.length; i++) {
      jobs[i].classList.toggle('current', i === index);
      if (i === index) links[i].setAttribute('aria-current', 'location');
      else links[i].removeAttribute('aria-current');
    }
    digits.forEach((column, i) => {
      const digit = column.querySelector('b')!;
      if (digit.textContent === year[i]) return;
      column.querySelector('i')?.remove();
      const last = document.createElement('i');
      last.textContent = digit.textContent;
      digit.textContent = year[i];
      if (!moving()) return;
      column.append(last);
      for (const effect of digit.getAnimations()) effect.cancel();
      const options: KeyframeAnimationOptions = {
        duration: 600,
        delay: i * 40,
        easing: 'cubic-bezier(.23,1,.32,1)',
        fill: 'backwards',
      };
      const home = { transform: 'translateY(0)' };
      digit.animate([{ transform: `translateY(${forward ? 100 : -100}%)` }, home], options);
      last.animate(
        [home, { transform: `translateY(${forward ? -100 : 100}%)` }],
        options,
      ).onfinish = () => last.remove();
    });
    active = index;
  }
  motion.addEventListener('change', () => {
    for (const column of digits) {
      column.querySelector('i')?.remove();
      column
        .querySelector('b')!
        .getAnimations()
        .forEach((a) => a.cancel());
    }
  });
  const queue = () => {
    if (!frame) frame = requestAnimationFrame(track);
  };
  window.addEventListener('resize', queue);
  window.addEventListener('scroll', queue, { passive: true });
  new ResizeObserver(queue).observe(document.body);
  track();
}
