# Tam Oilfield Services website

Animated, multi-page site for Tam Oilfield Services (content from tamoilfield.org and shop.tamoilfield.org).

```
npm install
npm run dev       # http://localhost:5173
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

- Pages: `index.html`, `about.html`, `principals.html`, `shop.html`, `contact.html`
- Shared nav and footer: `src/partials/` (inlined at build time by `vite.config.js`)
- All text, offices, partners and PPE catalogue: `src/data/site.js`
- 3D scenes (three.js): `src/js/three/` — well cut-away (home), pumpjack (about), globe (principals)
- Colours and type: `src/styles/tokens.css` (logo green `#0d9949`, blue `#287fc2`)
- Photos: put originals in `.raw/` and run `npm run images` to write WebP files to `public/images/`

Partner logos and the Tam logo are loaded from tamoilfield.org. A logo that fails to load is replaced by the partner name.
The contact form opens the visitor's email app (no server); quotes go to WhatsApp or email.

## Update 2

- **Partner pages:** `partner.html?id=<id>` shows each principal's information inside this site (content in `partnerDetails` in `src/data/site.js`). Principal cards, the home marquee and the footer link here.
- **Product viewer:** `src/js/viewer.js`. Drag to turn through the shop's angle photos, use the arrows or thumbnails, double-tap or press the button to zoom. Product photos are hotlinked from shop.tamoilfield.org.
- **Smooth scrolling:** Lenis (desktop wheel), and the home well camera blends smoothly with scroll progress.
- **Mobile 3D:** on narrow screens the well sits in a sticky band at the top while the service cards scroll under it.
