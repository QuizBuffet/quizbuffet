import { t } from '../../i18n/t.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// The sign a question shows above its stem (`sign` field, drawn from icons/signs/<id>.svg), on a
// fixed light plate so the sign's own colours read in every theme. The plate's height is fixed in
// CSS (.q-sign, per mode), so showing it never moves anything; the image keeps its shape inside it
// (object-fit). `_sign` ([width, height, alt]) comes from js/loader/attachSigns.js; without it a
// plain alt is used. opts.cls adds a class (the size per place). Empty when the question has no
// sign.
export function signImgHtml(q, opts = {}) {
  if (!q || !q.sign || !/^[a-z0-9-]+$/.test(q.sign)) return '';
  const [w, h, alt] = q._sign || [140, 140, t('sign.alt')];
  return `<div class="q-sign${opts.cls ? ` ${opts.cls}` : ''}"><img src="/icons/signs/${q.sign}.svg" alt="${esc(alt)}" width="${w}" height="${h}" decoding="async"></div>`;
}
