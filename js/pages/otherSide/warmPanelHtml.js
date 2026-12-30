// The question side of the hub's mental math warm-up: the stem, four answers, the status line
// (pick, or right / not quite with the worked "how") and Next; after the fifth question the score
// and "Try 5 more". Pure HTML from state, so the build draws question 1 and the page redraws it
// the same way. state: { qs, i, right, pick } (pick = chosen cents, or null); off disables the
// buttons (the build, before the page script runs).
import { t } from '../../i18n/t.js';
import { esc } from '../class/esc.js';
import { money } from './money.js';

const ARROW = '<span aria-hidden="true">&#8594;</span>';
const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';

export function warmPanelHtml(state, off = false) {
  const { qs, i, right } = state;
  const dis = off ? ' disabled' : '';
  if (i >= qs.length) {
    return `<p class="os-warm-stem">${esc(t('os.warmDone', { n: right, total: qs.length }))}</p>
          <p class="os-warm-msg">${esc(t('os.warmMore'))} <a href="/mental-math/">${esc(t('os.warmMoreLink'))}</a></p>
          <div class="os-warm-foot"><button type="button" class="os-warm-next" data-warm="again"${dis}>${esc(t('os.warmAgain', { count: qs.length, n: qs.length }))} ${ARROW}</button></div>`;
  }
  const q = qs[i];
  const picked = state.pick != null;
  const choices = q.choices.map(c => {
    let cls = ''; let tag = '';
    if (picked && c === q.answer) { cls = ' os-ok'; tag = `<span class="os-warm-tag">${CHECK} ${esc(t('os.warmRightTag'))}</span>`; }
    else if (picked && c === state.pick) { cls = ' os-no'; tag = `<span class="os-warm-tag">${CROSS} ${esc(t('os.warmPickTag'))}</span>`; }
    return `<li><button type="button" class="os-warm-c${cls}" data-cents="${c}"${picked ? ' aria-disabled="true"' : ''}${dis}><b>${esc(money(c))}</b>${tag}</button></li>`;
  }).join('');
  const msg = !picked
    ? esc(t('os.warmPick'))
    : `<b>${esc(state.pick === q.answer ? t('os.warmRight') : t('os.warmWrong', { answer: money(q.answer) }))}</b> ${esc(t(q.how[0], q.how[1]))}`;
  return `<p class="os-warm-stem">${esc(t(q.stem[0], q.stem[1]))}</p>
          <ul class="os-warm-cs" aria-label="${esc(t('os.warmChoices'))}">${choices}</ul>
          <div class="os-warm-foot"><p class="os-warm-msg">${msg}</p><button type="button" class="os-warm-next" data-warm="next"${dis}>${esc(t('os.warmNext'))} ${ARROW}</button></div>`;
}
