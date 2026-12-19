// The class quiz builder's form: title, the test and filters, random pick, the question list,
// the picked list, time limit and answer mode, and Create.
import { CLASS } from '../../data/classQuiz.js';
import { esc } from '../class/esc.js';
import { t } from '../../i18n/t.js';

export function builderFormHtml(certs, slug) {
  const diffs = ['easy', 'medium', 'medium-hard', 'hard'];
  return `<div class="tch-builder">
    <div class="tch-field"><label for="tch-title">${t('teach.titleLabel')}</label>
      <input id="tch-title" class="tch-input" maxlength="${CLASS.TITLE_MAX}" placeholder="${esc(t('teach.titlePlaceholder'))}"></div>
    <h3 class="tch-step">${t('teach.step1')}</h3>
    <div class="tch-row">
      <label class="tch-field">${t('teach.testLabel')}<select id="tch-test" class="tch-input">${certs.map(c => `<option value="${c.slug}"${c.slug === slug ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
      <label class="tch-field">${t('teach.topicLabel')}<select id="tch-topic" class="tch-input"></select></label>
      <label class="tch-field">${t('teach.diffLabel')}<select id="tch-diff" class="tch-input"><option value="all">${t('teach.diffAll')}</option>${diffs.map(d => `<option value="${d}">${t(`difficulty.${d}`)}</option>`).join('')}</select></label>
    </div>
    <div class="tch-row tch-row-end">
      <label class="tch-field">${t('teach.howMany')}<input id="tch-n" class="tch-input tch-num" type="number" min="1" max="${CLASS.MAX}" value="${CLASS.DEFAULT}"></label>
      <button type="button" class="tch-btn" id="tch-random">${t('teach.addRandom')}</button>
    </div>
    <p class="tch-note" id="tch-count" role="status"></p>
    <ul class="tch-list" id="tch-list"></ul>
    <button type="button" class="tch-btn" id="tch-more" hidden>${t('teach.showMore')}</button>
    <h3 class="tch-step" id="tch-picked-title"></h3>
    <ol class="tch-picked" id="tch-picked"></ol>
    <button type="button" class="tch-btn" id="tch-clear" hidden>${t('teach.clearAll')}</button>
    <h3 class="tch-step">${t('teach.step3')}</h3>
    <div class="tch-row">
      <label class="tch-field">${t('teach.timeLabel')}<select id="tch-time" class="tch-input">${CLASS.MINUTES.map(m => `<option value="${m}">${m ? t('teach.minutes', { count: m }) : t('teach.noTimeLimit')}</option>`).join('')}</select></label>
      <label class="tch-field">${t('teach.modeLabel')}<select id="tch-mode" class="tch-input"><option value="0">${t('teach.modeEach')}</option><option value="1">${t('teach.modeEnd')}</option></select></label>
    </div>
    <button type="button" class="tch-btn tch-main" id="tch-make">${t('teach.create')}</button>
    <p class="tch-err" id="tch-err" role="alert"></p>
    <div id="tch-out"></div>
    <div id="tch-saved"></div>
  </div>`;
}
