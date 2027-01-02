// Phones (under 900px): a lesson never scrolls, so when the words under the board need more room
// the board gives it up. It only ever gets smaller while the same screen of a lesson goes on
// (ctx.g.cut), so it does not jump between steps.
export function fitBoard(ctx) {
  const g = ctx.g, root = ctx.root, stage = root.querySelector('.ch-stage');
  if (!stage || innerWidth >= 900) return;
  // on a reload the stylesheet can arrive after the lesson is drawn: fit once it is there
  if (getComputedStyle(root).position !== 'fixed') { clearTimeout(ctx.fit); ctx.fit = setTimeout(() => ctx.view === 'play' && fitBoard(ctx), 60); return; }
  const screen = `${g.over ? 'end' : g.guide ? g.guide.at : 'play'} ${innerWidth}x${innerHeight}`;
  if (g.cut?.screen !== screen) g.cut = { screen, px: 0 };
  stage.style.height = '';
  const full = stage.offsetHeight;
  if (g.cut.px) stage.style.height = `${Math.max(180, full - g.cut.px)}px`;
  const over = root.scrollHeight - root.clientHeight;
  if (over <= 0) return;
  g.cut.px += over;
  stage.style.height = `${Math.max(180, full - g.cut.px)}px`;
}
