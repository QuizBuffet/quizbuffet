// The start view: one big Start (a round of US states), the five world regions, Name it, and this
// browser's best round and how many it has found per mode. The build draws it too, buttons disabled.
import { t } from '../../i18n/t.js';
import { MAPS } from '../../data/maps.js';
import { esc } from '../mentalMath/esc.js';
import { modeTotal } from './modeTotal.js';

// What this browser has done in a mode ('' before its first round): found so far and best round.
function stat(store, mode) {
  const best = store.best[mode];
  if (best == null) return '';
  return `${t('mp.found', { n: (store.got[mode] || []).length, total: modeTotal(mode) })} · ${t('mp.best', { n: best, total: MAPS.ROUND })}`;
}

const btn = (mode, title, sub, ready, cls = '') => `<button type="button" class="mm-bigbtn mp-mode${cls}" data-act="start" data-mode="${mode}"${ready ? '' : ' disabled'}><span class="mm-bigt">${esc(title)}</span><span class="mm-bigs">${esc(sub)}</span></button>`;

export function homeHtml(store, ready) {
  const regions = MAPS.REGIONS.map(r => btn(r, t(`mp.reg.${r}`), stat(store, r) || t('mp.countries', { count: MAPS.PER_REGION[r] }), ready)).join('');
  return `
      <div class="mm-big mp-start">${btn('us', t('mp.start'), t('mp.startSub', { n: MAPS.ROUND }), ready, ' mm-go')}</div>
      <p class="mp-stat">${esc(stat(store, 'us'))}</p>
      <h2 class="mp-h">${esc(t('mp.worldTitle'))}</h2>
      <p class="mp-lead">${esc(t('mp.worldLead', { n: MAPS.ROUND }))}</p>
      <div class="mp-regions">${regions}</div>
      <h2 class="mp-h">${esc(t('mp.nameTitle'))}</h2>
      <div class="mp-regions mp-one">${btn('name', t('mp.nameBtn'), stat(store, 'name') || t('mp.nameSub', { n: MAPS.CHOICES }), ready)}</div>`;
}
