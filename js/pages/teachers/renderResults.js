// "Add up results" on /teachers/: the teacher pastes the messages students sent (or just their
// result codes) and gets a table per quiz, worked out on this device only. The pasted text is
// kept on this device so codes can be added over several days.
import { tallyResults } from './tallyResults.js';
import { resultsHtml } from './resultsHtml.js';
import { t } from '../../i18n/t.js';

export function renderResults(el) {
  let saved = '';
  try { saved = localStorage.getItem('qb_class_paste') || ''; } catch (_) {}
  el.innerHTML = `<div class="tch-builder">
    <label class="tch-field" for="tch-paste">${t('teach.pasteLabel')}</label>
    <textarea id="tch-paste" class="tch-input tch-paste" rows="6" placeholder="${t('teach.pastePlaceholder')}"></textarea>
    <div class="tch-row"><button type="button" class="tch-btn tch-main" id="tch-add">${t('teach.addUp')}</button>
    <button type="button" class="tch-btn" id="tch-wipe">${t('teach.clearPaste')}</button></div>
    <div id="tch-res" aria-live="polite"></div>
  </div>`;
  const box = el.querySelector('#tch-paste');
  const out = el.querySelector('#tch-res');
  box.value = saved;
  const run = () => {
    try { localStorage.setItem('qb_class_paste', box.value); } catch (_) {}
    const { quizzes, bad, found } = tallyResults(box.value);
    out.innerHTML = (found ? '' : `<p class="tch-note">${t('teach.noCodes')}</p>`)
      + quizzes.map(resultsHtml).join('')
      + (bad ? `<p class="tch-note">${t('teach.badCodes', { count: bad })}</p>` : '');
  };
  el.querySelector('#tch-add').addEventListener('click', run);
  el.querySelector('#tch-wipe').addEventListener('click', () => { box.value = ''; out.innerHTML = ''; try { localStorage.removeItem('qb_class_paste'); } catch (_) {} });
  if (saved) run();
}
