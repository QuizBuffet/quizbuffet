// Acronym page (/<slug>/acronyms/, scripts/build-acronym-pages.mjs): the list is complete static
// HTML; this adds the filter box, the "Hide meanings" self-test and the match game. Loaded only here.
import { loadLang } from '../../i18n/loadLang.js';
import { setLang } from '../../i18n/setLang.js';
import { foldText } from './foldText.js';
import { filterAcronyms } from './filterAcronyms.js';
import { bindHideMeanings } from './bindHideMeanings.js';
import { mountAcroGame } from './mountAcroGame.js';

async function initAcronymPage() {
  const page = document.querySelector('.acro-page');
  const list = document.getElementById('acro-list');
  if (!page || !list) return;
  const lang = page.dataset.lang || 'en';
  if (lang !== 'en' && await loadLang(lang)) setLang(lang, (document.documentElement.lang.split('-')[1] || ''));
  const rows = [...list.querySelectorAll('dl > div')].map(el => ({
    el, a: el.querySelector('dt').textContent, d: el.querySelector('dd').textContent,
  }));
  rows.forEach(r => { r.text = foldText(`${r.a} ${r.d}`); });
  const input = document.getElementById('acro-q');
  const hide = document.getElementById('acro-hide');
  input.disabled = false;
  hide.disabled = false;
  input.addEventListener('input', () => filterAcronyms(rows, input.value));
  if (input.value) filterAcronyms(rows, input.value);
  bindHideMeanings(hide, list);
  mountAcroGame(document.getElementById('acro-game'), rows.map(r => ({ a: r.a, d: r.d })));
}

initAcronymPage();
