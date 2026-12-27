// Applies one typed character to a run. The right character moves on ('ok', or 'done' on the
// last one); a wrong one stays put ('bad') and counts one error for that position, however many
// wrong keys follow. A paragraph break takes Enter or Space. Phone keyboards' curly quotes and
// long dashes count as the plain ones. Time between keys adds to the run's typing time, capped
// at TYPING.IDLE_MS so a pause is not counted. Right keys in a row build the streak (a missed
// character ends it, and its correction does not count) and feed the live speed (heatOf.js).
// Each right character also adds the time since the right key before it (wrong keys included,
// pauses over TYPING.IDLE_MS left out) to run.slow = { <character>: [ms, count] }, letters in
// lower case, never the space or the paragraph break (slowKeys.js reads it).
import { TYPING } from '../../data/typing.js';

const PLAIN = { '\u2018': "'", '\u2019': "'", '\u201c': '"', '\u201d': '"', '\u00a0': ' ', '\r': '\n' };
for (const code of [0x2013, 0x2014]) PLAIN[String.fromCharCode(code)] = '-';

function timeKey(run, want, now) {
  const gap = now - run.okAt;
  const ok = run.okAt && gap <= TYPING.IDLE_MS;
  run.okAt = now;
  if (!ok || want === ' ' || want === '\n') return;
  const cell = run.slow[want.toLowerCase()] || (run.slow[want.toLowerCase()] = [0, 0]);
  cell[0] += gap;
  cell[1] += 1;
}

export function typeChar(run, ch, now) {
  if (run.pos >= run.text.length) return 'done';
  const got = PLAIN[ch] || ch;
  const want = run.text[run.pos];
  if (run.last) run.ms += Math.min(now - run.last, TYPING.IDLE_MS);
  run.last = now;
  if (got === want || (want === '\n' && got === ' ')) {
    timeKey(run, want, now);
    run.pos += 1;
    if (!run.miss) { run.streak += 1; run.best = Math.max(run.best, run.streak); }
    run.miss = false;
    run.recent.push(now);
    while (run.recent.length && now - run.recent[0] > TYPING.HEAT_MS) run.recent.shift();
    return run.pos >= run.text.length ? 'done' : 'ok';
  }
  if (!run.miss) {
    run.miss = true;
    run.errors += 1;
    run.streak = 0;
    run.bad.add(run.pos);
  }
  return 'bad';
}
