// Embed tile art: a dark code box with the real start of this test's embed code (the iframe that
// embedCode.js writes), cut with an ellipsis. Decorative.
import { wsEsc } from './wsEsc.js';

export function wsArtEmbed(cert) {
  const lines = ['<iframe src="https://', '  quizbuffet.com/embed/', `  ${cert.slug}/" ...`];
  return `<span class="ws-art ws-art-embed" aria-hidden="true"><span class="ws-code"><span class="ws-code-dots"><i></i><i></i><i></i></span>${lines.map(l => `<code>${wsEsc(l)}</code>`).join('')}</span></span>`;
}
