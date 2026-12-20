// The "Sample questions" block that build-seo writes into a cert page's #seo-static
// (scripts/lib/certStatic.mjs): its <h2 id="sample-questions"> and every node after it up to
// the next <h2>. Returns [] when the block is missing or belongs to another cert (after an
// in-app navigation #seo-static is still the landing page's).
export function takeStaticSamples(doc, slug) {
  const h2 = doc.querySelector('#seo-static #sample-questions');
  if (!h2 || !doc.querySelector(`#seo-static .seo-cq[data-qb-q^="${slug}/"]`)) return [];
  const nodes = [h2];
  for (let n = h2.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) nodes.push(n);
  return nodes;
}
