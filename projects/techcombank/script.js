/* Motion for the case study pages. Content lives in the HTML files. */
(() => {
  const root = document.documentElement;
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  if (!window.gsap || !window.ScrollTrigger) { root.classList.remove('anim', 'booting'); return; }
  if (!root.classList.contains('anim')) return; // reduced motion: static page
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    const lenis = new Lenis({ duration: 1.2 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Hero plays by itself.
  gsap.set('.case__hero .container', { autoAlpha: 1 });
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .from('.case__hero .eyebrow', { opacity: 0, duration: 0.8 }, 0.1)
    .from('.case__hero .line > span', { yPercent: 130, duration: 1.2, stagger: 0.12, ease: 'power4.out' }, 0.2)
    .from('.case__summary, .facts', { opacity: 0, y: 34, duration: 0.9, stagger: 0.12 }, 0.7)
    .from('.case__cover', { opacity: 0, y: 80, scale: 0.96, duration: 1.2 }, 0.9);

  $$('[data-lines]').forEach((el) => {
    gsap.set(el, { autoAlpha: 1 });
    gsap.from($$('.line > span', el), { yPercent: 130, duration: 1.1, stagger: 0.08, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 84%' } });
  });

  // Words hop in one after another.
  $$('[data-hop]').forEach((el) => {
    const box = el.querySelector('span') || el;
    el.setAttribute('aria-label', el.textContent.trim());
    const words = box.textContent.trim().split(/\s+/).map((w) => Object.assign(document.createElement('span'), { className: 'word', textContent: w }));
    words.forEach((w) => w.setAttribute('aria-hidden', 'true'));
    box.replaceChildren(...words.flatMap((w, i) => (i ? [' ', w] : [w])));
    gsap.set(el, { autoAlpha: 1 });
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 75%' } })
      .fromTo(words, { opacity: 0 }, { opacity: 1, duration: 0.35, stagger: 0.09 }, 0)
      .fromTo(words, { y: 60 }, { keyframes: [{ y: -18, duration: 0.32, ease: 'power3.out' }, { y: 0, duration: 0.28, ease: 'power2.in' }], stagger: 0.09 }, 0);
  });

  ScrollTrigger.batch('[data-rise]', {
    start: 'top 88%', once: true,
    onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' })
  });
  gsap.set('[data-rise]', { autoAlpha: 0 });

  gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  root.classList.remove('booting');
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
