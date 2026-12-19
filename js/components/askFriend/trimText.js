// Shortens text to at most max characters, cutting at a word when one is close, and marks the
// cut with "...". Whitespace runs collapse to one space.
export function trimText(s, max) {
  const text = String(s ?? '').replace(/\s+/g, ' ').trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 3);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).replace(/[\s,.;:]+$/, '')}...`;
}
