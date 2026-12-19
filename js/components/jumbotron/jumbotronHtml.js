// Markup of the home jumbotron, the scoreboard-style screen under the hero that shows each way to
// study (js/data/jumboSlides.js) with a button that starts it. js/app.js puts it in the home shell
// and build-seo.mjs writes the same output (with the live counts) into the static index.html
// between the home-jumbo markers, so the pre-rendered and in-app versions never drift.
// Without JS the slides sit side by side in a scroll-snap track (swipe or Tab to reach them) and the
// tab row and Pause stay invisible; initJumbotron.js turns it into real tabs that rotate.
import { JUMBO_SLIDES, JUMBO_TEST_NAME } from '../../data/jumboSlides.js';
import { t } from '../../i18n/t.js';
import { jumboDemoHtml } from './jumboDemoHtml.js';
import { jumboTickerHtml } from './jumboTickerHtml.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cached = key => (typeof sessionStorage === 'undefined' ? 0 : Number(sessionStorage.getItem(key) || 0));

export function jumbotronHtml({ total = cached('qb_meta_total_questions'), tests = cached('qb_meta_live_certs') } = {}) {
  const tabs = JUMBO_SLIDES.map(s => `
            <button type="button" class="jb-tab" id="jb-tab-${s.id}" data-slide="${s.id}">${esc(t(`jumbo.${s.id}.tab`))}<span class="jb-timer" aria-hidden="true"></span></button>`).join('');
  const slides = JUMBO_SLIDES.map((s, i) => {
    const links = s.links.map((l, n) => `<a class="${n ? 'jb-alt' : 'jb-cta'}" href="${l.href}" data-mode="${l.mode}">${esc(t(l.label, { test: JUMBO_TEST_NAME }))}${n ? '' : '<span class="jb-arrow" aria-hidden="true">→</span>'}</a>`).join('');
    const pick = s.pick ? `<a class="jb-pick" href="#cert-list" data-mode="pick">${esc(t('jumbo.pick'))}</a>` : '';
    return `
          <div class="jb-slide jb-s-${s.id}" id="jb-${s.id}">
            <div class="jb-copy">
              <span class="jb-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
              <h3 class="jb-title">${esc(t(`jumbo.${s.id}.title`))}</h3>
              <p class="jb-line">${esc(t(`jumbo.${s.id}.line`))}</p>
              <p class="jb-go">${links}${pick}</p>
            </div>
            ${jumboDemoHtml(s.id)}
          </div>`;
  }).join('');
  return `
        <section class="jb" id="home-jumbo" aria-labelledby="jb-h">
          <div class="jb-in">
          <div class="jb-head">
            <h2 class="jb-h" id="jb-h"><span class="jb-led" aria-hidden="true"></span>${esc(t('jumbo.title'))}</h2>
            <button type="button" class="jb-pause"><span class="jb-pause-ico" aria-hidden="true"></span><span class="jb-pause-txt">${esc(t('jumbo.pause'))}</span></button>
          </div>
          <div class="jb-tabs">${tabs}
          </div>
          <div class="jb-track">${slides}
          </div>
          <div class="jb-ticker">${jumboTickerHtml(total, tests)}</div>
          </div>
        </section>`;
}
