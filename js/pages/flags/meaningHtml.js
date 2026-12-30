// What the flag means, only from an official source (owner rule): the law or the government's own
// words with the source linked, or "No official meaning on record".
import { t } from '../../i18n/t.js';
import { FLAG_MEANINGS } from '../../data/flagMeanings.js';
import { esc } from '../mentalMath/esc.js';

export function meaningHtml(code) {
  const m = FLAG_MEANINGS[code];
  if (!m) return `<div class="fq-mean"><p class="mm-lab">${esc(t('fq.meaning'))}</p><p>${esc(t('fq.noMeaning'))}</p></div>`;
  return `<div class="fq-mean"><p class="mm-lab">${esc(t('fq.meaning'))} · ${esc(t(`fq.kind.${m.k}`))}</p><p lang="en">${esc(m.t)}</p><p class="fq-src">${esc(t('fq.source'))} <a href="${esc(m.u)}" target="_blank" rel="noopener" lang="en">${esc(m.s)}</a></p></div>`;
}
