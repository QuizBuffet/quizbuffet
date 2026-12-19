// Retires the keyboard tip for good (first keyboard use or its Hide button).
export function dismissKeyTip() {
  try { localStorage.setItem('qb_keyhint', 'off'); } catch (_) {}
  document.getElementById('key-tip')?.remove();
}
