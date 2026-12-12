// Resolves true once the browser has at least one English speech voice, false if it has none.
// Voices load asynchronously in Chrome, so wait briefly for voiceschanged before giving up.
let ready = null;

export function speechReady() {
  if (ready) return ready;
  ready = new Promise(resolve => {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') return resolve(false);
    const has = () => speechSynthesis.getVoices().some(v => /^en([-_]|$)/i.test(v.lang));
    if (has()) return resolve(true);
    const done = () => { speechSynthesis.removeEventListener('voiceschanged', done); clearTimeout(t); resolve(has()); };
    const t = setTimeout(done, 2000);
    speechSynthesis.addEventListener('voiceschanged', done);
  });
  return ready;
}
