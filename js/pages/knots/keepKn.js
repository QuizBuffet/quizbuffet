// A reload keeps the lesson or quiz on screen, full screen: the view, lesson and quiz are saved to
// sessionStorage.qbs_knots on every draw and cleared on the home view.
const KEY = 'qbs_knots';

export function keepKn(ctx) {
  try {
    if (ctx.view === 'home') sessionStorage.removeItem(KEY);
    else sessionStorage.setItem(KEY, JSON.stringify({ view: ctx.view, lesson: ctx.lesson, quiz: ctx.quiz }));
  } catch { /* storage off: a reload starts at home */ }
}

