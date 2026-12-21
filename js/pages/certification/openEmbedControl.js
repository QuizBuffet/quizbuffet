// Opens the "Embed this quiz" control (#cert-embed's <details>) and scrolls it into view: used by
// the Embed tile in Ways to study and the link in the "After this, try these" header.
export function openEmbedControl() {
  const d = document.querySelector('#cert-embed details');
  if (!d) return;
  d.open = true;
  d.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  d.querySelector('summary')?.focus({ preventScroll: true });
}
