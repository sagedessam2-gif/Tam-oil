import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { reducedMotion } from './motion.js';

gsap.registerPlugin(ScrollTrigger);

/*
  Scroll motion. Each section opts in with one attribute, so motion stays an authored moment
  rather than the same fade on everything:
  - [data-reveal]          one block rising in
  - [data-reveal-stagger]  its children rising in one after another (40–70 ms apart)
  - [data-count]           a number counting up inside its sentence
  - [data-parallax]        a background photo drifting slower than the page
  - [data-draw]            a timeline line drawing down as you scroll
*/
export function initAnim() {
  if (reducedMotion()) return;
  document.documentElement.classList.add('js-motion');

  // Inertial wheel scrolling on desktop (touch keeps the phone's native scrolling).
  // Lenis drives ScrollTrigger from the same GSAP ticker, so scroll-linked motion stays in sync.
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9, anchors: { offset: -100 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;

  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  gsap.utils.toArray('[data-reveal-stagger]').forEach((group) => {
    const items = [...group.children];
    gsap.set(items, { opacity: 0, y: 28 });
    ScrollTrigger.create({
      trigger: group,
      start: 'top 85%',
      once: true,
      onEnter: () =>
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'expo.out',
          stagger: (i) => i * 0.055 + Math.random() * 0.02,
        }),
    });
  });

  gsap.utils.toArray('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const fmt = new Intl.NumberFormat('en-US');
    const state = { v: 0 };
    el.textContent = fmt.format(0);
    gsap.to(state, {
      v: end,
      duration: 1.6,
      ease: 'power3.out',
      onUpdate: () => (el.textContent = fmt.format(Math.round(state.v))),
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });

  gsap.utils.toArray('[data-parallax]').forEach((img) => {
    gsap.fromTo(img, { yPercent: -8, scale: 1.15 }, {
      yPercent: 8,
      ease: 'none',
      scrollTrigger: { trigger: img.closest('section') || img, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  gsap.utils.toArray('[data-draw]').forEach((line) => {
    gsap.fromTo(line, { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: line.parentElement, start: 'top 70%', end: 'bottom 70%', scrub: true },
    });
  });
}

export { gsap, ScrollTrigger };
