// Checks the detective cases (data/detective/cases.json, see "Detective puzzles" in CLAUDE.md).
// Every case's clues are written here again as rules over every possible world (who did it, who
// was where, who tells the truth); the checker tries every world and fails the build unless
// exactly one answer fits, that answer is the case's marked choice, and every clue is needed
// (drop any one clue and a second answer, or a second way the story could have gone, fits). Rules marked `given` are the setup (one thief,
// one person per room), not clues; `fits` marks a clue that only shows the answer was possible. Also checks the case shape: 4 distinct choices, the suspects'
// names as choices, a hint, solution steps, no dashes, and the length of the scene.
const perms = a => (a.length <= 1 ? [a.slice()] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p])));
const TF = [true, false];
const given = f => Object.assign(f, { given: true });
// a clue that shows the answer could have done it (it removes no one, so it is not tested as needed)
const fits = f => Object.assign(f, { fits: true });
const falseCount = (a, st) => st.filter(f => !f(a)).length;

// One model per case id: vars (name -> list of values), rules, and the answer of a world.
export const MODELS = {
  1: {
    vars: { c: ['Tom', 'Rosa', 'Mr. Bell', 'Lily'] },
    rules: [a => a.c !== 'Mr. Bell', a => a.c !== 'Rosa', a => a.c !== 'Lily'],
    answer: a => a.c,
  },
  2: {
    vars: { c: ['Ben', 'Priya', 'Oscar', 'Mae'] },
    rules: [
      a => ['Ben', 'Oscar', 'Mae'].includes(a.c), // star soles
      a => a.c !== 'Mae', // piano lesson
      a => ['Ben', 'Priya', 'Mae'].includes(a.c), // stood on the right foot, kicked with the left; left-footed kickers
    ],
    answer: a => a.c,
  },
  3: (() => {
    const st = { Ava: a => a.c === 'Jonah', Jonah: a => a.c !== 'Jonah', Kit: a => a.c !== 'Kit', Dev: a => a.c === 'Jonah' };
    return {
      vars: { c: ['Ava', 'Jonah', 'Kit', 'Dev'] },
      rules: [a => Object.values(st).filter(f => !f(a)).length === 1],
      answer: a => Object.keys(st).find(k => !st[k](a)),
    };
  })(),
  4: (() => {
    const key = { 'Coach Dana': 1, Felix: 1, Greta: 1, Hugo: 0 };
    // minutes after 2:00 when someone was watched, [from, to)
    const seen = { 'Coach Dana': [[5, 25]], Felix: [[-60, 8], [8, 30]], Greta: [[-60, 15], [25, 120]], Hugo: [] };
    return {
      vars: { c: Object.keys(key), t: [-30, -20, -10, ...Array.from({ length: 10 }, (_, i) => 10 + i), 20, 30, 40] },
      rules: [
        a => a.t >= 10 && a.t < 20, // in the case at 2:10, gone at 2:20
        a => key[a.c] === 1,
        a => a.c !== 'Coach Dana' || !seen['Coach Dana'].some(([s, e]) => a.t >= s && a.t < e),
        a => a.c !== 'Felix' || !seen.Felix.some(([s, e]) => a.t >= s && a.t < e),
        fits(a => a.c !== 'Greta' || !seen.Greta.some(([s, e]) => a.t >= s && a.t < e)),
      ],
      answer: a => a.c,
    };
  })(),
  5: (() => {
    const st = { Ruth: a => a.c !== 'Umar', Sam: a => a.c === 'Tess', Tess: a => a.Sam === false, Umar: a => a.Ruth && a.Tess };
    const names = Object.keys(st);
    return {
      // each person's statement is true (true) or false (false), and who took them
      vars: { c: names, Ruth: TF, Sam: TF, Tess: TF, Umar: TF },
      rules: [
        given(a => names.every(n => a[n] === st[n](a))), // a statement is true exactly when what it says holds
        a => names.every(n => a[n] === (n !== a.c)), // the taker said something false, the rest told the truth
      ],
      answer: a => a.c,
    };
  })(),
  6: (() => {
    const RM = ['Map', 'Shell', 'Clock', 'Gift']; // in a row, left to right
    const at = (a, n) => a.p.indexOf(n);
    return {
      vars: { p: perms(['Nora', 'Pete', 'Quinn', 'Ruby']) }, // p[i] is in RM[i]
      rules: [a => RM[at(a, 'Pete')] === 'Gift', a => ['Nora', 'Pete'].includes(a.p[0]), a => Math.abs(at(a, 'Ruby') - 0) === 1],
      answer: a => a.p[RM.indexOf('Clock')],
    };
  })(),
  7: (() => {
    const at = (a, n) => a.o.indexOf(n);
    return {
      vars: { o: perms(['Lena', 'Marco', 'Ines', 'Theo']) }, // o[0] had 1:00 ... o[3] had 2:30
      rules: [
        fits(a => at(a, 'Ines') < 3), // someone came after Ines
        a => at(a, 'Theo') !== 0,
        a => at(a, 'Theo') < at(a, 'Marco'),
        a => at(a, 'Lena') !== 0 && at(a, 'Lena') !== 3,
        a => Math.abs(at(a, 'Marco') - at(a, 'Lena')) !== 1,
      ],
      answer: a => a.o[at(a, 'Ines') + 1],
    };
  })(),
  8: (() => {
    const st = [a => a.c === 'Yara' || a.c === 'Zoe', a => a.c !== 'Zoe', a => a.c === 'Wes', a => a.c !== 'Zoe'];
    return {
      vars: { c: ['Wes', 'Yara', 'Zoe', 'Abe'] },
      rules: [a => st.filter(f => f(a)).length === 1],
      answer: a => a.c,
    };
  })(),
  9: (() => {
    const names = ['Bea', 'Cal', 'Dot', 'Eli'];
    const st = { Bea: a => a.Bea === a.Cal, Cal: a => a.Dot === false, Dot: a => a.c === 'Bea', Eli: a => a.Bea === true && a.c !== 'Eli' };
    return {
      vars: { c: names, Bea: TF, Cal: TF, Dot: TF, Eli: TF }, // true: always tells the truth
      rules: [
        given(a => names.every(n => a[n] === st[n](a))), // a truth teller says true things, a fibber false ones
        a => a[a.c] === false,
        a => a.c !== 'Eli',
      ],
      answer: a => a.c,
    };
  })(),
  10: (() => {
    const RM = ['Reading', 'Kitchen', 'Porch', 'Music'];
    const room = (a, n) => RM[a.p.indexOf(n)];
    const st = [a => room(a, 'Frida') === 'Kitchen', a => room(a, 'Hana') === 'Porch', a => room(a, 'Gus') !== 'Music', a => room(a, 'Frida') === 'Reading'];
    return {
      vars: { p: perms(['Frida', 'Gus', 'Hana', 'Ivo']) }, // p[i] was in RM[i]
      rules: [a => falseCount(a, st) === 1, a => room(a, 'Gus') !== 'Kitchen'],
      answer: a => a.p[0],
    };
  })(),
};

