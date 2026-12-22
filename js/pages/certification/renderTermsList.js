// The plain acronym or key-term list under its match drill, closed by default: the same items,
// in the same order, as the static list build-seo writes into #seo-static. more (optional,
// { href, text }): a link to the test's acronym page, first inside the box.
import { t } from '../../i18n/t.js';

const looksAcronym = s => /^[A-Z][A-Za-z0-9&/+.-]{1,11}$/.test(s) && (s.match(/[A-Z]/g) || []).length >= 2;

export function renderTermsList(mountId, items, summaryKey, allAcronyms, more = null) {
  const el = document.getElementById(mountId);
  const list = (items || []).filter(x => x && x.a && x.d);
  if (!el || !list.length) return;
  const box = document.createElement('details');
  box.className = 'cert-terms';
  const sum = document.createElement('summary');
  sum.textContent = t(summaryKey, { count: list.length });
  const dl = document.createElement('dl');
  dl.className = 'seo-terms';
  for (const x of list) {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    dt.textContent = x.a;
    if (allAcronyms || looksAcronym(x.a)) dt.setAttribute('translate', 'no');
    const dd = document.createElement('dd');
    dd.textContent = x.d;
    row.append(dt, dd);
    dl.append(row);
  }
  box.append(sum);
  if (more) {
    const p = document.createElement('p');
    p.className = 'cert-terms-more';
    const a = document.createElement('a');
    a.href = more.href;
    a.textContent = more.text;
    p.append(a);
    box.append(p);
  }
  box.append(dl);
  el.replaceChildren(box);
}
