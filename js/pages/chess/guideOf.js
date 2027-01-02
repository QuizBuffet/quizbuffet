// The step-by-step run through a lesson: the book's moves (plus the few that finish it, `more`)
// with one reason per player move (`learn`, letters of ch.gd.l<id>.<letter>). at: 'intro' (what
// this lesson is about), 'go' (the player follows the gold squares) or 'done'.
export function guideOf(lesson) {
  return { line: `${lesson.line}${lesson.more ? ` ${lesson.more}` : ''}`.split(' '), notes: lesson.learn.split(' '), at: 'intro', nudge: false };
}
