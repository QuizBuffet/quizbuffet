// Escapes text for an HTML attribute or text node (category names carry & and ').
export function escAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
