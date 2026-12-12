// Which test form to load: ?form=<slug> for a future second form, otherwise test-1.
export function getForm() {
  const f = new URLSearchParams(location.search).get('form');
  return f && /^[a-z0-9-]+$/.test(f) ? f : 'test-1';
}
