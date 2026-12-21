// Progressive enhancement of the sample-questions card: one question at a time ("1 of 8"), the
// choices become buttons in a 2x2 grid, picking one marks it right or wrong and opens the answer
// and explanation (the same <details> the static page has), then Previous / Next. Every question
// stays in the DOM. The right choice comes from data-key (certStatic.mjs), else the answer line.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function stepSamples(card, cert) {
  const qs = [...card.querySelectorAll('.seo-cq')];
  if (!qs.length) return;
  card.classList.add('cp-cq-on');
  qs.forEach((q, i) => {
    q.querySelector('.seo-cq-dom')?.insertAdjacentHTML('beforeend',
      `<span class="cp-cq-pos">${t('cert.sampleOf', { n: fmtNum(i + 1), total: fmtNum(qs.length) })}</span>`);
    const key = q.dataset.key !== undefined ? +q.dataset.key
      : 'ABCD'.indexOf((/\b([A-D])\./.exec(q.querySelector('.seo-cq-ans strong')?.textContent || '') || [])[1]);
    q.querySelectorAll('.seo-cq-choices li').forEach((li, j) => {
      const m = /^([A-D])\.\s*/.exec(li.textContent);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cp-cq-opt';
      b.innerHTML = `<span class="cp-cq-letter" aria-hidden="true">${m ? m[1] : ''}</span><span class="cp-cq-txt"></span>`;
      b.lastChild.textContent = m ? li.textContent.slice(m[0].length) : li.textContent;
      if (m) b.setAttribute('aria-label', li.textContent);
      b.addEventListener('click', () => check(q, j, key));
      li.replaceChildren(b);
    });
    q.querySelector('.seo-cq-choices')?.insertAdjacentHTML('afterend', `<p class="cp-cq-msg" aria-live="polite">${t('cert.samplePick')}</p>`);
  });
  card.insertAdjacentHTML('beforeend', `<div class="cp-cq-foot">
      <div class="cp-cq-nav"><button type="button" class="cp-cq-btn" data-step="-1">${t('cert.samplePrev')}</button>
      <button type="button" class="cp-cq-btn cp-cq-next" data-step="1">${t('cert.sampleNext')}</button></div>
      <a class="cp-link" href="/${cert.slug}/mix/">${t('cert.sampleMix')} <span aria-hidden="true">→</span></a></div>`);
  let at = 0;
  const show = n => {
    at = (n + qs.length) % qs.length;
    qs.forEach((q, i) => q.classList.toggle('cp-cq-off', i !== at));
  };
  card.querySelectorAll('[data-step]').forEach(b => b.addEventListener('click', () => {
    show(at + +b.dataset.step);
    qs[at].querySelector('.cp-cq-opt:not([disabled]), .cp-cq-opt')?.focus({ preventScroll: true });
  }));
  show(0);
}

function check(q, picked, key) {
  const opts = [...q.querySelectorAll('.cp-cq-opt')];
  if (q.dataset.done) return;
  q.dataset.done = '1';
  opts.forEach((b, j) => {
    b.disabled = true;
    if (j === key) b.classList.add('is-right');
    else if (j === picked) b.classList.add('is-wrong');
  });
  const msg = q.querySelector('.cp-cq-msg');
  if (msg) msg.textContent = picked === key ? t('cert.sampleRight') : t('cert.sampleWrong');
  const ans = q.querySelector('.seo-cq-ans');
  if (ans) ans.open = true;
}
