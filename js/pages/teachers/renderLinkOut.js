// After Create: the class link with Copy, WhatsApp and "Open as a student", its quiz ID and a QR
// code. Saves the link on this device and sends teacher_link_created (counts only, no title).
import { classLinkUrl } from '../class/classLinkUrl.js';
import { classQuizHash } from '../class/classQuizHash.js';
import { quizIdText } from '../class/quizIdText.js';
import { copyText } from '../daily/copyText.js';
import { saveClassLink } from './saveClassLink.js';
import { classQr } from './classQr.js';
import { esc } from '../class/esc.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { t } from '../../i18n/t.js';

export function renderLinkOut(el, spec) {
  const url = classLinkUrl(spec);
  const id = quizIdText(classQuizHash(spec));
  const title = spec.title || t('teach.untitled');
  const n = spec.items.length;
  const wa = `https://wa.me/?text=${encodeURIComponent(t('teach.waText', { title, count: n, url }))}`;
  el.innerHTML = `<div class="tch-out">
    <h3 class="tch-step">${t('teach.outTitle')}</h3>
    <p>${esc(t('teach.outIntro', { title, id, count: n }))}</p>
    <label class="tch-field" for="tch-url">${t('teach.linkLabel')}</label>
    <input id="tch-url" class="tch-input tch-url" readonly value="${esc(url)}">
    <div class="tch-row">
      <button type="button" class="tch-btn tch-main" id="tch-copy">${t('teach.copyLink')}</button>
      <a class="tch-btn" href="${wa}" target="_blank" rel="noopener">${t('share.whatsapp')}</a>
      <a class="tch-btn" href="${esc(url)}" target="_blank" rel="noopener">${t('teach.openStudent')}</a>
    </div>
    <p class="tch-note" id="tch-copied" role="status"></p>
    <div class="tch-qr" role="img" aria-label="${esc(t('teach.qrAria'))}"></div>
    <p class="tch-note">${t('teach.outNext')}</p>
  </div>`;
  classQr(el.querySelector('.tch-qr'), url);
  el.querySelector('#tch-url').addEventListener('focus', e => e.target.select());
  el.querySelector('#tch-copy').addEventListener('click', async () => {
    el.querySelector('#tch-copied').textContent = (await copyText(url)) ? t('teach.linkCopied') : t('teach.linkCopyFail');
  });
  saveClassLink({ id, title: spec.title, url, n, at: Date.now() });
  trackEvent('teacher_link_created', { cert: spec.tests.length > 1 ? 'mix' : spec.tests[0], n, tests: spec.tests.length, minutes: spec.minutes || 0 });
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
