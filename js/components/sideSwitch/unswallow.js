// Undoes the black hole (Back from the next page restores this one from the bfcache).
export function unswallow() {
  const html = document.documentElement;
  html.classList.remove('side-bh-out');
  document.querySelectorAll('.bh-hole').forEach(el => el.remove());
}
