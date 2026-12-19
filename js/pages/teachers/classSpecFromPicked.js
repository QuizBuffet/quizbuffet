// Turns the builder's picked list into a class link spec: tests in order of first use, each
// question as [test index, domain place, id], plus title, time limit and answer mode.
export function classSpecFromPicked(picked, { title, minutes, endOnly }) {
  const tests = [...new Set(picked.map(p => p.slug))];
  return { tests, items: picked.map(p => [tests.indexOf(p.slug), p.di, p.id]), title, minutes, endOnly };
}
