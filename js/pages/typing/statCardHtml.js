// One stat card of the result screen: a label, a big number with its unit, and an optional
// chip under it that compares it with before (`up` gives the chip the good-news look; the
// chip's words say it too).
export function statCardHtml({ label, value, unit, chip = '', up = false }) {
  return `<div class="typ-st">
      <p class="typ-st-k">${label}</p>
      <p class="typ-st-v"><strong class="typ-st-n">${value}</strong> <span class="typ-st-u">${unit}</span></p>${chip ? `
      <p class="typ-chip${up ? ' typ-chip-up' : ''}">${chip}</p>` : ''}
    </div>`;
}
