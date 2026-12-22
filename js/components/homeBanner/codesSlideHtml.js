// Inner markup of the Codes and Radio slide of the home banner, an olive field-radio panel. The art
// (aria-hidden decoration, drawn by css/style.css) is a lit frequency readout and a voice waveform.
// tests comes from the slide's entry in js/data/homeSlides.js: { slug: bank count } for the three
// tests the note names. The whole slide is one link (to the first test), so the others are named
// in the note, not linked: a link inside a link is not allowed.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function codesSlideHtml(slide = {}) {
  const n = slug => fmtNum((slide.tests || {})[slug] || 0);
  const wave = '<i></i>'.repeat(7);
  return `
            <span class="hb-art rdo-art" aria-hidden="true"><b class="rdo-lcd">30.250</b><b class="rdo-wave">${wave}</b></span>
            <span class="hb-kicker rdo-kicker">${t('home.banner.codes.kicker')}</span>
            <strong class="hb-title rdo-title">${t('home.banner.codes.title')}</strong>
            <span class="hb-sub rdo-note">${t('home.banner.codes.note', { radio: n('military-radio-basics'), brevity: n('military-brevity-codes'), police: n('police-radio-codes') })}</span>
            <span class="hb-cta rdo-cta">${t('home.banner.codes.cta')} <span class="hb-arrow" aria-hidden="true">→</span></span>`;
}
