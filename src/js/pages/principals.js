import { boot, lazyScene, esc } from '../main.js';
import { principals, ppePartners } from '../../data/site.js';

const card = (p, shopLink) => `
  <li class="principal" id="${p.id}">
    <div class="principal__logo${p.darkLogo ? " logo-tile--dark" : ""}">
      ${p.logo ? `<img src="${p.logo}" alt="${esc(p.name)} logo" loading="lazy" height="56" data-fallback />` : `<span>${esc(p.name)}</span>`}
    </div>
    <div>
      ${p.role ? `<p class="principal__role">${esc(p.role)}</p>` : ''}
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.what)}</p>
    </div>
    <a class="principal__link" href="/partner.html?id=${p.id}">About ${esc(p.name)} in Egypt <i data-lucide="arrow-right" aria-hidden="true"></i></a>
  </li>`;

boot(() => {
  document.querySelector('[data-principals]').innerHTML = principals.map((p) => card(p, false)).join('');
  document.querySelector('[data-ppe]').innerHTML = ppePartners.map((p) => card(p, true)).join('');
});

const canvas = document.querySelector('[data-globe]');
lazyScene(canvas, async () => {
  const { mountGlobe } = await import('../three/globeLinks.js');
  const origins = [...principals, ...ppePartners].map((p) => p.origin).filter(Boolean);
  mountGlobe(canvas, origins);
});
