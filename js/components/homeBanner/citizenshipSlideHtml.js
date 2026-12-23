// Inner markup of the Citizenship slide of the home banner, a burgundy passport cover. The art
// (aria-hidden decoration, drawn by css/style.css) is a closed passport (left) and a round ink
// stamp (right). tests comes from the slide's entry in js/data/homeSlides.js: { slug: bank count }
// for the five tests the note names. The whole slide is one link (to the U.S. test), so the others
// are named in the note, not linked: a link inside a link is not allowed.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function citizenshipSlideHtml(slide = {}) {
  const n = slug => fmtNum((slide.tests || {})[slug] || 0);
  return `
            <span class="hb-art ctz-art" aria-hidden="true"><b class="ctz-book"></b><b class="ctz-stamp"></b></span>
            <span class="hb-kicker ctz-kicker">${t('home.banner.citizenship.kicker')}</span>
            <strong class="hb-title ctz-title">${t('home.banner.citizenship.title')}</strong>
            <span class="hb-sub ctz-note">${t('home.banner.citizenship.note', { us: n('us-citizenship-test'), ca: n('canadian-citizenship-test'), au: n('australian-citizenship-test'), fr: n('examen-civique-france'), de: n('einbuergerungstest') })}</span>
            <span class="hb-cta ctz-cta">${t('home.banner.citizenship.cta')} <span class="hb-arrow" aria-hidden="true">→</span></span>`;
}
