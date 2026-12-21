// One static sample question (.seo-cq, see certStatic.mjs) as plain text for the Flashcards card
// in Ways to study: its domain name, keyword (data-kw), stem (without the "2." number) and right
// answer (without "B. ").
// Read before stepSamples rewrites the choices, or after: both shapes are handled.
export function sampleFromCq(q) {
  if (!q) return null;
  const stem = q.querySelector('.seo-cq-text')?.cloneNode(true);
  stem?.querySelector('strong')?.remove();
  const key = +(q.dataset.key ?? -1);
  const li = q.querySelectorAll('.seo-cq-choices li')[key];
  const opt = li?.querySelector('.cp-cq-txt')?.textContent ?? li?.textContent.replace(/^[A-D]\.\s*/, '');
  const dom = q.querySelector('.seo-cq-dom a')?.textContent.replace(/^[\d.]+\s+/, '') || '';
  const text = (stem?.textContent || '').trim();
  return text && opt ? { dom, kw: q.dataset.kw || '', text, answer: opt.trim() } : null;
}
