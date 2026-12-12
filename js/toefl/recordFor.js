// Records from stream for up to `seconds`, showing a countdown in clockEl; stopBtn ends it early.
// Resolves a blob URL, or null when there is no stream (the countdown still runs for practice).
import { countdown } from './countdown.js';

export function recordFor(stream, seconds, clockEl, stopBtn) {
  return new Promise(resolve => {
    const endsAt = Date.now() + seconds * 1000;
    let rec = null;
    const chunks = [];
    if (stream) {
      try { rec = new MediaRecorder(stream); } catch { rec = null; }
    }
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      if (rec && rec.state !== 'inactive') rec.stop(); else resolve(null);
    };
    if (rec) {
      rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.onstop = () => resolve(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })) : null);
      rec.start();
    }
    if (stopBtn) stopBtn.addEventListener('click', finish);
    countdown(clockEl, endsAt, finish, finish);
  });
}
