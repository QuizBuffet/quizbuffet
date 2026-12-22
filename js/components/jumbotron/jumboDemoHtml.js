// The small moving picture beside each jumbotron slide: plain spans and one inline SVG, drawn and
// animated by the "Home jumbotron" block of css/style.css (still under reduced motion or Pause).
// Decoration only, so it is aria-hidden and carries no words beyond single letters and numbers.
// --i on a piece is its place in a row or ring (the CSS staggers and positions by it).
const BOLT = '<svg class="jbs-bolt" viewBox="0 0 32 32" focusable="false"><circle class="jbs-glow" cx="16" cy="16" r="13"/><path class="jbs-sparks" d="M5 9l3 1.5M4.5 17h3.2M26.5 14h-3M27 22l-3-1.5"/><path class="jbs-strike" d="M18.2 3 8 17.6h7l-1.6 11.4L24 14.2h-7z"/></svg>';
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

const DEMOS = {
  practice: () => `<span class="jbp-card"><span class="jbp-q"><i></i><i></i></span><span class="jbp-as">${rep(4, i => `<span class="jbp-a${i === 2 ? ' ok' : ''}"><b>${'ABCD'[i]}</b><i></i></span>`)}</span><span class="jbp-bar"><i></i></span></span>`,
  flashcards: () => '<span class="jbf-deck"></span><span class="jbf-card"><span class="jbf-face jbf-front">Q</span><span class="jbf-face jbf-back">A</span></span>',
  social: () => `<span class="jbm-ring"><span class="jbm-spin">${rep(4, i => `<span class="jbm-av" style="--i:${i}">${['AN', 'JO', 'MA', 'LI'][i]}</span>`)}</span><span class="jbm-score"><span class="jbm-num"></span><span class="jbm-x">x2</span></span></span>`,
  // One of our own sign drawings (icons/signs/) dropping onto a question card; lazy, so the hidden
  // slide costs nothing until it shows.
  signs: () => `<span class="jbr-card"><span class="jbr-plate"><img src="/icons/signs/w1-2.svg" alt="" width="56" height="56" loading="lazy" decoding="async"></span><span class="jbr-as">${rep(4, i => `<span class="jbp-a${i === 1 ? ' ok' : ''}"><b>${'ABCD'[i]}</b><i></i></span>`)}</span></span>`,
  // The exam code turning over from SY0-701 to SY0-801 on a shield, like a scoreboard number.
  secplus: () => '<span class="jbv-shield"></span><span class="jbv-codes"><span class="jbv-code jbv-old">701</span><span class="jbv-code jbv-new">801</span></span>',
  supercharge: () => `${BOLT}<span class="jbs-mini"><span class="jbs-hearts">${rep(3, i => `<i style="--i:${i}"></i>`)}</span><span class="jbs-wave">${rep(7, i => `<i style="--i:${i}"></i>`)}</span><span class="jbs-tiles">${rep(4, i => `<i style="--i:${i}">${'QUIZ'[i]}</i>`)}</span></span>`,
  daily: () => `<span class="jbd-grid">${rep(10, i => `<i style="--i:${i}"${i === 6 ? ' class="miss"' : ''}></i>`)}</span><span class="jbd-score">9/10</span>`,
  offline: () => '<span class="jbo-phone"><span class="jbo-sig"><i></i><i></i><i></i></span><span class="jbo-bar"><i></i></span><span class="jbo-ok"></span></span>',
  teachers: () => `<span class="jbt-ring">${rep(6, i => `<span class="jbt-kid" style="--i:${i}"></span>`)}<span class="jbt-link"></span></span>`,
};

export function jumboDemoHtml(id) {
  return `<div class="jb-demo jb-demo-${id}" aria-hidden="true">${DEMOS[id] ? DEMOS[id]() : ''}</div>`;
}
