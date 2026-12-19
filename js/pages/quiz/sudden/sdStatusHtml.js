// The status line above a Sudden Death question: test name, streak, hearts, progress to the
// next heart, and a one-off note (heart earned, heart broken).
import { SD } from '../../../data/suddenDeath.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function sdStatusHtml(ctx, note = '') {
  const { run } = ctx;
  const next = run.hearts < SD.HEART_MAX
    ? `<span>${t('sd.nextHeart', { count: SD.HEART_EVERY - run.chain })}</span>` : '';
  // The moment this status belongs to (from the note): a right answer pops the streak, a new
  // heart pops in, a heart-saved miss shows the heart it cost breaking (sdFxCss.js; still with
  // reduced motion). The hearts are drawn, and their text stays for screen readers.
  const gained = note === t('sd.heartEarned');
  const broke = !!note && note.includes(t('sd.heartSaved'));
  const pop = gained || note === t('sd.right');
  const hearts = Array.from({ length: SD.HEART_MAX }, (_, i) => {
    const cls = i < run.hearts ? `sd-heart is-full${gained && i === run.hearts - 1 ? ' is-new' : ''}` : `sd-heart${broke && i === run.hearts ? ' is-broken' : ''}`;
    return `<svg class="${cls}" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M8 14.2 2.1 8.6A3.6 3.6 0 0 1 8 3.9a3.6 3.6 0 0 1 5.9 4.7z"/></svg>`;
  }).join('');
  return `<span class="sd-name">${t('sd.title', { name: ctx.name })}</span>
    <span class="sd-stats"><strong class="sd-streak${pop ? ' sd-pop' : ''}">${t('sd.streak', { count: fmtNum(run.streak) })}</strong>
    <span class="sd-hearts"><span class="sd-heart-row">${hearts}</span><span class="party-sr">${t('sd.hearts', { count: run.hearts, max: SD.HEART_MAX })}</span></span>${next}</span>
    ${note ? `<span class="sd-note">${note}</span>` : ''}`;
}
