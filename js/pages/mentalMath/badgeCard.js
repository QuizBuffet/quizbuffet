// Draws the card of an earned badge on a 1080 x 1080 canvas (owner 2026-12-30: a pretty card to
// download, with the badge, what it is for and the QuizBuffet name): the site name and the game at
// the top, the gold medal with its mark, the badge name, how it is earned, the day it was earned
// and the page address. The hub's fixed colours and fonts. Returns the canvas.
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { badgeMark } from './badgeMark.js';
import { wrapLines } from './wrapLines.js';

const S = 1080;
const SERIF = "'Libre Baskerville', Georgia, serif";
const SANS = 'Inter, system-ui, sans-serif';

export function badgeCard(id, day) {
  const cv = document.createElement('canvas');
  cv.width = S; cv.height = S;
  const g = cv.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, S);
  bg.addColorStop(0, '#18204a'); bg.addColorStop(1, '#0c1030');
  g.fillStyle = bg; g.fillRect(0, 0, S, S);
  const glow = g.createRadialGradient(S / 2, 470, 60, S / 2, 470, 520);
  glow.addColorStop(0, 'rgba(235, 212, 142, 0.20)'); glow.addColorStop(1, 'rgba(235, 212, 142, 0)');
  g.fillStyle = glow; g.fillRect(0, 0, S, S);
  // gold frame with a thin line inside it
  g.strokeStyle = '#ebd48e'; g.lineWidth = 10; g.strokeRect(36, 36, S - 72, S - 72);
  g.lineWidth = 2; g.strokeRect(58, 58, S - 116, S - 116);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  // the site and the game
  g.fillStyle = '#ffffff'; g.font = `700 76px ${SERIF}`; g.fillText('QuizBuffet', S / 2, 190);
  g.fillStyle = '#ebd48e'; g.font = `700 30px ${SANS}`;
  g.letterSpacing = '6px';
  g.fillText(`${t('mm.h1')} \u00b7 ${t('mm.h.cardKind')}`.toUpperCase(), S / 2, 248);
  g.letterSpacing = '0px';
  // the medal: a darker edge under a gold disc, the mark in ink
  g.fillStyle = '#a88f3f'; g.beginPath(); g.arc(S / 2, 486, 170, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ebd48e'; g.beginPath(); g.arc(S / 2, 470, 170, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#141a33'; g.lineWidth = 3; g.setLineDash([10, 10]); g.beginPath(); g.arc(S / 2, 470, 146, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
  const mark = badgeMark(id);
  g.fillStyle = '#141a33';
  // the mark is set in the plain font: the serif's old-style 1 reads as a letter l in "x10"
  let size = 124; g.font = `800 ${size}px ${SANS}`;
  while (g.measureText(mark).width > 240 && size > 48) { size -= 6; g.font = `800 ${size}px ${SANS}`; }
  g.textBaseline = 'middle'; g.fillText(mark, S / 2, 476); g.textBaseline = 'alphabetic';
  // the badge name, shrunk to fit one line
  const name = t(`mm.badge.${id}`);
  size = 84; g.font = `700 ${size}px ${SERIF}`;
  while (g.measureText(name).width > S - 200 && size > 44) { size -= 4; g.font = `700 ${size}px ${SERIF}`; }
  g.fillStyle = '#ffffff'; g.fillText(name, S / 2, 760);
  // how it is earned
  g.fillStyle = '#d3daf5'; g.font = `500 36px ${SANS}`;
  let y = 826;
  for (const line of wrapLines(g, t(`mm.badge.${id}.how`), S - 240).slice(0, 2)) { g.fillText(line, S / 2, y); y += 48; }
  // the day and the address
  if (day > 0) {
    const iso = new Date(day * 86400000).toISOString().slice(0, 10);
    g.fillStyle = '#ebd48e'; g.font = `700 32px ${SANS}`;
    g.fillText(t('mm.h.cardDate', { date: fmtDate(`${iso}T12:00:00Z`, 'long', undefined, { timeZone: 'UTC' }) }), S / 2, 940);
  }
  g.fillStyle = '#ffffff'; g.font = `700 32px ${SANS}`; g.fillText('quizbuffet.com/mental-math', S / 2, 996);
  return cv;
}
