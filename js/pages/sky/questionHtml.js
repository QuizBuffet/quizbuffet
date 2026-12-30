// One question: the figure, the prompt and the answer controls; after the answer the same
// figure with the verdict (icons and words, never colour alone), what the player picked, the
// right answer, a line about the figure, Report and Next.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { skySvg } from './skySvg.js';
import { figName } from './figName.js';
import { afterHtml } from './afterHtml.js';

function choiceLabel(figs, q, c) {
  if (q.mode === 'season') return esc(t(`sky.season.${c}`));
  const g = figs[c];
  return `${esc(figName(g))}${g.kind === 'ast' ? ` <span class="sky-astag">${esc(t('sky.asterism'))}</span>` : ''}`;
}

export function questionHtml(figs, q, after) {
  const f = figs[q.fi];
  const name = figName(f);
  const prompt = q.mode === 'name' ? t('sky.qName')
    : q.mode === 'star' ? t('sky.qStar', { star: f.n.find(n => n[0] === q.target)[1], fig: name })
      : t('sky.qSeason', { fig: name });
  const svg = q.mode === 'star'
    ? skySvg(f, after ? { mark: { pick: after.pick, right: q.target }, label: f.n.find(n => n[0] === q.target)[1] } : { tap: true })
    : skySvg(f);
  let controls = '';
  if (q.choices) {
    controls = `<div class="sky-picks">${q.choices.map((c, i) => {
      let cls = '', tag = '';
      if (after) {
        if (c === q.ans) { cls = ' sky-pick-ok'; tag = `<span class="sky-mark"><span aria-hidden="true">&#10003;</span> ${esc(t('sky.rightAnswer'))}</span>`; }
        else if (c === after.pick) { cls = ' sky-pick-no'; tag = `<span class="sky-mark"><span aria-hidden="true">&#10007;</span> ${esc(t('sky.yourPick'))}</span>`; }
      }
      return `<button type="button" class="sky-pick${cls}" data-pick="${i}"${after ? ' disabled' : ''}><span class="sky-key" aria-hidden="true">${i + 1}</span><span class="sky-pl">${choiceLabel(figs, q, c)}</span>${tag}</button>`;
    }).join('')}</div>`;
  }
  const rep = after ? reportQuestionHtml({ _storageKey: `constellations--${q.mode}`, id: q.mode === 'star' ? `${f.id}-${q.target}` : f.id }) : '';
  return `
        <p class="sky-prompt">${esc(prompt)}</p>
        <div class="sky-fig">${svg}</div>
        ${after ? afterHtml(figs, q, after) : ''}
        ${controls}
        ${after ? `<div class="sky-nextrow"><button type="button" id="sky-next" class="mm-btn mm-btn-gold sky-next" data-act="next">${esc(t('sky.next'))}</button></div>${rep}` : ''}`;
}
