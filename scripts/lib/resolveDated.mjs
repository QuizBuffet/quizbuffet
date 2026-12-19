// Dated changes: a fact with a known change date is written once as
//   { now: '$200', on: '2027-02-01', then: '$350' }
// (optionally old: ['$200'], short strings that must be gone from the scope once `on` has passed,
// checked by scripts/audit.mjs). Every build script resolves cert metadata and data/versus.json
// through resolveDated() against the build date, so a build on or after `on` renders `then` with no
// hand edit. `then` may itself be a dated value (a second change later). Inside an array, a dated
// element that resolves to null is dropped (a FAQ item or step that only applies until the date).
// The build date is today in UTC, or QB_BUILD_DATE=YYYY-MM-DD to preview another day.

const ISO = /^\d{4}-\d{2}-\d{2}$/;
const KEYS = new Set(['now', 'on', 'then', 'old']);

export function buildDate() {
  const d = process.env.QB_BUILD_DATE;
  if (d) {
    if (!ISO.test(d)) throw new Error(`QB_BUILD_DATE must be YYYY-MM-DD, got ${d}`);
    return d;
  }
  return new Date().toISOString().slice(0, 10);
}

export function isDated(v) {
  return !!v && typeof v === 'object' && !Array.isArray(v) && 'now' in v && 'then' in v && 'on' in v
    && Object.keys(v).every(k => KEYS.has(k));
}

export function resolveDated(value, date = buildDate()) {
  if (isDated(value)) {
    if (!ISO.test(value.on)) throw new Error(`dated value: "on" must be YYYY-MM-DD, got ${value.on}`);
    return resolveDated(date >= value.on ? value.then : value.now, date);
  }
  if (Array.isArray(value)) {
    return value.flatMap(v => {
      const r = resolveDated(v, date);
      return isDated(v) && r == null ? [] : [r];
    });
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveDated(v, date)]));
  }
  return value;
}

// Every dated value inside `value`, with its path: [{ path, on, now, then, old }].
export function listDated(value, at = '') {
  if (isDated(value)) {
    return [{ path: at, on: value.on, now: value.now, then: value.then, old: value.old || [] },
      ...listDated(value.now, at), ...listDated(value.then, at)];
  }
  if (Array.isArray(value)) return value.flatMap((v, i) => listDated(v, `${at}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => listDated(v, at ? `${at}.${k}` : k));
  return [];
}

// The latest change date inside `value` that is on or before `date` ('' when none): a page whose
// content switched on that day really changed then, so its dateModified may move up to it.
export function latestSwitch(value, date = buildDate()) {
  return listDated(value).map(d => d.on).filter(on => on <= date).sort().pop() || '';
}

// Every string inside an already resolved value (for the audit's "nothing bypasses the resolver" check).
export function allStrings(value, at = '') {
  if (typeof value === 'string') return [[at, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => allStrings(v, `${at}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => allStrings(v, at ? `${at}.${k}` : k));
  return [];
}
