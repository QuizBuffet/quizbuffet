// Speaks one sentence and resolves when it ends. A timer guards against browsers that never fire
// onend. speak() runs synchronously so the first call can stay inside the user's tap (iOS rule).
export function sayLine(text, part = {}) {
  return new Promise(resolve => {
    const u = new SpeechSynthesisUtterance(text);
    if (part.voice) { u.voice = part.voice; u.lang = part.voice.lang; } else u.lang = 'en-US';
    u.pitch = part.pitch || 1;
    u.rate = 0.95;
    const guard = setTimeout(resolve, 3000 + text.split(/\s+/).length * 700);
    u.onend = u.onerror = () => { clearTimeout(guard); resolve(); };
    speechSynthesis.speak(u);
  });
}
