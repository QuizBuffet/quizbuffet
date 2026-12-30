// The verdict under the figure after an answer: right or not (icon and words), what the player
// picked and the right answer in words, and one line about the figure (asterism or constellation;
// the season and whether it ever sets).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { figName } from './figName.js';

function answerText(figs, q, v) {
  const f = figs[q.fi];
  if (q.mode === 'season') return t(`sky.season.${v}`);
  if (q.mode === 'name') return figName(figs[v]);
  const named = f.n.find(n => n[0] === v);
  return named ? named[1] : t('sky.otherStar');
}

export function afterHtml(figs, q, after) {
  const f = figs[q.fi];
  const name = figName(f);
  const ok = after.pick === q.ans;
  const verdict = ok
    ? `<p class="sky-verdict sky-ok"><span aria-hidden="true">&#10003;</span> ${esc(t('sky.right'))}: ${esc(answerText(figs, q, q.ans))}</p>`
    : `<p class="sky-verdict sky-no"><span aria-hidden="true">&#10007;</span> ${esc(t('sky.wrong'))}</p><p class="sky-line">${esc(t('sky.yourAnswer', { a: answerText(figs, q, after.pick) }))} ${esc(t('sky.rightIs', { a: answerText(figs, q, q.ans) }))}</p>`;
  const about = q.mode === 'season'
    ? `${t('sky.seasonWhy', { fig: name, season: t(`sky.seasonIn.${f.season}`) })}${f.never ? ` ${t('sky.never')}` : ''}`
    : f.kind === 'ast' ? `${t('sky.isAst', { fig: name })} ${t(`sky.astIn.${f.id}`)}` : t('sky.isCon', { fig: name });
  return `<div class="sky-after" role="status">${verdict}<p class="sky-about">${esc(about)}</p></div>`;
}
