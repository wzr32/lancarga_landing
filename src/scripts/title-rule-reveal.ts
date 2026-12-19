const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
const titles = document.querySelectorAll('[data-title-rule-reveal]');
const bottom = document.querySelector<HTMLElement>('[data-title-rule-bottom]');
const triggerRatio = 0.6;

if (typeof IntersectionObserver === 'function' && motion.matches && titles.length) {
  const pending = new Set(titles);
  let observer: IntersectionObserver;

  const play = (target: Element) => {
    if (!pending.delete(target)) return;

    observer.unobserve(target);
    if (!motion.matches) {
      target.removeAttribute('data-title-rule-reveal');
      return;
    }

    const finish = (event: Event) => {
      if ((event as AnimationEvent).animationName !== 'title-rule-reveal') return;
      target.removeAttribute('data-title-rule-reveal');
      target.removeEventListener('animationend', finish);
      target.removeEventListener('animationcancel', finish);
    };
    target.addEventListener('animationend', finish);
    target.addEventListener('animationcancel', finish);
    target.setAttribute('data-title-rule-reveal', 'playing');
  };

  const reveal: IntersectionObserverCallback = (entries, activeObserver) => {
    if (activeObserver !== observer) return;

    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (target === bottom) {
        const height = window.innerHeight;
        for (const title of pending) {
          const { top } = title.getBoundingClientRect();
          if (top > height * triggerRatio && top < height) play(title);
        }
      } else {
        play(target);
      }
    }

    if (!pending.size) {
      observer.disconnect();
      window.removeEventListener('resize', observePending);
    }
  };

  const observePending = () => {
    observer?.disconnect();
    // Percentage root margins use the root's width, not its height.
    const inset = window.innerHeight * (1 - triggerRatio);
    observer = new IntersectionObserver(reveal, {
      rootMargin: `0px 0px ${-inset}px 0px`,
    });
    for (const title of pending) observer.observe(title);
    if (bottom) {
      // The 1px marker meets the same trigger line at the document end.
      bottom.style.bottom = `${inset}px`;
      observer.observe(bottom);
    }
  };

  for (const title of pending) title.setAttribute('data-title-rule-reveal', 'pending');
  observePending();
  window.addEventListener('resize', observePending);
}
