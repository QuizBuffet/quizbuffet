// The situations (data/manners/scenarios.json), fetched once on the first Start or a resumed round.
let p = null;

export function loadScenarios() {
  if (!p) p = fetch('/data/manners/scenarios.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { p = null; throw e; });
  return p;
}
