// Markup for the seasonal New Year banner. Numbers are filled by tickNewYear.
export function newYearHtml(year) {
  const unit = (key, label) =>
    `<div class="ny-unit"><span class="ny-num" data-ny="${key}">00</span><span class="ny-lbl">${label}</span></div>`;
  const sep = '<span class="ny-sep" aria-hidden="true">:</span>';
  const lights = `<div class="xmas-lights ny-lights" aria-hidden="true">${'<i></i>'.repeat(18)}</div>`;
  return `
    ${lights}
    <p class="ny-kicker" data-ny="kicker">From all of us at QuizBuffet</p>
    <p class="ny-title">Happy New Year!</p>
    <div class="ny-clock" data-ny="clock">
      ${unit('d', 'days')}${sep}${unit('h', 'hours')}${sep}${unit('m', 'minutes')}${sep}${unit('s', 'seconds')}
    </div>
    <p class="ny-note" data-ny="note">until ${year}. Make it the year you pass.</p>`;
}
