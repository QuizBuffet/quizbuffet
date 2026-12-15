// Inner markup of the TOEFL slide of the home banner. tf-art (decoration) is drawn by css/style.css.
import { t } from '../../i18n/t.js';

export function toeflSlideHtml() {
  return `
            <span class="hb-art tf-art" aria-hidden="true"></span>
            <span class="hb-kicker tf-kicker">${t('home.banner.toefl.kicker')}</span>
            <strong class="hb-title tf-title">${t('home.banner.toefl.title')}</strong>
            <span class="hb-sub tf-note">${t('home.banner.toefl.note')}</span>
            <span class="hb-cta tf-cta">${t('home.banner.toefl.cta')} <span class="hb-arrow" aria-hidden="true">→</span></span>`;
}
