// A few confetti pieces around the result medal: decorative static shapes (aria-hidden),
// placed and coloured by CSS (.typ-cf1 to .typ-cf8).
export function confettiHtml() {
  let out = '';
  for (let i = 1; i <= 8; i++) out += `<span class="typ-cf typ-cf${i}"></span>`;
  return `<div class="typ-cfs" aria-hidden="true">${out}</div>`;
}
