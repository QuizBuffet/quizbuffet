// Adds the "Embed this quiz" styles to the page once.
import { EMBED_CSS } from './embedCss.js';

export function injectEmbedCss() {
  if (document.getElementById('qb-emb-css')) return;
  const s = document.createElement('style');
  s.id = 'qb-emb-css';
  s.textContent = EMBED_CSS;
  document.head.appendChild(s);
}
