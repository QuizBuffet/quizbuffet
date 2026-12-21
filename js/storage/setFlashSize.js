// Remembers the Flashcards round size (see getFlashSize.js).
export function setFlashSize(size) {
  try { localStorage.setItem('qb_flash_size', String(size)); } catch (_) {}
}
