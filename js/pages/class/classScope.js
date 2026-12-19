// The cert param for class quiz events: the test's slug, or "mix" when a link mixes tests.
export function classScope(ctx) {
  return ctx.spec.tests.length > 1 ? 'mix' : ctx.spec.tests[0];
}
