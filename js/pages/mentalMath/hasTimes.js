// Is there a times or a divide anywhere in this expression tree? A sum with one on each side is worked
// left to right, in the order the question gives its parts (peaches, then pears, then chestnuts).
export const hasTimes = t => !!t && t.n === undefined && ('*/'.includes(t.op || '?') || hasTimes(t.l) || hasTimes(t.r));
