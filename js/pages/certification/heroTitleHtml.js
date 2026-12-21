// The cert name for the hero H1, with its last word in italics (the blueprint's look) when the
// name has at least two words and the last one is plain letters (never a code like "(SY0-701)"
// or "Security+"). The text is unchanged; only an <em> is added.
export function heroTitleHtml(name) {
  const m = /^(.+\s)(\p{L}{3,})$/u.exec(name || '');
  return m ? `${m[1]}<em class="cert-hero-it">${m[2]}</em>` : (name || '');
}
