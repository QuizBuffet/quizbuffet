// Seconds per question on the real exam, from a cert's build-time `exam` object (owner plan #11),
// or undefined when the exam gives no single clean pace: minutes missing or not a plain number,
// or a question count that is not one number or range (sections timed apart such as IELTS or the
// FAA A&P, item mixes such as the CPA's MCQs + TBSs). Ranges use the larger count ("40-60" = 60,
// "85 to 150" = 150), the tighter pace; anything in parentheses is ignored ("65 (50 scored +
// 15 unscored)" = 65). Read only by scripts/build-certs.mjs, which writes it as `pace`.
export function examPace(exam) {
  if (!exam || typeof exam.minutes !== 'number' || exam.minutes <= 0) return undefined;
  let n = exam.questions;
  if (typeof n === 'string') {
    const s = n.replace(/\([^)]*\)/g, '').trim();
    const m = s.match(/^(?:up to\s+)?~?\s*(\d+)(?:\s*(?:-|to|à|a)\s*(\d+))?(?:\s+(?:questions?|items?|preguntas?))?\.?$/i);
    n = m ? Number(m[2] || m[1]) : NaN;
  }
  if (typeof n !== 'number' || !(n > 0)) return undefined;
  return Math.round((exam.minutes * 60) / n);
}
