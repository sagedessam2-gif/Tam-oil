import '@fontsource-variable/inter';
import '@fontsource-variable/sora';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/nav.css';
import '../styles/sections.css';
import '../styles/pages.css';

import {
  createIcons, Phone, Mail, Glasses, Footprints, Hand, HardHat, Shirt, Ear, Wind, Siren, Flame, Zap, Anchor,
  Warehouse, Stamp, PackageSearch, ClipboardCheck, ArrowRight, MapPin, Navigation, MessageCircle, Ship, Wrench,
  Printer, ExternalLink, Factory, Send, ArrowUpRight, Droplets, Gauge, Clock, ShieldCheck, Handshake, Globe, X, ArrowLeft, Check, FileText, Play, ChevronLeft, ChevronRight, Rotate3d, ZoomIn,
} from 'lucide';
import { initNav } from './nav.js';
import { initAnim } from './anim.js';

export const ICONS = {
  Phone, Mail, Glasses, Footprints, Hand, HardHat, Shirt, Ear, Wind, Siren, Flame, Zap, Anchor, Warehouse, Stamp,
  PackageSearch, ClipboardCheck, ArrowRight, MapPin, Navigation, MessageCircle, Ship, Wrench, Printer, ExternalLink,
  Factory, Send, ArrowUpRight, Droplets, Gauge, Clock, ShieldCheck, Handshake, Globe, X, ArrowLeft, Check, FileText,
  Play, ChevronLeft, ChevronRight, Rotate3d, ZoomIn,
};
export const renderIcons = () => createIcons({ icons: ICONS, attrs: { 'stroke-width': 1.75 } });

// A partner logo hotlinked from tamoilfield.org that fails to load is replaced by the partner name.
document.addEventListener('error', (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement)) return;
  if (img.hasAttribute('data-hide-broken')) { img.closest('figure')?.remove(); return; }
  if (!img.hasAttribute('data-fallback')) return;
  const name = document.createElement('span');
  name.className = 'logo-name';
  name.textContent = img.alt.replace(/ logo$/, '');
  img.parentElement.classList.add('logo-tile--name');
  img.replaceWith(name);
}, true);

/** Shared boot for every page. `pageInit` renders page-specific markup before icons and motion run. */
export async function boot(pageInit) {
  await pageInit?.();
  renderIcons();
  initNav();
  initAnim();
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
}

/** Mount a 3D scene only once its canvas is near the viewport, so three.js never blocks first paint. */
export function lazyScene(canvas, load) {
  if (!canvas) return;
  const io = new IntersectionObserver(async ([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    try {
      await load();
    } catch (err) {
      console.error('3D scene failed to start', err);
      canvas.closest('[data-scene]')?.classList.add('no-webgl');
    }
  }, { rootMargin: '300px' });
  io.observe(canvas);
}

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