// The distinct answers of every world the rules allow (worlds: how many such worlds there are).
function answers(model, rules, worlds = []) {
  const keys = Object.keys(model.vars);
  const out = new Set();
  const rec = (i, a) => {
    if (i === keys.length) { if (rules.every(r => r(a))) { out.add(model.answer(a)); worlds.push(1); } return; }
    for (const v of model.vars[keys[i]]) { a[keys[i]] = v; rec(i + 1, a); }
  };
  rec(0, {});
  return [...out];
}

const DASH = /[\u2013\u2014]|&mdash;|&ndash;/;
const words = s => s.split(/\s+/).filter(Boolean).length;

export function checkDetective(cases) {
  if (!Array.isArray(cases) || cases.length !== 10) throw new Error('detective: there must be 10 cases');
  cases.forEach((c, i) => {
    const fail = why => { throw new Error(`detective case ${c.id}: ${why}`); };
    if (c.id !== i + 1) fail('ids must run 1 to 10 in order');
    for (const k of ['title', 'q', 'hint']) if (typeof c[k] !== 'string' || !c[k].trim()) fail(`missing ${k}`);
    if (!['who', 'lie'].includes(c.kind)) fail('kind must be who or lie');
    if (!Array.isArray(c.scene) || !c.scene.length || !Array.isArray(c.clues) || !c.clues.length || !Array.isArray(c.solution) || c.solution.length < 2) fail('scene, clues and solution steps needed');
    if (!Array.isArray(c.choices) || c.choices.length !== 4 || new Set(c.choices).size !== 4) fail('needs 4 distinct choices');
    if (!(c.answer >= 0 && c.answer <= 3)) fail('answer must be 0 to 3');
    if (!Array.isArray(c.suspects) || c.suspects.length < 3 || c.suspects.length > 4 || c.suspects.some((s, j) => s.n !== c.choices[j])) fail('3 or 4 suspects, named in the same order as the choices');
    const text = [c.title, c.q, c.hint, ...c.scene, ...c.clues, ...c.solution, ...c.suspects.flatMap(s => [s.n, s.d])].join(' ');
    if (DASH.test(text)) fail('em or en dash in the text');
    const n = words([...c.scene, ...c.suspects.map(s => `${s.n} ${s.d}`), ...c.clues].join(' '));
    if (n < 120 || n > 300) fail(`scene, suspects and clues are ${n} words (keep about 150 to 250)`);
    const m = MODELS[c.id];
    if (!m) fail('no model in checkDetective.mjs');
    const base = [];
    const all = answers(m, m.rules, base);
    if (all.length !== 1) fail(`the clues allow ${all.length} answers (${all.join(', ')})`);
    if (all[0] !== c.choices[c.answer]) fail(`the clues give ${all[0]}, the case marks ${c.choices[c.answer]}`);
    m.rules.forEach((r, j) => {
      if (r.given || r.fits) return;
      const w = [];
      if (answers(m, m.rules.filter(x => x !== r), w).length < 2 && w.length <= base.length) fail(`clue rule ${j + 1} is not needed: drop it and nothing changes`);
    });
  });
  return cases.length;
}
