// Asks the browser which layout the physical keyboard has (Keyboard API, Chromium only) and
// resolves 'azerty' when the key in the Q place types "a", else ''. Never throws.
export async function detectKb() {
  try {
    const map = await navigator.keyboard.getLayoutMap();
    return map.get('KeyQ') === 'a' ? 'azerty' : '';
  } catch (_) {
    return '';
  }
}
