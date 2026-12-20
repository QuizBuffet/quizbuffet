// Shows the cert page's static sample questions (with their Show answer <details>) in the SPA
// view, so visitors and Google's rendered page get the same questions as the static HTML.
// On a direct landing the nodes are moved out of the hidden #seo-static (one copy, same ids);
// after an in-app navigation they are read from this cert's own page.
import { takeStaticSamples } from './takeStaticSamples.js';

export async function renderCertSamples(cert) {
  const el = document.getElementById('cert-samples');
  if (!el) return;
  let nodes = takeStaticSamples(document, cert.slug);
  if (!nodes.length) {
    try {
      const res = await fetch(`/${cert.slug}/`);
      if (res.ok) nodes = takeStaticSamples(new DOMParser().parseFromString(await res.text(), 'text/html'), cert.slug);
    } catch (_) { /* offline or blocked: the section is simply left out */ }
  }
  if (!nodes.length || !el.isConnected) return;
  nodes[0].classList.add('section-title');
  el.replaceChildren(...nodes.map(n => document.adoptNode(n)));
}
