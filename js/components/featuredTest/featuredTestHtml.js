// Markup of the home page's featured-test banner (one big link). js/app.js puts it in the home
// shell and build-seo.mjs copies the same output into the static index.html, so the pre-rendered
// and in-app versions never drift. Returns '' when no test is featured (js/data/featuredTest.js).
import { FEATURED_TEST } from '../../data/featuredTest.js';
import { t } from '../../i18n/t.js';

export function featuredTestHtml() {
  if (!FEATURED_TEST) return '';
  const band = FEATURED_TEST.look === 'stars-and-stripes' ? '<span class="usj-band" aria-hidden="true"></span>' : '';
  return `
        <a class="usj" id="featured-test" href="/${FEATURED_TEST.slug}/">
          ${band}
          <span class="usj-body">
            <strong class="usj-title">${t('home.featuredTest.title')}</strong>
            <span class="usj-sub">${t('home.featuredTest.sub')}</span>
            <span class="usj-cta">${t('home.featuredTest.cta')} <span aria-hidden="true">→</span></span>
            <span class="usj-note">${t('home.featuredTest.note')}</span>
          </span>
        </a>`;
}
