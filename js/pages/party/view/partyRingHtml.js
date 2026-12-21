// The question clock as a ring (online only): the seconds left in the middle, the ring running
// down with them. partyClock ticks it (--p is the share of time left, .party-hurry for the last
// five seconds). Decorative for screen readers: the question has no spoken countdown.
export function partyRingHtml(total) {
  return `<div class="party-clock pt-ring" data-style="ring" data-total="${total}" aria-hidden="true">
    <svg viewBox="0 0 44 44" focusable="false"><circle class="pt-ring-bg" cx="22" cy="22" r="19"/><circle class="pt-ring-p" cx="22" cy="22" r="19" pathLength="100"/></svg>
    <span class="pt-ring-n"></span></div>`;
}
