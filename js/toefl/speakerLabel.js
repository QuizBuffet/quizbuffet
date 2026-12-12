// What to call a speaker in a printed script: Woman / Man from the voice notes, else Speaker.
export function speakerLabel(task, speaker) {
  const g = task.voices && task.voices[speaker];
  if (g === 'female') return 'Woman';
  if (g === 'male') return 'Man';
  const many = new Set((task.audio || []).map(l => l.speaker)).size > 1;
  return many ? `Speaker ${speaker}` : 'Speaker';
}
