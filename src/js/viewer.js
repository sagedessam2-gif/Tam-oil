import { esc, renderIcons } from './main.js';
import { reducedMotion } from './motion.js';

/*
  Product viewer.
  - Drag (mouse or finger) left/right to turn the product through its photos, like a turntable.
    With the shop's front/side/back/sole shots this reads as a spin; with one photo it tilts in 3D.
  - Arrow buttons, thumbnails and the keyboard arrows do the same without dragging.
  - Tap/click the zoom button (or double-tap) to zoom 2x around the point; drag to pan while zoomed.
  - Opens in a native <dialog>: focus is trapped, Escape closes, focus returns to the opener.
*/

let dialog;
let state = null;
let opener = null;

const PX_PER_FRAME = 60; // drag distance that advances one photo

function build() {
  dialog = document.createElement('dialog');
  dialog.className = 'viewer';
  dialog.setAttribute('aria-labelledby', 'viewer-title');
  dialog.innerHTML = `
    <div class="viewer__panel">
      <header class="viewer__head">
        <div>
          <p class="viewer__brand" data-v-brand></p>
          <h2 id="viewer-title" data-v-title></h2>
        </div>
        <button type="button" class="viewer__close" data-v-close aria-label="Close viewer"><i data-lucide="x" aria-hidden="true"></i></button>
      </header>
      <div class="viewer__stage" data-v-stage tabindex="0" aria-roledescription="product viewer"
           aria-describedby="viewer-help">
        <img data-v-img alt="" draggable="false" />
        <p class="viewer__hint" data-v-hint aria-hidden="true"><i data-lucide="rotate-3d"></i><span></span></p>
        <button type="button" class="viewer__nav viewer__nav--prev" data-v-prev aria-label="Previous view"><i data-lucide="chevron-left" aria-hidden="true"></i></button>
        <button type="button" class="viewer__nav viewer__nav--next" data-v-next aria-label="Next view"><i data-lucide="chevron-right" aria-hidden="true"></i></button>
        <button type="button" class="viewer__zoom" data-v-zoom aria-pressed="false" aria-label="Zoom in"><i data-lucide="zoom-in" aria-hidden="true"></i></button>
      </div>
      <p id="viewer-help" class="visually-hidden">Use the left and right arrow keys to change the view.</p>
      <p class="viewer__count num" data-v-count aria-live="polite"></p>
      <ul class="viewer__thumbs" role="list" data-v-thumbs></ul>
      <div class="viewer__foot">
        <p class="viewer__desc" data-v-desc></p>
        <div class="btn-row" data-v-actions></div>
      </div>
    </div>`;
  document.body.appendChild(dialog);
  renderIcons();

  const $ = (s) => dialog.querySelector(s);
  const stage = $('[data-v-stage]');
  const img = $('[data-v-img]');

  $('[data-v-close]').addEventListener('click', close);
  dialog.addEventListener('click', (e) => e.target === dialog && close());
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('viewer-open');
    window.__lenis?.start();
    opener?.focus();
  });
  $('[data-v-prev]').addEventListener('click', () => step(-1));
  $('[data-v-next]').addEventListener('click', () => step(1));
  $('[data-v-zoom]').addEventListener('click', () => setZoom(!state.zoom, 0.5, 0.5));
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });
  $('[data-v-thumbs]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-frame]');
    if (b) show(Number(b.dataset.frame));
  });

  // ---------- drag to turn / pan ----------
  let drag = null;
  let lastTap = 0;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || !e.isPrimary) return;
    stage.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, frame: state.frame, panX: state.panX, panY: state.panY, moved: false };
    stage.classList.add('is-dragging');
    hideHint();
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) drag.moved = true;
    if (state.zoom) {
      const r = stage.getBoundingClientRect();
      state.panX = clamp(drag.panX - dx / r.width, 0, 1);
      state.panY = clamp(drag.panY - dy / r.height, 0, 1);
      applyTransform();
    } else if (state.images.length > 1) {
      const n = state.images.length;
      show((((drag.frame - Math.round(dx / PX_PER_FRAME)) % n) + n) % n, { quiet: true });
      state.tilt = clamp(dx / 12, -18, 18);
      applyTransform();
    } else {
      // single photo: a gentle 3D tilt that follows the finger
      state.tilt = clamp(dx / 6, -25, 25);
      applyTransform();
    }
  });
  const end = (e) => {
    if (!drag) return;
    stage.classList.remove('is-dragging');
    // double-tap / double-click to zoom at that point
    if (!drag.moved) {
      const now = performance.now();
      if (now - lastTap < 320) {
        const r = stage.getBoundingClientRect();
        setZoom(!state.zoom, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
        lastTap = 0;
      } else lastTap = now;
    }
    drag = null;
    state.tilt = 0;
    applyTransform();
    announce();
  };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);

  function applyTransform() {
    const { zoom, panX, panY, tilt } = state;
    img.style.transformOrigin = `${panX * 100}% ${panY * 100}%`;
    img.style.transform = `perspective(900px) rotateY(${tilt}deg) scale(${zoom ? 2 : 1})`;
  }
  function setZoom(on, x, y) {
    state.zoom = on;
    state.panX = x;
    state.panY = y;
    stage.classList.toggle('is-zoomed', on);
    const z = $('[data-v-zoom]');
    z.setAttribute('aria-pressed', String(on));
    z.setAttribute('aria-label', on ? 'Zoom out' : 'Zoom in');
    applyTransform();
  }
  state = { applyTransform, setZoom };
}

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function show(i, { quiet = false } = {}) {
  state.frame = i;
  const img = dialog.querySelector('[data-v-img]');
  img.src = state.images[i];
  img.alt = `${state.product.sku}, view ${i + 1} of ${state.images.length}`;
  dialog.querySelectorAll('[data-frame]').forEach((b) => b.setAttribute('aria-current', String(Number(b.dataset.frame) === i)));
  if (!quiet) announce();
}
function announce() {
  const n = state.images.length;
  dialog.querySelector('[data-v-count]').textContent = n > 1 ? `View ${state.frame + 1} of ${n}` : '';
}
function step(d) {
  const n = state.images.length;
  if (n < 2) return;
  show((state.frame + d + n) % n);
}
function hideHint() {
  dialog.querySelector('[data-v-hint]').classList.add('is-hidden');
}
function close() {
  dialog.close();
}

