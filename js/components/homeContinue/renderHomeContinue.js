// Home "Pick up where you left off" card (#home-continue): the last 1 to 3 tests in progress on
// this device (continueItems) and the study streak (streakHtml). Drawn only when there is
// something to show, right after the jumbotron (else #hero): that spot is below the first screen
// on phones and at the fold on desktop, so it never pushes visible content down (no layout shift).
// Reads localStorage and counts.json only, so it works offline.
import { loadCounts } from '../../data/counts/loadCounts.js';
import { getStudyStreak } from '../../storage/getStudyStreak.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { continueItems } from './continueItems.js';
import { streakHtml } from './streakHtml.js';
import { HOME_CONTINUE_CSS } from './homeContinueCss.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function itemHtml(it) {
  const topic = it.topic ? esc(it.topic) : t('home.allTopics');
  const sub = it.total
    ? t('home.continueAt', { topic, n: fmtNum(Math.min(it.answered + 1, it.total)), total: fmtNum(it.total) })
    : t('home.continueAnswered', { topic, count: it.answered });
  return `<li><a class="hc-go" href="${it.href}"><span class="hc-txt"><span class="hc-name">${t('home.continueTest', { name: esc(it.cert.name) })}</span><span class="hc-sub">${sub}</span></span><span class="hc-arrow" aria-hidden="true">&#8594;</span></a></li>`;
}

export async function renderHomeContinue() {
  const anchor = document.getElementById('home-jumbo') || document.getElementById('hero');
  if (!anchor) return;
  const items = continueItems(await loadCounts());
  const streak = streakHtml(getStudyStreak());
  let el = document.getElementById('home-continue');
  if (!items.length && !streak) { if (el) el.remove(); return; }
  if (!document.getElementById('hc-css')) {
    const s = document.createElement('style');
    s.id = 'hc-css';
    s.textContent = HOME_CONTINUE_CSS;
    document.head.appendChild(s);
  }
  if (!el) {
    el = document.createElement('section');
    el.id = 'home-continue';
    anchor.after(el);
  }
  const head = items.length ? `<h2 id="hc-h">${t('home.continueTitle')}</h2><ul class="hc-list">${items.map(itemHtml).join('')}</ul>` : '';
  el.setAttribute('aria-label', t(items.length ? 'home.continueTitle' : 'streak.title'));
  el.innerHTML = head + streak;
  const share = el.querySelector('[data-hc-share]');
  if (share) share.addEventListener('click', () => trackEvent('share', { method: 'whatsapp', placement: 'streak' }));
}
