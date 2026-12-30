// The staff with one note, as inline SVG drawn in code: five lines, the clef (or both staves on
// the grand staff), ledger lines from staffPos, an accidental before the note, the notehead and
// its stem (up below the middle line, down from it). One line space is 10 units, so a step
// (line to space) is 5. The view box is fixed per kind of staff, so the box never changes size.
import { staffPos } from './staffPos.js';
import { pitch } from './pitch.js';
import { clefSvg } from './clefSvg.js';

const X = 150;
const BASE = { treble: 105, bass: 105 };
const GRAND = { treble: 105, bass: 175 };

function lines(base, x1, x2) {
  let out = '';
  for (let i = 0; i < 5; i++) out += `<line x1="${x1}" x2="${x2}" y1="${base - i * 10}" y2="${base - i * 10}"/>`;
  return out;
}

function accidental(acc, cy) {
  const ax = X - 20;
  if (acc > 0) return `<g stroke="currentColor" stroke-linecap="butt"><path d="M${ax - 2.5} ${cy - 12}V${cy + 12}M${ax + 2.5} ${cy - 13}V${cy + 11}" stroke-width="1.4"/><path d="M${ax - 6} ${cy - 2}L${ax + 6} ${cy - 5}M${ax - 6} ${cy + 5}L${ax + 6} ${cy + 2}" stroke-width="3"/></g>`;
  if (acc < 0) return `<g stroke="currentColor" fill="none"><path d="M${ax - 3} ${cy - 17}V${cy + 5}" stroke-width="1.5"/><path d="M${ax - 3} ${cy + 5}C${ax + 6} ${cy + 1} ${ax + 7} ${cy - 6} ${ax - 3} ${cy - 2}" stroke-width="2.2"/></g>`;
  return '';
}

// item: { p: note name, staff: 'treble' | 'bass' }, kind: the step's clef (treble, bass, grand)
export function staffSvg(item, kind, label) {
  const grand = kind === 'grand';
  const bases = grand ? GRAND : BASE;
  const base = bases[item.staff];
  const { s, ledgers } = staffPos(item.p, item.staff);
  const cy = base - s * 5;
  const staves = grand ? ['treble', 'bass'] : [kind];
  const vb = grand ? '0 15 240 200' : '0 20 240 130';
  const up = s < 4;
  const stem = up ? `<line x1="${X + 5.8}" x2="${X + 5.8}" y1="${cy - 1}" y2="${cy - 35}" stroke-width="1.6"/>` : `<line x1="${X - 5.8}" x2="${X - 5.8}" y1="${cy + 1}" y2="${cy + 35}" stroke-width="1.6"/>`;
  const ledger = ledgers.map(l => `<line x1="${X - 12}" x2="${X + 12}" y1="${base - l * 5}" y2="${base - l * 5}"/>`).join('');
  const system = grand ? `<line x1="6" x2="6" y1="${GRAND.treble - 40}" y2="${GRAND.bass}" stroke-width="1.6"/><line x1="234" x2="234" y1="${GRAND.treble - 40}" y2="${GRAND.bass}"/>` : '';
  return `<svg class="pn-staff" viewBox="${vb}" role="img" aria-label="${label}" data-note="${item.p}" data-staff="${item.staff}" data-s="${s}" data-ledgers="${ledgers.length}"><g stroke="currentColor" stroke-width="1.2">${staves.map(st => lines(bases[st], grand ? 6 : 4, grand ? 234 : 236)).join('')}${system}${ledger}${stem}</g>${staves.map(st => clefSvg(st, bases[st])).join('')}${accidental(pitch(item.p).acc, cy)}<ellipse cx="${X}" cy="${cy}" rx="6.6" ry="4.7" transform="rotate(-20 ${X} ${cy})" fill="currentColor"/></svg>`;
}
