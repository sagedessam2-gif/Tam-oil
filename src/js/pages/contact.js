import { boot, esc } from '../main.js';
import { offices, contact } from '../../data/site.js';

function initOffices() {
  const tabsEl = document.querySelector('[data-office-tabs]');
  const panelsEl = document.querySelector('[data-office-panels]');

  tabsEl.innerHTML = offices
    .map(
      (o) => `
      <button class="office-tab" role="tab" id="tab-${o.id}" aria-controls="panel-${o.id}" aria-selected="false" tabindex="-1" type="button">
        ${esc(o.name)}<span>${esc(o.lines.at(-1))}</span>
      </button>`,
    )
    .join('');

  panelsEl.innerHTML = offices
    .map(
      (o) => `
      <div class="office-panel" role="tabpanel" id="panel-${o.id}" aria-labelledby="tab-${o.id}" hidden>
        <div class="office-panel__info">
          <h3>${esc(o.name)}</h3>
          <address>${o.lines.map(esc).join('<br />')}</address>
          <ul class="contact-lines" role="list">
            ${o.phones.map((p) => `<li><i data-lucide="phone" aria-hidden="true"></i><a class="num" href="${p.href}">${esc(p.label)}: ${esc(p.value)}</a></li>`).join('')}
            ${o.fax ? `<li><i data-lucide="printer" aria-hidden="true"></i><span class="num">Fax: ${esc(o.fax)}</span></li>` : ''}
            <li><i data-lucide="mail" aria-hidden="true"></i><a href="mailto:${contact.email}">${contact.email}</a></li>
          </ul>
          <a class="btn" href="${o.directions}" target="_blank" rel="noopener"><i data-lucide="navigation" aria-hidden="true"></i>Get directions<span class="visually-hidden"> to the ${esc(o.name)} (opens Google Maps)</span></a>
        </div>
        <div class="map-frame">
          <iframe title="Google map of the Tam ${esc(o.name)}" data-src="${o.map}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>`,
    )
    .join('');

  const tabs = [...tabsEl.querySelectorAll('[role="tab"]')];
  const select = (i, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      panel.hidden = !on;
      const frame = panel.querySelector('iframe');
      if (on && !frame.src) frame.src = frame.dataset.src; // load each map only when its office is opened
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(i));
    t.addEventListener('keydown', (e) => {
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) {
        e.preventDefault();
        select((i + keys[e.key] + tabs.length) % tabs.length, true);
      } else if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      else if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
    });
  });

  const fromHash = offices.findIndex((o) => `#${o.id}` === location.hash);
  select(fromHash >= 0 ? fromHash : 0);
  if (fromHash >= 0) tabsEl.scrollIntoView({ block: 'center' });
}

function initForm() {
  const form = document.querySelector('[data-contact-form]');
  const status = document.querySelector('[data-form-status]');
  // prefill from links such as /contact.html?purpose=Request%20for%20quotation&about=Mokveld
  const params = new URLSearchParams(location.search);
  const purpose = params.get('purpose');
  if (purpose && [...form.purpose.options].some((o) => o.value === purpose)) form.purpose.value = purpose;
  if (params.get('about')) form.message.value = `I would like information about ${params.get('about')}: `;
  const rules = {
    name: (v) => v.trim().length > 0,
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
    phone: (v) => v.trim() === '' || /^[+\d][\d\s-]{5,}$/.test(v.trim()),
    purpose: (v) => v !== '',
    message: (v) => v.trim().length >= 10,
  };
  const check = (el) => {
    const rule = rules[el.name];
    if (!rule) return true;
    const ok = rule(el.value);
    const field = el.closest('.field');
    field.toggleAttribute('data-invalid', !ok);
    el.setAttribute('aria-invalid', String(!ok));
    return ok;
  };

  // validate when the user leaves a field; once flagged, clear the error as soon as the value is valid
  form.addEventListener('focusout', (e) => e.target.name && e.target.value !== '' && check(e.target));
  form.addEventListener('input', (e) => e.target.closest('[data-invalid]') && check(e.target));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fields = [...form.elements].filter((el) => rules[el.name]);
    const invalid = fields.filter((el) => !check(el));
    if (invalid.length) {
      status.textContent = '';
      invalid[0].focus();
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const details = [
      `Name: ${d.name.trim()}`,
      d.company.trim() && `Company: ${d.company.trim()}`,
      `Email: ${d.email.trim()}`,
      d.phone.trim() && `Contact number: ${d.phone.trim()}`,
    ].filter(Boolean);
    const body = `${details.join('\n')}\n\n${d.message.trim()}`;
    const subject = `${d.purpose}${d.company.trim() ? ` from ${d.company.trim()}` : ''}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Your email app should now open with the message ready. If it does not, email info@tamoilfield.org directly.';
  });
}

boot(() => {
  initOffices();
  initForm();
});
