// A problem's expression as the worked line shown after an answer: "13 − (2 + 3) = 8", with the
// math signs × ÷ − (U+2212 is the minus sign, not a dash).
import { evalExpr } from './evalExpr.js';

export function exprText(x) {
  const pretty = String(x).replace(/\s+/g, '').replace(/([+\-*/])/g, ' $1 ')
    .replace(/\*/g, '\u00d7').replace(/\//g, '\u00f7').replace(/ - /g, ' \u2212 ')
    .replace(/\( \u2212 /g, '(\u2212').trim().replace(/^\u2212 /, '\u2212');
  const v = evalExpr(x);
  return `${pretty} = ${v < 0 ? '\u2212' : ''}${Math.abs(v).toLocaleString('en-US')}`;
}
