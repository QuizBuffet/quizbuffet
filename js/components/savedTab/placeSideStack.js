// Stacks the two left-edge tabs: with both shown, the Roadmaps label moves up and the Saved
// courses label moves down from the strip's centre by half of the other's height plus GAP, so
// they sit one under the other with GAP between them, centred together in the strip that ends
// 76px above the bottom search bar. offsetHeight ignores the label's rotation and reads the
// vertical text's length, so any language fits. With only one shown, it stays centred.
const GAP = 10;

export function placeSideStack() {
  const html = document.documentElement;
  const saved = document.getElementById('saved-tab');
  const road = document.getElementById('roadmap-tab');
  const both = !!saved && !saved.hidden && !!road && !road.hidden;
  html.classList.toggle('svt-on', both);
  if (!saved) return;
  if (!both) { saved.style.setProperty('--svt-dy', '0px'); return; }
  const rh = road.querySelector('.rmt-label')?.offsetHeight || 0;
  const sh = saved.querySelector('.svt-label')?.offsetHeight || 0;
  html.style.setProperty('--rmt-dy', `${-(GAP + sh) / 2}px`);
  saved.style.setProperty('--svt-dy', `${(GAP + rh) / 2}px`);
}
