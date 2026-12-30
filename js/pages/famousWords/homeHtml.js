// The game's home view (also drawn by the build with an empty store and the buttons disabled, so
// the script's first draw moves nothing): one big Start (a mixed round of 10), the three ways to
// play, and this browser's best.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { FW } from '../../data/famousWords.js';
import { esc } from '../mentalMath/esc.js';

export function homeHtml(store, ready) {
  const off = ready ? '' : ' disabled';
  const modes = FW.MODES.map(m => `<button type="button" class="mm-bigbtn fw-mode" data-act="start" data-mode="${m}"${off}><span class="mm-bigt">${esc(t(`fw.mode.${m}`))}</span><span class="mm-bigs">${esc(t(`fw.modeSub.${m}`))}</span></button>`).join('');
  const best = store.best?.mix;
  return `
      <div class="mm-big">
        <button type="button" class="mm-bigbtn mm-go" data-act="start" data-mode="mix"${off}><span class="mm-bigt">${esc(t('fw.start'))}</span><span class="mm-bigs">${esc(t('fw.startSub', { n: FW.ROUND }))}</span></button>
        <div class="fw-modes">${modes}</div>
      </div>
      <p class="fw-best">${esc(best === undefined ? t('fw.bestNone') : t('fw.bestMix', { n: fmtNum(best), total: FW.ROUND }))}</p>
      <p class="mm-note">${esc(t('fw.saved'))}</p>`;
}
