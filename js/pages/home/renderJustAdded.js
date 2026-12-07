// "Just added" list on the home page: live certs whose `added` date (the day the cert went
// live, set in its js/data/certifications/<slug>.js) falls within the last 60 days. Hidden
// when nothing qualifies. build-seo.mjs pre-renders the same block into index.html; this
// re-renders it against today's date so a stale build never shows an expired entry.
const WINDOW_DAYS = 60;

export function renderJustAdded(certs) {
  const el = document.getElementById('just-added');
  if (!el) return;
  const cutoff = Date.now() - WINDOW_DAYS * 86400000;
  const recent = certs
    .filter(c => c.added && Date.parse(`${c.added}T00:00:00Z`) >= cutoff)
    .sort((a, b) => b.added.localeCompare(a.added));
  if (!recent.length) { el.innerHTML = ''; return; }
  const items = recent.map(c => `<li><a href="/${c.slug}/">${c.name} practice test</a></li>`).join('');
  el.innerHTML = `<section class="home-cat"><h2 class="section-title">Just added</h2><ul class="home-cert-links">${items}</ul></section>`;
}
