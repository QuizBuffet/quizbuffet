// Strip of the top-priority coming-soon certs. Still text since 2026-12-28 (owner's wide screen
// build notes: only the top banner moves by itself); the row scrolls sideways by hand.
const MARQUEE_LIMIT = 10;

export function renderComingSoonMarquee(comingSoon = []) {
  const el = document.getElementById('cs-marquee');
  if (el) el.classList.toggle('is-empty', !comingSoon.length);
  if (!el || !comingSoon.length) {
    if (el) el.innerHTML = '';
    return;
  }

  const items = comingSoon.slice(0, MARQUEE_LIMIT).map((c, i) => `
    <a href="/${c.slug}/" class="cs-marquee-item" title="${c.name} (${c.code})">
      <span class="cs-marquee-rank">#${i + 1}</span>
      <span class="cs-marquee-name">${c.name}</span>
      <span class="cs-marquee-code">${c.code}</span>
    </a>`).join('');

  el.innerHTML = `
    <div class="cs-marquee" aria-label="Coming soon certifications">
      <div class="cs-marquee-label">Coming soon →</div>
      <div class="cs-marquee-track">
        <div class="cs-marquee-row">${items}</div>
      </div>
    </div>`;
}
