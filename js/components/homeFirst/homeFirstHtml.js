// The home page's first screen (owner notes "new first screen", 2026-12-28): one question, one big
// search box and ten Popular tests tiles, then the numbers row. js/app.js puts it in the home shell
// (through renderHero.js) and build-seo.mjs writes the same output, with the build's counts, into
// index.html between the home-first markers. The page's real h1 (the hidden .seo-h1) is unchanged;
// the big line is a styled paragraph. renderHero.js wires the search and the live tile filter.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { POPULAR_TESTS } from '../../data/popularTests.js';
import { popularTilesHtml } from './popularTilesHtml.js';
import { homeStatsHtml } from './homeStatsHtml.js';

const ICON = '<svg class="hf-icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>';

export function homeFirstHtml({ questions, tests, skills }) {
  const num = n => (n ? fmtNum(n) : '&nbsp;');
  const all = tests ? `<a class="hf-all" href="#all-certs">${t('home.first.seeAll', { count: tests, n: fmtNum(tests) })}<span aria-hidden="true"> ↓</span></a>` : '';
  return `
          <section class="hf" id="home-first" aria-labelledby="hf-title">
            <div class="hf-in">
              <p class="hf-title" id="hf-title">${t('home.first.title')}</p>
              <p class="hf-sub">${t('home.first.sub')}</p>
              <form class="hf-search" id="hero-search-form" role="search">
                <label class="hf-field">${ICON}<input class="hf-input" type="search" id="domain-search" placeholder="${t('home.first.placeholder')}" aria-label="${t('home.first.searchAria')}" autocomplete="off" enterkeyhint="search"></label>
              </form>
              <div class="hf-head"><h2 class="hf-h" id="hf-h">${t('home.first.popular')}</h2>${all}</div>
              <ul class="hf-tiles" id="hf-tiles" aria-labelledby="hf-h">${popularTilesHtml(POPULAR_TESTS.map(x => ({ href: `/${x.slug}/`, name: x.name })))}
              </ul>
              <p class="hf-none" id="hf-none" role="status" hidden>${t('home.first.none')}</p>
            </div>
          </section>
          ${homeStatsHtml({ questions: num(questions), tests: num(tests), skills: num(skills) })}`;
}
