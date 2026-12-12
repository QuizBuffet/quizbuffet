// Number of items in a section, counted the way the test counts them (each gap, question,
// writing task, and spoken sentence or interview question is one item).
export function sectionCount(data) {
  return data.tasks.reduce((n, t) => n + (
    t.type === 'complete-words' ? (String(t.text).match(/\{[^}]*\}/g) || []).length
      : t.type === 'listen-repeat' ? t.sentences.length
        : t.type === 'interview' ? t.questions.length
          : t.type === 'choose-response' || t.type === 'build-sentence' || t.type === 'email' || t.type === 'academic-discussion' ? 1
            : (t.questions || []).length), 0);
}
