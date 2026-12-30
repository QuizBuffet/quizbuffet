// A dozen small gold and cream squares that pop out around the question card after a right
// answer (CSS only, and only with prefers-reduced-motion: no-preference; hidden otherwise).
export function confettiHtml() {
  const bits = Array.from({ length: 12 }, (_, i) => `<i style="--a:${i * 30}deg"></i>`).join('');
  return `<span class="mg-fx" aria-hidden="true">${bits}</span>`;
}
