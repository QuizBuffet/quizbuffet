// Cert page: the progress map and ready meter in #progress-summary, under the hero's Start and
// mode buttons. Drawn only once the visitor has answered a question on this test (a new visitor
// sees the page as before). Static pages never carry it: the SPA draws it from localStorage.
import { t } from '../../i18n/t.js';
import { readinessModel } from './readinessModel.js';
import { progressMapHtml } from './progressMapHtml.js';
import { injectProgressMapCss } from './injectProgressMapCss.js';
import { bindProgressMap } from './bindProgressMap.js';

export function renderProgressMap(el, cert) {
  const m = readinessModel(cert);
  if (!m.answered) { el.innerHTML = ''; return; }
  injectProgressMapCss();
  el.innerHTML = progressMapHtml(cert, m, `<h2 class="pm-h">${t('pm.title')}</h2>`);
  bindProgressMap(el);
}
