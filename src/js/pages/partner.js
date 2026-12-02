import { boot, esc } from '../main.js';
import { principals, ppePartners, partnerDetails, contact } from '../../data/site.js';

const all = [...principals, ...ppePartners];
const id = new URLSearchParams(location.search).get('id');
const partner = all.find((p) => p.id === id);

const block = (b) => {
  switch (b.type) {
    case 'h':
      return `<h2>${esc(b.text)}</h2>`;
    case 'p':
      return `<p>${esc(b.text)}</p>`;
    case 'list':
      return `<div class="prose__list"><h3>${esc(b.title)}</h3><ul>${b.items.map((i) => `<li><i data-lucide="check" aria-hidden="true"></i><span>${esc(i)}</span></li>`).join('')}</ul></div>`;
    case 'steps':
      return `<ol class="prose__steps">${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ol>`;
    case 'image':
      return `<figure class="prose__figure"><img src="${b.src}" alt="${esc(b.alt)}" loading="lazy" data-hide-broken /></figure>`;
    case 'pdf':
      return `<p><a class="btn btn--secondary btn--sm" href="${b.href}" target="_blank" rel="noopener"><i data-lucide="file-text" aria-hidden="true"></i>${esc(b.label)}</a></p>`;
    case 'video':
      // click-to-load: no YouTube request until the visitor asks for the video
      return `<div class="video" data-video="${b.id}">
        <button type="button" class="video__btn" aria-label="Play video: ${esc(b.title)}">
          <img src="https://i.ytimg.com/vi/${b.id}/hqdefault.jpg" alt="" loading="lazy" />
          <span class="video__play"><i data-lucide="play" aria-hidden="true"></i></span>
        </button>
      </div>`;
    default:
      return '';
  }
};

boot(() => {
  if (!partner) {
    document.querySelector('[data-partner-title]').textContent = 'Principal not found';
    document.querySelector('[data-partner-intro]').textContent = 'This link does not match a principal. See the full list of companies we represent.';
    document.querySelector('[data-partner-cta]').innerHTML = '<a class="btn" href="/principals.html">All principals</a>';
    document.querySelector('[data-partner-role]').remove();
    return;
  }
  const d = partnerDetails[partner.id] || { headline: partner.name, intro: partner.what, blocks: [] };
  const isPPE = ppePartners.includes(partner);

  document.title = `${partner.name} in Egypt | Tam Oilfield Services`;
  document.querySelector('meta[name="description"]').content = d.intro;
  document.querySelector('[data-partner-role]').insertAdjacentText('beforeend', isPPE ? 'PPE partner' : partner.role || 'Principal');
  document.querySelector('[data-partner-title]').textContent = d.headline;
  document.querySelector('[data-partner-intro]').textContent = d.intro;

  // Principal pages carry information only; PPE brands keep one link to their products in the shop.
  const cta = document.querySelector('[data-partner-cta]');
  if (d.shopBrand) cta.innerHTML = `<a class="btn" href="/shop.html?brand=${encodeURIComponent(d.shopBrand)}#catalogue">Shop ${esc(partner.name)} <i data-lucide="arrow-right" aria-hidden="true"></i></a>`;
  else cta.remove();

  const logo = d.hero || partner.logo;
  document.querySelector('[data-partner-logo]').innerHTML = logo
    ? `<div class="partner-logo__tile${d.darkHero || partner.darkLogo ? ' logo-tile--dark' : ''}"><img src="${logo}" alt="${esc(partner.name)} logo" data-fallback /></div>`
    : `<div class="partner-logo__tile logo-tile--name"><span class="logo-name">${esc(partner.name)}</span></div>`;

  if (d.facts?.length) {
    document.querySelector('[data-partner-facts-wrap]').hidden = false;
    document.querySelector('[data-partner-facts]').innerHTML = d.facts
      .map((f) => `<li><span class="facts__n num"><span data-count="${f.n}">${f.n.toLocaleString('en-US')}</span>${f.suffix}</span><span class="facts__label">${esc(f.label)}</span></li>`)
      .join('');
  }

  const body = d.blocks.map(block).join('');
  document.querySelector('[data-partner-body]').innerHTML =
    body ||
    `<p>${esc(partner.what)}</p><p>For product information, availability and quotations, contact our team in Cairo on <a href="tel:${contact.phone}">${contact.phoneLabel}</a> or at <a href="mailto:${contact.email}">${contact.email}</a>.</p>`;

  document.querySelector('[data-partner-others]').innerHTML = all
    .filter((p) => p.id !== partner.id)
    .map((p) => `<li><a href="/partner.html?id=${p.id}">${esc(p.name)}<i data-lucide="arrow-right" aria-hidden="true"></i></a></li>`)
    .join('');

  document.querySelectorAll('[data-video]').forEach((v) =>
    v.querySelector('button').addEventListener('click', () => {
      v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.video}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    }),
  );
});
