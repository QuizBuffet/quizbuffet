// An element's atomic weight as shown: the CIAAW abridged value, or [mass number] when the
// element has no standard atomic weight.
export function weightText(el) {
  return el.w || `[${el.m}]`;
}
