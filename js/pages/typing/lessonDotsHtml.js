// One mark per key lesson over a lesson run: passed ones filled, the current one ringed, the
// rest empty. Decorative (aria-hidden): the line under it says the lesson's place in words.
export function lessonDotsHtml(lessons, done, current) {
  return `<p class="typ-dots" aria-hidden="true">${lessons.map((l, i) => `<span class="typ-dot${i === current ? ' typ-dot-cur' : done[l.id] ? ' typ-dot-done' : ''}"></span>`).join('')}</p>`;
}
