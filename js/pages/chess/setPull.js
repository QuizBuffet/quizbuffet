// Opens one pull tab's drawer (or none) and closes the other. Returns true if one was open.
export function setPull(root, btn = null) {
  let was = false;
  root.querySelectorAll('.ch-tab').forEach(b => {
    was = was || b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(b === btn));
  });
  return was;
}
