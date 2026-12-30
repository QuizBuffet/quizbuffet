// One question: the top line (mode, region, place, right so far), the prompt (a flag to name, or
// a name to find) and four choices. A tap on a choice is the answer; then it shows what was
// picked, right or not in words and icons, the right answer, Next, what the flag means
// (meaningHtml) and Report. The choices stay on screen, marked, so the player sees what they answered.
import { t } from '../../i18n/t.js';
import { FQ } from '../../data/flags.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { flagName } from './flagName.js';
import { flagImgHtml } from './flagImgHtml.js';
import { meaningHtml } from './meaningHtml.js';

function choiceHtml(run, item, c, i, lang) {
  const l = run.last;
  const tag = !l ? '' : c === item.c ? `<span class="fq-tag fq-tag-ok"><span aria-hidden="true">&#10003;</span> ${esc(t('fq.rightAnswer'))}</span>` : c === l.pick ? `<span class="fq-tag fq-tag-no"><span aria-hidden="true">&#10007;</span> ${esc(t('fq.yourPick'))}</span>` : '';
  const cls = !l ? '' : c === item.c ? ' fq-ok' : c === l.pick ? ' fq-no' : ' fq-dim';
  const body = run.mode === 'name'
    ? `<span class="fq-cname">${esc(flagName(c, lang))}</span>`
    : `${flagImgHtml(c, l ? flagName(c, lang) : t('fq.flagN', { n: i + 1 }), 'fq-cimg')}${l ? `<span class="fq-cname">${esc(flagName(c, lang))}</span>` : ''}`;
  return `<button type="button" class="fq-choice${cls}" data-pick="${c}"${l ? ' disabled' : ''}><span class="at-key" aria-hidden="true">${i + 1}</span>${body}${tag}</button>`;
}

export function runHtml(run, lang = 'en') {
  const item = run.items[run.i];
  const l = run.last;
  const right = run.got.filter(Boolean).length;
  const prompt = run.mode === 'name'
    ? `<div class="fq-flag">${flagImgHtml(item.c, l ? flagName(item.c, lang) : t('fq.flagAlt'))}</div><p class="fq-ask">${esc(t('fq.askName'))}</p>`
    : `<p class="fq-ask">${esc(t('fq.askFind'))}</p><p class="mm-q fq-name">${esc(flagName(item.c, lang))}</p>`;
  const after = !l ? '' : `
        <p class="mm-verdict ${l.ok ? 'mm-ok' : 'mm-no'}"><span aria-hidden="true">${l.ok ? '&#10003;' : '&#10007;'}</span> ${esc(l.ok ? t('fq.right', { name: flagName(item.c, lang) }) : t('fq.wrong', { pick: flagName(l.pick, lang), name: flagName(item.c, lang) }))}</p>
        <button type="button" class="mm-btn mm-btn-gold fq-next" data-act="next" id="fq-next">${esc(t(run.i + 1 >= run.items.length ? 'fq.finish' : 'fq.next'))}</button>
        ${meaningHtml(item.c)}
        ${reportQuestionHtml({ _storageKey: `flags--${run.mode}`, id: item.c })}`;
  return `
      <div class="mm-run fq-run fq-${run.mode}${l ? ' fq-done' : ''}">
        <div class="mm-hud"><span>${esc(t(`fq.mode.${run.mode}`))} · ${esc(t(`fq.region.${run.region}`))}</span><span>${esc(t('fq.of', { n: run.i + 1, total: run.items.length }))} · ${esc(t('fq.rightSoFar', { n: right }))}</span></div>
        <p class="mm-squares mm-dots" aria-hidden="true">${run.items.map((_, i) => `<span class="${i < run.got.length ? (run.got[i] ? 'mm-sq-r' : 'mm-sq-w') : i === run.i ? 'mm-sq-now' : ''}"></span>`).join('')}</p>
        ${prompt}
        <div class="fq-choices">${item.ch.map((c, i) => choiceHtml(run, item, c, i, lang)).join('')}</div>
        <div class="mm-after fq-after" id="fq-after" aria-live="polite">${after}</div>
      </div>`;
}
