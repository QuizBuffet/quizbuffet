// Static blocks for the cert landing page (<slug>/index.html), called from buildCertHtml in
// build-seo.mjs: a "Sample questions" set with a Show answer <details> per question (plus the
// matching schema.org Quiz JSON-LD node), and the acronym and concept lists that the SPA only
// shows as match drills. All of it sits inside #seo-static, so it is crawlable and readable
// with JS off, and hidden with the rest of #seo-static once the SPA has drawn the page.
import crypto from 'node:crypto';

const MAX_STEM_CHOICES = 600; // stem plus four choices, characters
const MAX_EXPLAIN = 500;      // explanation of the right answer, characters
const MAX_CODE = 400;
const TERMS_FOLD = 150;       // longer term lists are wrapped in an open <details>

// The sign a question shows (its `sign` field), for the static pages: same markup and plate as the
// SPA's js/components/signImg/signImgHtml.js. signs = js/data/signImages.js's table.
export function staticSignHtml(q, signs, esc) {
  const s = q && q.sign && signs ? signs[q.sign] : null;
  if (!s) return '';
  return `<div class="q-sign"><img src="/icons/signs/${q.sign}.svg" alt="${esc(s[2])}" width="${s[0]}" height="${s[1]}" loading="lazy" decoding="async"></div>`;
}

const hashKey = s => crypto.createHash('sha1').update(s).digest('hex');

const qLen = q => q.text.length + q.answers.reduce((n, a) => n + String(a.text || '').length, 0) + (q.explanations[q.correct] || '').length;

function usable(q) {
  if (!q || !q.text || !Array.isArray(q.answers) || q.answers.length !== 4) return false;
  if (!q.answers.some(a => a.id === q.correct) || q.answers.some(a => a.code)) return false;
  if (q.code && String(q.code).length > MAX_CODE) return false;
  return (q.explanations?.[q.correct] || '').length >= 15;
}

function fits(q) {
  const len = q.text.length + q.answers.reduce((n, a) => n + String(a.text || '').length, 0);
  return len <= MAX_STEM_CHOICES && q.explanations[q.correct].length <= MAX_EXPLAIN;
}

// A domain's candidates: the short ones in hash order; when fewer than 3 are short enough (some
// banks have long scenario answers), topped up with the shortest others to 6, still in hash order.
function domainPool(cert, d, qs, skip) {
  const ok = qs.filter(q => usable(q) && !skip.has(q.id));
  let pool = ok.filter(fits);
  if (pool.length < 3) pool = [...pool, ...ok.filter(q => !fits(q)).sort((a, b) => qLen(a) - qLen(b) || a.id - b.id).slice(0, 6 - pool.length)];
  return pool.map(q => ({ q, h: hashKey(`${cert.slug}/${d.slug}/${q.id}/${q.text}`) }))
    .sort((a, b) => (a.h < b.h ? -1 : a.h > b.h ? 1 : 0));
}

// Deterministic pick: each question's rank is a hash of its cert, domain, id and text, so the set
// only changes when the bank does. `exclude` maps domain slug -> Set of ids the domain page
// already shows. Round-robin over domains (heaviest first), up to 2 per domain, 8 to 10 in all;
// a cert with few domains takes more per domain to reach 8. Within a domain the candidate whose
// difficulty is least represented so far wins, so the set mixes difficulties.
export function pickCertSamples(cert, banks, exclude) {
  const doms = cert.domains
    .map((d, i) => ({ d, i, pool: domainPool(cert, d, banks.get(d.slug) || [], exclude.get(d.slug) || new Set()) }))
    .filter(x => x.pool.length);
  if (!doms.length) return [];
  doms.sort((a, b) => (b.d.weight || 0) - (a.d.weight || 0) || a.i - b.i);
  const target = Math.min(10, Math.max(8, doms.length));
  const perDomain = Math.max(2, Math.ceil(target / doms.length));
  const seen = { easy: 0, medium: 0, 'medium-hard': 0, hard: 0 };
  const taken = new Map(doms.map(x => [x.d.slug, 0]));
  const picked = [];
  for (let round = 0; round < perDomain && picked.length < target; round++) {
    for (const x of doms) {
      if (picked.length >= target) break;
      if (!x.pool.length || taken.get(x.d.slug) >= perDomain) continue;
      let best = 0;
      for (let k = 1; k < x.pool.length; k++) {
        if ((seen[x.pool[k].q.difficulty] ?? 9) < (seen[x.pool[best].q.difficulty] ?? 9)) best = k;
      }
      const [c] = x.pool.splice(best, 1);
      seen[c.q.difficulty] = (seen[c.q.difficulty] || 0) + 1;
      taken.set(x.d.slug, taken.get(x.d.slug) + 1);
      picked.push({ q: c.q, domain: x.d, order: x.i });
    }
  }
  // Show them in exam-domain order, as the domain list does.
  return picked.sort((a, b) => a.order - b.order);
}

