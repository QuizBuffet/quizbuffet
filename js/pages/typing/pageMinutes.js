// Minutes it takes to type `pages` pages of a book at `wpm` words a minute.
import { TYPING } from '../../data/typing.js';

export function pageMinutes(book, pages, wpm) {
  return pages * (book.chars / book.pages) / TYPING.WORD / wpm;
}
