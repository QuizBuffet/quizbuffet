// The knots game (/skills/knots/, see "Knots" in CLAUDE.md). The ten lessons in order (owner rule:
// the trucker's hitch first; the rest follow the knot list of A. Hyatt Verrill, Knots, Splices and
// Rope Work, 1917, public domain), each with its number of steps and the step that shows the
// finished knot (`fin`, the square knot's last step is the granny it warns about). Jobs are the
// "which knot for this job" questions: `knot` is the right answer, `ok` lists knots that would also
// do, so they are never offered as wrong choices.
export const KN = {
  PATH: '/skills/knots/',
  SOURCE: 'https://archive.org/details/knotssplicesrope00verr',
  CHOICES: 4,
  QUIZ_NAME: 5,
  QUIZ_JOB: 5,
  KNOTS: [
    { id: 'truckers-hitch', steps: 4, fin: 3 },
    { id: 'overhand', steps: 3, fin: 1 },
    { id: 'figure-eight', steps: 4, fin: 2 },
    { id: 'square-knot', steps: 5, fin: 3 },
    { id: 'sheet-bend', steps: 4, fin: 3 },
    { id: 'clove-hitch', steps: 4, fin: 2 },
    { id: 'round-turn', steps: 3, fin: 2 },
    { id: 'bowline', steps: 4, fin: 3 },
    { id: 'timber-hitch', steps: 3, fin: 2 },
    { id: 'rolling-hitch', steps: 4, fin: 3 },
  ],
  JOBS: [
    { id: 'truck', knot: 'truckers-hitch', ok: [] },
    { id: 'thread-end', knot: 'overhand', ok: ['figure-eight'] },
    { id: 'stopper-hole', knot: 'figure-eight', ok: ['overhand'] },
    { id: 'bundle', knot: 'square-knot', ok: [] },
    { id: 'join-two', knot: 'sheet-bend', ok: [] },
    { id: 'post-quick', knot: 'clove-hitch', ok: ['round-turn', 'rolling-hitch', 'timber-hitch'] },
    { id: 'mooring', knot: 'round-turn', ok: ['clove-hitch', 'bowline', 'rolling-hitch'] },
    { id: 'fixed-loop', knot: 'bowline', ok: [] },
    { id: 'log', knot: 'timber-hitch', ok: ['clove-hitch', 'rolling-hitch', 'round-turn'] },
    { id: 'pole-pull', knot: 'rolling-hitch', ok: ['clove-hitch', 'round-turn', 'timber-hitch', 'truckers-hitch'] },
  ],
};
