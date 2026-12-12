// Asks once per visit for the microphone. Resolves the stream, or null if refused or unsupported.
let pending = null;

export function getMic() {
  if (pending) return pending;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
    pending = Promise.resolve(null);
  } else {
    pending = navigator.mediaDevices.getUserMedia({ audio: true }).catch(() => null);
  }
  return pending;
}
