// The named levels of an endless Start round, in order: the 72-level ladder of the owner's review of
// 2026-12-30 ("Mental Math feedback report" 3): one new idea a level, one times table a level, dividing in the
// same order, a mixed level at the end of each stage, no big numbers before 67. Each row is [id, sample
// text, sample expression, numbers]: id names the level (mm.lvn.<id>) and its problems (genLevel.js).
// Level 72 is everything mixed, and so is every level after it, for ever: the numbers keep growing and there
// is no last level. Players' saved levels are places in this list, so never reorder it.
const x = n => ['x', `${n} \u00d7 7`, `${n}*7`, [n]], d = (...n) => ['d', `${n[0] * 6} \u00f7 ${n[0]}`, `${n[0] * 6}/${n[0]}`, n];

export const LADDER = [
  // 1 to 10, small plus and minus
  ['to5', '2 + 3', '2+3'], ['to10', '4 + 3', '4+3'], ['doubles', '6 + 6', '6+6'], ['pairs', '10 \u2212 7', '10-7'], ['to20', '8 + 5', '8+5'],
  ['three', '2 + 4 + 1', '2+4+1'], ['less10', '9 \u2212 4', '9-4'], ['from10', '10 \u2212 3', '10-3'], ['less20', '17 \u2212 9', '17-9'], ['mixSmall', '9 + 6 \u2212 4', '9+6-4'],
  // 11 to 20, two digits
  ['onTen', '30 + 7', '30+7'], ['noCarry', '23 + 4', '23+4'], ['carry', '29 + 3', '29+3'], ['tens', '40 + 30', '40+30'], ['two', '34 + 25', '34+25'],
  ['twoCarry', '37 + 25', '37+25'], ['lessTwo', '68 \u2212 25', '68-25'], ['borrow', '52 \u2212 28', '52-28'], ['row', '35 + 17 \u2212 6', '35+17-6'], ['mixTwo', '46 + 38', '46+38'],
  // 21 to 32, times
  x(2), x(10), x(5), x(11), x(3), x(4), x(9), x(6), x(7), x(8), x(12), ['table', '9 \u00d7 8', '9*8'],
  // 33 to 42, divide
  d(2), d(10), d(5), d(3, 11), d(4), d(9), d(6, 7), d(8, 12), ['divideAll', '63 \u00f7 7', '63/7'], ['twoSteps', '6 \u00d7 4 + 7', '6*4+7'],
  // 43 to 54, fractions
  ['halves', '1/2 of 18', '18/2'], ['quarters', '1/4 of 20', '20/4'], ['thirds', '1/3 of 24', '24/3'], ['fifths', '1/5 of 30', '30/5'], ['ninths', '1/9 of 45', '45/9'],
  ['parts', '2/3 of 24', '24/3*2'], ['partsMore', '5/6 of 42', '42/6*5'], ['inWhole', '9 \u00f7 1/3', '9*3'], ['wholeOne', '7 \u00f7 1/6', '7*6'], ['whole', '12 \u00f7 2/3', '12/2*3'],
  ['halfMore', '1/2 of 24 + 1/4 of 24', '24/2+24/4'], ['mixParts', '3/4 of 28', '28/4*3'],
  // 55 to 60, money and measures
  ['coins', '3 \u00d7 10 + 4', '3*10+4'], ['change', '100 \u2212 65', '100-65'], ['length', '3 \u00d7 12 + 5', '3*12+5'], ['weight', '6 \u00d7 4 + 3', '6*4+3'], ['time', '2 \u00d7 60 + 15', '2*60+15'], ['mixUnits', '35 \u00f7 7', '35/7'],
  // 61 to 66, percent
  ['pctHalf', '25% \u00d7 80', '80/4'], ['pctTenth', '20% \u00d7 60', '60/5'], ['pctMore', '15% \u00d7 80', '80/20*3'], ['gain', '60 + 20% \u00d7 60', '60+60/5'], ['interest', '3 \u00d7 5% \u00d7 200', '3*5*(200/100)'], ['mixPct', '40% \u00d7 50', '50/5*2'],
  // 67 to 71, bigger numbers
  ['bigPlus', '345 + 278', '345+278'], ['bigMinus', '345 \u2212 278', '345-278'], ['bigTimes', '7 \u00d7 38', '7*38'], ['bigDivide', '264 \u00f7 8', '264/8'], ['bigParts', '7/8 \u00d7 264', '264/8*7'],
];
// optional, outside the book, never in the way of the levels
export const BONUS = ['negatives', 'roots', 'circles'];
