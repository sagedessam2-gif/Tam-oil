import { boot, renderIcons, esc } from '../main.js';
import { ppeCategories, ppeBrands, brandLabel, products, shopPromises, quoteLinks } from '../../data/site.js';
import { gsap } from '../anim.js';
import { reducedMotion } from '../motion.js';
import { openViewer, bindHoverScrub } from '../viewer.js';

const state = { cat: 'all', brand: 'all' };
const catName = (id) => ppeCategories.find((c) => c.id === id)?.name;

const quoteButtons = (subject, label = 'Request a quote') => {
  const q = quoteLinks(subject);
  return `
    <div class="btn-row">
      <a class="btn btn--sm" href="${q.whatsapp}" target="_blank" rel="noopener"><i data-lucide="message-circle" aria-hidden="true"></i>${label}<span class="visually-hidden"> for ${esc(subject)} on WhatsApp</span></a>
      <a class="btn btn--secondary btn--sm" href="${q.email}" aria-label="Email a quote request for ${esc(subject)}"><i data-lucide="mail" aria-hidden="true"></i>Email</a>
    </div>`;
};

function render({ animate = true } = {}) {
  const cats = state.cat === 'all' ? ppeCategories : ppeCategories.filter((c) => c.id === state.cat);
  const prods = products.filter(
    (p) => (state.cat === 'all' || p.category === state.cat) && (state.brand === 'all' || p.brand === state.brand),
  );

  document.querySelector('[data-categories]').innerHTML = cats
    .map(
      (c) => `
      <li class="cat">
        <span class="cat__icon"><i data-lucide="${c.icon}" aria-hidden="true"></i></span>
        <h3>${esc(c.name)}</h3>
        <ul role="list">${c.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        ${quoteButtons(state.brand === 'all' ? c.name : `${brandLabel(state.brand)} ${c.name.toLowerCase()}`, 'Quote')}
      </li>`,
    )
    .join('');

  const brandText = state.brand === 'all' ? '' : brandLabel(state.brand);
  document.querySelector('[data-products]').innerHTML = prods.length
    ? prods
        .map(
          (p) => `
      <li class="product">
        <button type="button" class="product__media" data-view="${products.indexOf(p)}" data-scrub="${p.images.join('|')}" aria-label="Open photos of ${esc(p.sku)}">
          <img src="${p.images[0]}" alt="${esc(p.sku)}, ${esc(p.type)}" loading="lazy" width="400" height="400" />
          <span class="product__views"><i data-lucide="rotate-3d" aria-hidden="true"></i>${p.images.length > 1 ? `${p.images.length} views · drag to turn` : 'View in 3D'}</span>
        </button>
        ${p.sale ? '<span class="product__tag">On sale</span>' : ''}
        <p class="product__sku">${esc(p.sku)}</p>
        <p class="product__meta">${esc(p.type)} · ${esc(brandLabel(p.brand))}</p>
        <p class="product__desc">${esc(p.desc)}</p>
        ${quoteButtons(`${p.sku} (${brandLabel(p.brand)})`)}
      </li>`,
        )
        .join('')
    : `<li class="empty">
        <p>No featured ${esc(brandText)} items${state.cat !== 'all' ? ` in ${esc(catName(state.cat).toLowerCase())}` : ''} are listed online.</p>
        <p>We supply the full range on request.</p>
        ${quoteButtons(`${brandText || 'PPE'}${state.cat !== 'all' ? ` ${catName(state.cat).toLowerCase()}` : ''}`, `Ask for ${brandText || 'this range'}`)}
      </li>`;

  const parts = [state.cat === 'all' ? 'All 11 categories' : catName(state.cat), brandText && `brand: ${brandText}`].filter(Boolean);
  document.querySelector('[data-status]').textContent = `Showing ${parts.join(', ')} · ${prods.length} featured product${prods.length === 1 ? '' : 's'}`;

  document.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat)));
  document.querySelector('[data-cat-select]').value = state.cat;
  document.querySelector('[data-brand-select]').value = state.brand;
  document.querySelectorAll('[data-brand]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.brand === state.brand)));

  renderIcons();
  if (animate && !reducedMotion()) {
    gsap.fromTo('.cat, .product', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: 'expo.out', stagger: 0.03 });
  }
  const url = new URL(location.href);
  state.cat === 'all' ? url.searchParams.delete('cat') : url.searchParams.set('cat', state.cat);
  state.brand === 'all' ? url.searchParams.delete('brand') : url.searchParams.set('brand', state.brand);
  history.replaceState(null, '', url);
}

boot(() => {
  document.querySelector('[data-promises]').innerHTML = shopPromises
    .map((p) => `<li><i data-lucide="${p.icon}" aria-hidden="true"></i><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></li>`)
    .join('');

  const catOptions = [{ id: 'all', name: 'All categories' }, ...ppeCategories];
  document.querySelector('[data-cat-buttons]').innerHTML = catOptions
    .map((c) => `<button type="button" class="filter-btn" data-cat="${c.id}" aria-pressed="false">${esc(c.name)}</button>`)
    .join('');
  document.querySelector('[data-cat-select]').innerHTML = catOptions
    .map((c) => `<option value="${c.id}">${esc(c.name)}</option>`)
    .join('');
  document.querySelector('[data-brand-select]').innerHTML = ['all', ...ppeBrands]
    .map((b) => `<option value="${esc(b)}">${b === 'all' ? 'All brands' : esc(brandLabel(b))}</option>`)
    .join('');
  document.querySelector('[data-brands]').innerHTML = ppeBrands
    .map((b) => `<li><button type="button" class="chip" data-brand="${esc(b)}" aria-pressed="false">${esc(brandLabel(b))}</button></li>`)
    .join('');

  const params = new URLSearchParams(location.search);
  if (ppeCategories.some((c) => c.id === params.get('cat'))) state.cat = params.get('cat');
  if (ppeBrands.includes(params.get('brand'))) state.brand = params.get('brand');

  bindHoverScrub(document.querySelector('[data-products]'));

  document.addEventListener('click', (e) => {
    const view = e.target.closest('[data-view]');
    if (view) {
      const p = products[Number(view.dataset.view)];
      const label = brandLabel(p.brand);
      openViewer({ ...p, brandLabel: label }, quoteButtons(`${p.sku} (${label})`), view);
      return;
    }
    const cat = e.target.closest('[data-cat]');
    if (cat) { state.cat = cat.dataset.cat; render(); }
    const brand = e.target.closest('[data-brand]');
    if (brand) {
      state.brand = state.brand === brand.dataset.brand ? 'all' : brand.dataset.brand;
      render();
      document.getElementById('catalogue').scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
  });
  document.querySelector('[data-cat-select]').addEventListener('change', (e) => { state.cat = e.target.value; render(); });
  document.querySelector('[data-brand-select]').addEventListener('change', (e) => { state.brand = e.target.value; render(); });

  render({ animate: false });
});
