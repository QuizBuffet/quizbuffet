// The first beat of every side switch: every stylesheet off, so the page shows as plain HTML.
// unswallow.js turns them back on.
export function stripStyles() {
  const html = document.documentElement;
  html.classList.add('side-bh-out');
  for (const sheet of document.styleSheets) sheet.disabled = true;
  html.style.overflow = 'hidden';
  document.body.style.pointerEvents = 'none';
}
