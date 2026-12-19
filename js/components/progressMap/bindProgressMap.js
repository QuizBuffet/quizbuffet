// One click listener per mount: a drill link sets up its session, then app.js follows the link.
import { prepareDrill } from './prepareDrill.js';

export function bindProgressMap(el) {
  el.onclick = e => {
    const a = e.target.closest('[data-pm-drill]');
    if (a) prepareDrill(a.closest('[data-pm-cert]').dataset.pmCert, a.dataset.pmDrill);
  };
}
