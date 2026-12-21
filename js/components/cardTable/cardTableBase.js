// The "card table" look shared by Flashcards (flashCss.js) and Make it social (partyTableCss.js):
// the fixed colour tokens (--ft-*) and the deep navy table with its soft static colour glows
// (radial gradients, never animated). Both games put this inside their own .game-screen rule, so
// they look the same in every colour theme, light and dark. A documented fixed-colour exception
// (see CLAUDE.md, Flashcards and Make it social).
export const CARD_TABLE_BASE = `--ft-ink: #1c2947; --ft-mut: #565b68; --ft-cream: #fbf6ea; --ft-rule: #ddd1b6; --ft-text: #fff; --ft-soft: #c9d3e8; --ft-pill: #121f3e; --ft-or: #f3a265; --ft-peri: #6d86d6; --ft-dot: #ecd56e; --ft-yel: #f2d55c; --ft-ind: #3d55a6; --ft-green: #2b7347;
  color-scheme: dark; color: var(--ft-text); background-color: #182a55;
  background-image: radial-gradient(38vmax 30vmax at 8% 12%, rgba(98, 132, 205, 0.42), transparent 70%), radial-gradient(30vmax 26vmax at 96% 10%, rgba(84, 160, 190, 0.32), transparent 70%), radial-gradient(30vmax 24vmax at 90% 95%, rgba(86, 160, 140, 0.3), transparent 70%), radial-gradient(28vmax 22vmax at 6% 98%, rgba(190, 168, 90, 0.26), transparent 70%), linear-gradient(170deg, #23396b, #14224a 75%);`;
