// Reads the Supercharge preference { open, unlockedAll } from localStorage (qb_supercharge).
// A visitor with no stored choice who already set a session size or difficulty is a power
// user from before Supercharge existed: the panel starts open so those pickers stay in view.
export function getSupercharge() {
  try {
    const raw = localStorage.getItem('qb_supercharge');
    if (raw) {
      const d = JSON.parse(raw);
      return { open: !!d.open, unlockedAll: !!d.unlockedAll };
    }
    const tuned = localStorage.getItem('qb_session_size') || localStorage.getItem('qb_difficulty');
    return { open: !!tuned, unlockedAll: false };
  } catch (_) {
    return { open: false, unlockedAll: false };
  }
}
