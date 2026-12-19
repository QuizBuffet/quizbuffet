// Reads a class link's query (see classLinkUrl.js) into { tests, items: [[testIndex, domain, id]],
// title, minutes, endOnly }. Bad or repeated items are dropped, never guessed.
import { CLASS } from '../../data/classQuiz.js';

export function parseClassLink(search) {
  const p = new URLSearchParams(search);
  const tests = (p.get('t') || '').split(',').map(s => s.trim()).filter(s => /^[a-z0-9-]+$/.test(s)).slice(0, 10);
  const items = [];
  const seen = new Set();
  for (const raw of (p.get('q') || '').split(',')) {
    const parts = raw.trim().split('.');
    if (parts.length < 2 || parts.length > 3 || parts.some(x => !/^\d+$/.test(x))) continue;
    const n = parts.map(Number);
    const item = n.length === 3 ? [n[0] - 1, n[1], n[2]] : [0, n[0], n[1]];
    if (item[0] < 0 || item[0] >= tests.length || item[1] < 1 || seen.has(item.join('.'))) continue;
    seen.add(item.join('.'));
    items.push(item);
  }
  const m = parseInt(p.get('m'), 10);
  return {
    tests,
    items: items.slice(0, CLASS.MAX),
    title: (p.get('n') || '').trim().slice(0, CLASS.TITLE_MAX),
    minutes: m > 0 && m <= 180 ? m : 0,
    endOnly: p.get('e') === '1',
  };
}
