import { boot, lazyScene, esc } from '../main.js';
import { services, principals, ppePartners, ppeCategories } from '../../data/site.js';

const PART_LABEL = {
  wellhead: 'Wellhead and surface flowline',
  casing: 'Cemented production casing',
  tubing: 'Production tubing',
  pump: 'Electrical submersible pump',
  reservoir: 'Perforations in the oil reservoir',
};

boot(() => {
  // services list
  document.querySelector('[data-services]').innerHTML = services
    .map(
      (s) => `
      <li class="svc" data-part="${s.part}" tabindex="0">
        <div>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.text)}</p>
          <p class="svc__where"><span class="dot" aria-hidden="true"></span>${PART_LABEL[s.part]}</p>
        </div>
      </li>`,
    )
    .join('');

  // partner marquee: real logos on light tiles; name tiles where the site has no logo
  const tiles = [...principals, ...ppePartners]
    .map((p) =>
      p.logo
        ? `<li><a class="logo-tile${p.darkLogo ? " logo-tile--dark" : ""}" href="/partner.html?id=${p.id}"><img src="${p.logo}" alt="${esc(p.name)}" loading="lazy" height="44" data-fallback /></a></li>`
        : `<li><a class="logo-tile logo-tile--name" href="/partner.html?id=${p.id}">${esc(p.name)}</a></li>`,
    )
    .join('');
  const track = document.querySelector('[data-marquee-track]');
  track.innerHTML = `<ul role="list">${tiles}</ul><ul role="list" aria-hidden="true">${tiles}</ul>`;
  // the duplicate copy only exists for the seamless loop: keep it out of the tab order
  track.querySelectorAll('[aria-hidden] a').forEach((a) => (a.tabIndex = -1));
  const marquee = document.querySelector('[data-marquee]');
  const toggle = document.querySelector('[data-marquee-toggle]');
  toggle.addEventListener('click', () => {
    const paused = marquee.classList.toggle('is-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.textContent = paused ? 'Play logos' : 'Pause logos';
  });

  document.querySelector('[data-shop-chips]').innerHTML = ppeCategories
    .map((c) => `<li><a class="chip" href="/shop.html?cat=${c.id}#catalogue"><i data-lucide="${c.icon}" aria-hidden="true"></i>${esc(c.name)}</a></li>`)
    .join('');
});

// 3D well, driven continuously by scroll position through the services list
const canvas = document.querySelector('[data-well]');
lazyScene(canvas, async () => {
  const { mountWell } = await import('../three/wellScene.js');
  const well = mountWell(canvas);
  const label = document.querySelector('[data-well-label]');
  const hero = document.querySelector('.hero');
  const items = [...document.querySelectorAll('.svc')];
  well.setPath(['overview', ...items.map((el) => el.dataset.part)]);
  const anchors = [hero, ...items];
  const mobile = window.matchMedia('(max-width: 920px)');

  let centers = [];
  const measure = () => {
    centers = anchors.map((el) => {
      const r = el.getBoundingClientRect();
      return r.top + window.scrollY + r.height / 2;
    });
  };

  let lastIndex = -1;
  const update = () => {
    // on phones the 3D sits in a band at the top, so cards are read lower down the screen
    const line = window.scrollY + window.innerHeight * (mobile.matches ? 0.72 : 0.5);
    let f = 0;
    if (line >= centers.at(-1)) f = centers.length - 1;
    else {
      for (let i = 0; i < centers.length - 1; i++) {
        if (line < centers[i + 1]) {
          f = i + Math.max(0, (line - centers[i]) / (centers[i + 1] - centers[i]));
          break;
        }
      }
    }
    well.setProgress(f);
    const index = Math.round(f);
    if (index !== lastIndex) {
      lastIndex = index;
      items.forEach((el, n) => el.classList.toggle('is-active', n === index - 1));
      label.textContent = index === 0 ? 'Producing well, cut away' : PART_LABEL[items[index - 1].dataset.part];
    }
  };

  measure();
  update();
  let queued = false;
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  }, { passive: true });
  new ResizeObserver(() => { measure(); update(); }).observe(document.body);

  // keyboard users: focusing a card scrolls it to the reading line, which moves the camera
  items.forEach((el) => el.addEventListener('focus', () => {
    if (!el.matches(':focus-visible')) return;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }));
});
