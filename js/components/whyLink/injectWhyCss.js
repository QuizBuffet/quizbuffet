// Styles for the "Why?" link, injected once. Theme tokens only: --link mixed 20% toward --text
// (plain --link is under 4.5:1 in amber light), underlined, 44px tall tap target.
export function injectWhyCss() {
  if (document.getElementById('why-css')) return;
  const style = document.createElement('style');
  style.id = 'why-css';
  style.textContent = `
#explanation .why{margin:10px 0 0;font-size:15px}
#explanation .why-a{display:inline-flex;align-items:center;min-height:44px;color:color-mix(in srgb,var(--link) 80%,var(--text));text-decoration:underline;text-underline-offset:3px}
#explanation .why-a:focus-visible{outline:2px solid var(--text);outline-offset:2px}
#explanation .why + .af{margin-top:4px}`;
  document.head.appendChild(style);
}