export function certSamplesHtml({ cert, samples, T, N, esc, signs }) {
  if (!samples.length) return '';
  const items = samples.map(({ q, domain }, n) => {
    const right = q.answers.find(a => a.id === q.correct);
    const letter = q.correct.toUpperCase();
    const choices = q.answers.map(a => `<li>${a.id.toUpperCase()}. ${esc(a.text)}</li>`).join('');
    const label = esc(domain.number ? `${domain.number} ${domain.name}` : domain.name);
    return `<div class="seo-cq" data-qb-q="${cert.slug}/${domain.slug}/${q.id}" data-key="${q.answers.findIndex(a => a.id === q.correct)}">
        <p class="seo-cq-dom"><a href="/${cert.slug}/${domain.slug}/">${label}</a></p>
        ${staticSignHtml(q, signs, esc)}<p class="seo-cq-text"><strong>${N(n + 1)}.</strong> ${esc(q.text)}</p>
        ${q.code ? `<pre class="seo-cq-code">${esc(q.code)}</pre>` : ''}
        <ul class="seo-cq-choices">${choices}</ul>
        <details class="seo-cq-ans"><summary>${T('seo.cert.showAnswer')}</summary>
          <p><strong>${T('seo.cert.answerIs', { letter, text: esc(right ? right.text : '') })}</strong></p>
          <p>${esc(q.explanations[q.correct])}</p>
        </details>
      </div>`;
  }).join('\n      ');
  return `<h2 id="sample-questions">${T('seo.cert.samplesTitle', { code: esc(cert.code) })}</h2>
      <p>${T('seo.cert.samplesIntro', { count: N(samples.length) })}</p>
      ${items}`;
}

// schema.org Quiz for exactly the questions shown, same text as the page.
export function certSamplesLd({ cert, samples, T, url, inLanguage }) {
  if (!samples.length) return null;
  return {
    '@type': 'Quiz',
    '@id': `${url}#sample-questions`,
    'name': T('seo.cert.samplesTitle', { code: cert.code }),
    'url': `${url}#sample-questions`,
    'inLanguage': inLanguage,
    'about': { '@type': 'Thing', 'name': cert.name },
    'learningResourceType': 'Practice problem',
    'isAccessibleForFree': true,
    'hasPart': samples.map(({ q }) => {
      const answers = q.answers.map((a, i) => ({ '@type': 'Answer', 'position': i, 'text': a.text }));
      const ri = q.answers.findIndex(a => a.id === q.correct);
      return {
        '@type': 'Question',
        'eduQuestionType': 'Multiple choice',
        'learningResourceType': 'Practice problem',
        'text': q.code ? `${q.text}\n${q.code}` : q.text,
        ...(q.sign ? { 'image': `${new URL(url).origin}/icons/signs/${q.sign}.svg` } : {}),
        'suggestedAnswer': answers.filter((_, i) => i !== ri),
        'acceptedAnswer': { ...answers[ri], 'answerExplanation': { '@type': 'Comment', 'text': q.explanations[q.correct] } },
      };
    }),
  };
}

// Acronyms or concepts as a plain <dl>; a very long list sits in an open <details>.
// keep(term) true: the term is an acronym or code, so Chrome Translate leaves it alone.
// limit/moreHtml: show only the first `limit` entries and then `moreHtml` (a link to the full list,
// the acronym page), so the cert page does not repeat a list that has a page of its own.
export function certTermsHtml({ items, title, id, keep = () => false, T, N, esc, limit = 0, moreHtml = '' }) {
  const all = (items || []).filter(x => x && x.a && x.d);
  if (!all.length) return '';
  const list = limit ? all.slice(0, limit) : all;
  const dl = `<dl class="seo-terms">
        ${list.map(x => `<div><dt${keep(x.a) ? ' translate="no"' : ''}>${esc(x.a)}</dt><dd>${esc(x.d)}</dd></div>`).join('\n        ')}
      </dl>`;
  return `<h2 id="${id}">${title}</h2>
      ${list.length > TERMS_FOLD
    ? `<details class="seo-terms-fold" open><summary>${T('seo.cert.termsAll', { count: N(list.length) })}</summary>
      ${dl}
      </details>`
    : dl}${moreHtml ? `
      ${moreHtml}` : ''}`;
}
