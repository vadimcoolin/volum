const ruleElements = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-rule]'));

if (ruleElements.length) {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const rules = ruleElements.map(element => {
    const edge = element.dataset.scrollRule;
    return {
      element,
      top: edge === 'top' || edge === 'both',
      bottom: edge === 'bottom' || edge === 'both',
      topProgress: '',
      bottomProgress: '',
    };
  });
  let frame = 0;

  function update() {
    frame = 0;
    const height = window.innerHeight;
    const progress = (y: number) => {
      const amount = (height * 0.94 - y) / (height * 0.34);
      return Math.round(Math.max(0, Math.min(1, amount)) * 1000) / 10 + '%';
    };
    const positions = rules.map(({ element }) => element.getBoundingClientRect());

    rules.forEach((rule, index) => {
      const { top, bottom } = positions[index];
      if (rule.top) {
        const next = progress(top);
        if (next !== rule.topProgress) {
          rule.element.style.setProperty('--scroll-rule-top-progress', next);
          rule.topProgress = next;
        }
      }
      if (rule.bottom) {
        const next = progress(bottom);
        if (next !== rule.bottomProgress) {
          rule.element.style.setProperty('--scroll-rule-bottom-progress', next);
          rule.bottomProgress = next;
        }
      }
    });
    document.documentElement.classList.add('has-scroll-rules');
  }

  function scheduleUpdate() {
    if (motion.matches && !frame) frame = requestAnimationFrame(update);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  motion.addEventListener('change', scheduleUpdate);
  const pageContent = document.querySelector('main');
  if (pageContent) new ResizeObserver(scheduleUpdate).observe(pageContent);
  scheduleUpdate();
}
