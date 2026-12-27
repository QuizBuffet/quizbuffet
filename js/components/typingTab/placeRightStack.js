// Stacks the two right-edge tabs: with both shown, the "More from us" label moves up and the
// Typing label moves down from the strip's centre by half of the other's height plus GAP, so
// they sit one under the other, centred together. offsetHeight reads the vertical text's
// length, so any language fits. With one hidden, the other stays centred.
const GAP = 10;

export function placeRightStack() {
  const html = document.documentElement;
  const typing = document.getElementById('typing-tab');
  const promo = document.getElementById('promo-tab');
  const both = !!typing && !typing.hidden && !!promo && !promo.hidden;
  html.classList.toggle('typt-on', both);
  const th = both ? typing.querySelector('.typt-label')?.offsetHeight || 0 : 0;
  const ph = both ? promo.querySelector('.promo-label')?.offsetHeight || 0 : 0;
  html.style.setProperty('--promo-dy', both ? `${-(GAP + th) / 2}px` : '0px');
  html.style.setProperty('--typt-dy', both ? `${(GAP + ph) / 2}px` : '0px');
}
