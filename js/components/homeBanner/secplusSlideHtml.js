// Inner markup of the Security+ SY0-801 slide of the home banner, in deep indigo. The art
// (aria-hidden decoration, drawn by css/style.css) is two shield outlines with the version codes
// 701 and 801. questions comes from the slide's entry in js/data/homeSlides.js (the bank count).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function secplusSlideHtml(slide = {}) {
  return `
            <span class="hb-art sp-art" aria-hidden="true"><b class="sp-old">701</b><b class="sp-new">801</b></span>
            <span class="hb-kicker sp-kicker">${t('home.banner.secplus.kicker')}</span>
            <strong class="hb-title sp-title">${t('home.banner.secplus.title', { code: '<span class="sp-code" translate="no">SY0-801</span>' })}</strong>
            <span class="hb-sub sp-note">${t('home.banner.secplus.note', { questions: fmtNum(slide.questions || 0) })}</span>
            <span class="hb-cta sp-cta">${t('home.banner.secplus.cta')} <span class="hb-arrow" aria-hidden="true">→</span></span>`;
}
