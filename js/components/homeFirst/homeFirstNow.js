// The first screen for the SPA home shell, drawn in the same render that swaps the static page out,
// so the band never collapses for a frame (CLS). Numbers: the ones already on the page (index.html
// is pre-rendered with them), else the last counts this tab loaded; renderHero refreshes them.
import { homeFirstHtml } from './homeFirstHtml.js';
import { OTHER_SIDE } from '../../data/otherSide.js';

const onPage = key => Number((document.querySelector(`#hero [data-stat="${key}"]`)?.textContent || '').replace(/\D/g, '')) || 0;
const cached = key => Number(sessionStorage.getItem(key) || 0);

export function homeFirstNow() {
  return homeFirstHtml({
    questions: onPage('questions') || cached('qb_meta_total_questions'),
    tests: onPage('certs') || cached('qb_meta_live_certs'),
    skills: OTHER_SIDE.GAMES.filter(g => g.href).length,
  });
}
