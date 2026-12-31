// The situations around the one on screen, ten at a time, as a row of dots: gold for right, a pink
// ring for missed, a large white ring for the one on screen, faint for the ones to come (the words
// beside it say how far through all of them this is).
const ROW = 10;

export function dotsHtml(run) {
  const at = Math.floor(run.i / ROW) * ROW;
  const dots = run.items.slice(at, at + ROW).map((it, j) => {
    const k = at + j;
    const got = run.got[k];
    const cls = [got == null ? '' : got === it.a ? 'mn-d-r' : 'mn-d-w', k === run.i ? 'mn-d-now' : ''].filter(Boolean).join(' ');
    return `<i${cls ? ` class="${cls}"` : ''}></i>`;
  }).join('');
  return `<span class="mn-dots" aria-hidden="true">${dots}</span>`;
}
