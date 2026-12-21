// Cards a Flashcards round deals, as chosen on the start screen: localStorage qb_flash_size =
// 10, 20, 30, 50 or "all" (kept through the 90-day reset, every qb_flash_ key is). Default
// FLASH.SESSION (20).
import { FLASH } from '../data/flashcards.js';

const OK = ['10', '20', '30', '50', 'all'];

export function getFlashSize() {
  let v = null;
  try { v = localStorage.getItem('qb_flash_size'); } catch (_) {}
  return !OK.includes(v) ? FLASH.SESSION : v === 'all' ? 'all' : Number(v);
}
