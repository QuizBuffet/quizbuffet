// The library list (data/books/index.json): [{ slug, title, author, year, pages, chars }],
// shortest first. Fetched once per page.
let books = null;

export function loadBooks() {
  if (!books) {
    books = fetch('/data/books/index.json').then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
    books.catch(() => { books = null; });
  }
  return books;
}
