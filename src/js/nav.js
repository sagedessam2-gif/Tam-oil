// Floating nav: marks the current page, shrinks after scrolling, hides while scrolling
// down and returns on scroll up, and opens a focus-trapped drawer on small screens.
export function initNav() {
  const wrap = document.querySelector('[data-nav]');
  if (!wrap) return;
  const page = document.body.dataset.page;
  document.querySelectorAll(`[data-page="${page}"]`).forEach((a) => a.setAttribute('aria-current', 'page'));

  let lastY = window.scrollY;
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    wrap.classList.toggle('is-scrolled', y > 24);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (goingDown && y > 400 && !drawerOpen) wrap.classList.add('is-hidden');
    if (goingUp || y < 400) wrap.classList.remove('is-hidden');
    lastY = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();
  // keyboard users must never lose the bar under focus
  wrap.addEventListener('focusin', () => wrap.classList.remove('is-hidden'));

  // ---------- drawer ----------
  const toggle = wrap.querySelector('[data-nav-toggle]');
  const drawer = document.querySelector('[data-drawer]');
  let drawerOpen = false;
  const focusables = () => [toggle, ...drawer.querySelectorAll('a, button')];

  const open = () => {
    drawerOpen = true;
    drawer.hidden = false;
    requestAnimationFrame(() => drawer.classList.add('is-open'));
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
    drawer.querySelector('a')?.focus();
  };
  const close = (returnFocus = true) => {
    if (!drawerOpen) return;
    drawerOpen = false;
    drawer.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
    setTimeout(() => { if (!drawerOpen) drawer.hidden = true; }, 240);
    if (returnFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => (drawerOpen ? close() : open()));
  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) close();
    if (e.target.closest('a')) close(false);
  });
  document.addEventListener('keydown', (e) => {
    if (!drawerOpen) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const list = focusables();
      const i = list.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); list.at(-1).focus(); }
      else if (!e.shiftKey && i === list.length - 1) { e.preventDefault(); list[0].focus(); }
    }
  });
  window.matchMedia('(min-width: 921px)').addEventListener('change', (m) => m.matches && close(false));
}
