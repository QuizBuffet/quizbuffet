// Turns a section's tasks into the screens shown one at a time. Listening and speaking open with
// a sound check; speaking shows each sentence or interview question on its own screen.
export function buildScreens(name, data) {
  const out = [];
  if (name === 'listening' || name === 'speaking') out.push({ task: { type: 'sound-check', id: `${name}-check` }, intro: true });
  for (const t of data.tasks) {
    if (t.type === 'listen-repeat') t.sentences.forEach(s => out.push({ task: t, sub: s }));
    else if (t.type === 'interview') t.questions.forEach(q => out.push({ task: t, sub: q }));
    else out.push({ task: t });
  }
  return out;
}
