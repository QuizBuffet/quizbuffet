// The text of one page of a book, from its chunk file data/books/<slug>/<n>.json
// (TYPING.CHUNK pages each, kept in memory once fetched).
import { TYPING } from '../../data/typing.js';

const chunks = new Map();

export async function loadBookPage(slug, page) {
  const n = Math.floor(page / TYPING.CHUNK);
  const key = `${slug}/${n}`;
  if (!chunks.has(key)) {
    const p = fetch(`/data/books/${key}.json`).then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
    p.catch(() => chunks.delete(key));
    chunks.set(key, p);
  }
  const chunk = await chunks.get(key);
  const text = chunk.pages[page - chunk.from];
  if (typeof text !== 'string') throw new Error('page missing');
  return text;
}
