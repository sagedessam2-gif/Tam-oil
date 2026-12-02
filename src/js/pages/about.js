import { boot, lazyScene, esc } from '../main.js';
import { timeline, clients } from '../../data/site.js';

boot(() => {
  document.querySelector('[data-timeline]').innerHTML = timeline
    .map(
      (t) => `
      <li data-reveal>
        <span class="timeline__year num">${esc(t.year)}</span>
        <h3>${esc(t.title)}</h3>
        <p>${esc(t.text)}</p>
      </li>`,
    )
    .join('');
  document.querySelector('[data-clients]').innerHTML = clients.map((c) => `<li>${esc(c)}</li>`).join('');
});

const canvas = document.querySelector('[data-pumpjack]');
lazyScene(canvas, async () => {
  const { mountPumpjack } = await import('../three/pumpjack.js');
  mountPumpjack(canvas);
});
