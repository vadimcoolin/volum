const highlights = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-highlight]'), text => ({
  text,
  words: Array.from(text.querySelectorAll<HTMLElement>('[data-highlight-word]')),
  progress: -1,
}));

if (highlights.length) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let frame = 0;

  function update() {
    frame = 0;
    const start = window.innerHeight * 0.66;
    const end = window.innerHeight * 0.46;
    const bounds = highlights.map(({ text }) => text.getBoundingClientRect());

    highlights.forEach((highlight, index) => {
      const { top, height } = bounds[index];
      const progress = Math.max(0, Math.min(1, (start - top) / (start - end + height)));
      const fadeLength = 1.5;
      const cursor = progress * (highlight.words.length - 1 + fadeLength);

      if (progress === highlight.progress) return;
      highlight.words.forEach((word, wordIndex) => {
        const muted = Math.max(0, Math.min(1, 1 - (cursor - wordIndex) / fadeLength));
        const value = Math.round(muted * 100) + '%';
        if (word.style.getPropertyValue('--highlight-muted') !== value) {
          word.style.setProperty('--highlight-muted', value);
        }
      });
      highlight.progress = progress;
    });
  }

  function scheduleUpdate() {
    if (motion.matches && !frame) frame = requestAnimationFrame(update);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  motion.addEventListener('change', scheduleUpdate);
  const page = document.querySelector('main');
  if (page) new ResizeObserver(scheduleUpdate).observe(page);
  scheduleUpdate();
}
