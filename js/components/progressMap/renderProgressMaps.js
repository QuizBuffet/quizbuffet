// /progress/: "Readiness by test", one progress map per test with at least one answer, in a
// #progress-maps section created before #progress-radars (no shell change). Needs no network
// (unlike the d3 radars below it), so it works offline.
import { certifications } from '../../data/certifications/index.js';
import { t } from '../../i18n/t.js';
import { readinessModel } from './readinessModel.js';
import { progressMapHtml } from './progressMapHtml.js';
import { injectProgressMapCss } from './injectProgressMapCss.js';
import { bindProgressMap } from './bindProgressMap.js';
import { pmEsc } from './pmEsc.js';

export function renderProgressMaps() {
  const anchor = document.getElementById('progress-radars');
  if (!anchor) return;
  let el = document.getElementById('progress-maps');
  if (!el) {
    el = document.createElement('section');
    el.id = 'progress-maps';
    anchor.before(el);
  }
  const list = certifications.map(cert => ({ cert, m: readinessModel(cert) })).filter(x => x.m.answered);
  if (!list.length) { el.innerHTML = ''; return; }
  injectProgressMapCss();
  el.innerHTML = `<h2 class="section-title">${t('pm.progressTitle')}</h2>
    <p class="pm-intro">${t('pm.progressHelp')}</p>
    <div class="pm-list">${list.map(({ cert, m }) => progressMapHtml(cert, m,
      `<h3 class="pm-h pm-cert"><a href="/${cert.slug}/">${pmEsc(cert.name)}</a></h3>`)).join('')}</div>`;
  bindProgressMap(el);
}
