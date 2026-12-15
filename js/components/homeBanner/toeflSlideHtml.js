// Inner markup of the TOEFL slide of the home banner.
import { t } from '../../i18n/t.js';

export function toeflSlideHtml() {
  return `
            <span class="tf-kicker">${t('home.banner.toefl.kicker')}</span>
            <strong class="hb-title tf-title">${t('home.banner.toefl.title')}</strong>
            <span class="tf-note">${t('home.banner.toefl.note')}</span>
            <span class="hb-cta tf-cta">${t('home.banner.toefl.cta')} <span aria-hidden="true">→</span></span>`;
}
