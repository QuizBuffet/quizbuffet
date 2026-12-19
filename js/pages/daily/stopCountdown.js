// Clears #question-timer and stops any countdown ticking in it (see renderCountdown.js).
export function stopCountdown() {
  const el = document.getElementById('question-timer');
  if (!el) return;
  el.dataset.dl = '';
  el.textContent = '';
}
