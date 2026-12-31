// Where this browser's lap stands: situations seen, right ones, and whether there are any left. The
// right ones are counted as they come (store.lap.ok), so the start page needs no situations file.
export function lapStats(store, total) {
  const seen = store.lap?.got?.length || 0;
  return { seen, right: store.lap?.ok || 0, left: Math.max(0, total - seen) };
}
