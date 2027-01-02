// The question side of the hub's "Is this rude?" warm-up slide: a situation, Rude / Fine / It
// depends, then right or not with our answer and why, and Next; after the fifth the score, "Try 5
// more" and a link to the whole game. Pure HTML from state, like warmPanelHtml.js, so the build
// draws question 1. state: { qs: [[situation, answer, why]], i, right, pick }.
import { t } from '../../i18n/t.js';
import { esc } from '../class/esc.js';
import { ansLabel } from '../manners/ansLabel.js';

const ARROW = '<span aria-hidden="true">&#8594;</span>';
const CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const CROSS = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';

export function rudePanelHtml(state, off = false) {
  const { qs, i, right, pick } = state;
  const dis = off ? ' disabled' : '';
  if (i >= qs.length) {
    return `<p class="os-warm-stem">${esc(t('os.warmDone', { n: right, total: qs.length }))}</p>
          <p class="os-warm-msg">${esc(t('os.rudeMore'))} <a href="/skills/manners/">${esc(t('os.rudeMoreLink'))}</a></p>
          <div class="os-warm-foot"><button type="button" class="os-warm-next" data-warm="again"${dis}>${esc(t('os.warmAgain', { count: qs.length, n: qs.length }))} ${ARROW}</button></div>`;
  }
  const [s, a, why] = qs[i];
  const picked = pick != null;
  const choices = ['r', 'f', 'd'].map(c => {
    let cls = ''; let tag = '';
    if (picked && c === a) { cls = ' os-ok'; tag = `<span class="os-warm-tag">${CHECK} <span>${esc(t('os.warmRightTag'))}</span></span>`; }
    else if (picked && c === pick) { cls = ' os-no'; tag = `<span class="os-warm-tag">${CROSS} <span>${esc(t('os.warmPickTag'))}</span></span>`; }
    return `<li><button type="button" class="os-warm-c${cls}" data-ans="${c}"${picked ? ' aria-disabled="true"' : ''}${dis}><b>${esc(ansLabel(c))}</b>${tag}</button></li>`;
  }).join('');
  const msg = picked ? `<b>${esc(t(pick === a ? 'mn.right' : 'mn.wrong'))}</b> <span lang="en">${esc(why)}</span>` : esc(t('os.warmPick'));
  return `<p class="os-warm-stem os-rude-stem" lang="en">${esc(s)}</p>
          <ul class="os-warm-cs os-rude-cs" aria-label="${esc(t('os.warmChoices'))}">${choices}</ul>
          <div class="os-warm-foot"><p class="os-warm-msg">${msg}</p><button type="button" class="os-warm-next" data-warm="next"${dis}>${esc(t('os.warmNext'))} ${ARROW}</button></div>`;
}
