// Undoes the black hole (Back from the next page restores this one from the bfcache): styles
// back on, animations cancelled, the hole and the dark layer removed.
export function unswallow() {
  const html = document.documentElement;
  if (!html.classList.contains('side-bh-out')) return;
  html.classList.remove('side-bh-out');
  for (const sheet of document.styleSheets) sheet.disabled = false;
  html.style.overflow = '';
  document.body.style.pointerEvents = '';
  document.getAnimations().forEach(a => { if (a.id === 'bh') a.cancel(); });
  document.querySelectorAll('.bh-hole, .bh-dark').forEach(el => el.remove());
}
