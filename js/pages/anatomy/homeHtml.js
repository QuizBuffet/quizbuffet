// The start view: one big Start (the side view of the skull), the two ways to play, then every
// drawing with its parts and this browser's best. The build draws it too, buttons disabled.
import { t } from '../../i18n/t.js';
import { ANATOMY } from '../../data/anatomy.js';
import { esc } from '../mentalMath/esc.js';

const dis = ready => (ready ? '' : ' disabled');

function modeBtn(id, mode, ready) {
  const key = id === 'find' ? 'Find' : 'Name';
  return `<button type="button" class="an-mode" data-mode="${id}" aria-pressed="${mode === id}"${dis(ready)}><b>${esc(t(`an.mode${key}`))}</b><span>${esc(t(`an.mode${key}Sub`))}</span></button>`;
}

export function homeHtml(store, ready, mode = 'find') {
  const first = ANATOMY.PLATES.find(p => p.id === ANATOMY.START);
  const plates = ANATOMY.PLATES.map(p => {
    const n = Object.keys(p.spots).length;
    const b = store.best[p.id] || {};
    const best = b[mode] != null ? `<span class="an-best">${esc(t('an.best', { right: b[mode], total: n }))}</span>` : '';
    return `<li><img src="/icons/anatomy/${p.id}.webp" alt="" width="${p.w}" height="${p.h}" loading="lazy"><span class="an-pl"><b>${esc(t(`an.plate.${p.id}`))}</b><span>${esc(t('an.parts', { count: n }))}</span>${best}</span><button type="button" class="mm-btn" data-plate="${p.id}"${dis(ready)}>${esc(t('an.play'))}</button></li>`;
  }).join('');
  return `
      <div class="mm-big an-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${dis(ready)}><span class="mm-bigt">${esc(t('an.start'))}</span><span class="mm-bigs">${esc(t('an.startSub', { plate: t(`an.plate.${first.id}`) }))}</span></button></div>
      <div class="an-modes" role="group" aria-label="${esc(t('an.modeLabel'))}">${modeBtn('find', mode, ready)}${modeBtn('name', mode, ready)}</div>
      <h2 class="an-h">${esc(t('an.platesTitle'))}</h2>
      <ul class="an-plates">${plates}</ul>`;
}