/** Open the viewer for a product. `actions` is HTML for the quote buttons. */
export function openViewer(product, actions, from) {
  if (!dialog) build();
  opener = from || document.activeElement;
  const many = product.images.length > 1;
  Object.assign(state, { product, images: product.images, frame: 0, zoom: false, panX: 0.5, panY: 0.5, tilt: 0 });

  dialog.querySelector('[data-v-brand]').textContent = product.brandLabel || '';
  dialog.querySelector('[data-v-title]').textContent = `${product.sku} · ${product.type}`;
  dialog.querySelector('[data-v-desc]').textContent = product.desc || '';
  dialog.querySelector('[data-v-actions]').innerHTML = actions;
  dialog.querySelector('[data-v-thumbs]').innerHTML = many
    ? product.images.map((src, i) => `<li><button type="button" data-frame="${i}" aria-label="View ${i + 1}"><img src="${src}" alt="" loading="lazy" /></button></li>`).join('')
    : '';
  dialog.querySelectorAll('[data-v-prev], [data-v-next]').forEach((b) => (b.hidden = !many));
  const hint = dialog.querySelector('[data-v-hint]');
  hint.classList.remove('is-hidden');
  hint.querySelector('span').textContent = many ? `Drag to turn · ${product.images.length} views` : 'Drag to tilt · double-tap to zoom';
  state.setZoom(false, 0.5, 0.5);
  show(0);
  renderIcons();

  // preload every angle so dragging is instant
  product.images.forEach((src) => { const i = new Image(); i.src = src; });

  window.__lenis?.stop();
  document.documentElement.classList.add('viewer-open');
  dialog.showModal();
  dialog.querySelector('[data-v-stage]').focus();

  // one slow turn on open to show it can rotate (skipped for reduced motion)
  if (many && !reducedMotion()) {
    const n = product.images.length;
    let k = 0;
    const tick = () => {
      if (!dialog.open || k >= n || dialog.querySelector('.is-dragging')) return;
      show(k % n, { quiet: true });
      k++;
      setTimeout(tick, 260);
    };
    setTimeout(tick, 400);
    setTimeout(() => dialog.open && (show(0), announce()), 400 + n * 260 + 50);
  }
}

/** Card image that scrubs through the angles as the mouse moves across it (desktop only). */
export function bindHoverScrub(root) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  root.addEventListener('pointermove', (e) => {
    const media = e.target.closest('[data-scrub]');
    if (!media) return;
    const frames = media.dataset.scrub.split('|');
    if (frames.length < 2) return;
    const r = media.getBoundingClientRect();
    const i = Math.min(frames.length - 1, Math.floor(((e.clientX - r.left) / r.width) * frames.length));
    const img = media.querySelector('img');
    if (img.dataset.i !== String(i)) { img.dataset.i = i; img.src = frames[i]; }
  });
  root.addEventListener('pointerout', (e) => {
    const media = e.target.closest('[data-scrub]');
    if (!media || media.contains(e.relatedTarget)) return;
    const img = media.querySelector('img');
    img.dataset.i = '0';
    img.src = media.dataset.scrub.split('|')[0];
  });
}

export { esc };
