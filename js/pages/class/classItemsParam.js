// The q= value of a class link: "domain.id" per question (domain = its 1-based place in the test's
// domain list), or "test.domain.id" when the quiz mixes tests (test = 1-based place in t=).
export function classItemsParam(spec) {
  const multi = spec.tests.length > 1;
  return spec.items.map(([ti, di, id]) => `${multi ? `${ti + 1}.` : ''}${di}.${id}`).join(',');
}
