// A book's overall speed (words a minute) and first-try accuracy (percent) so far.
import { TYPING } from '../../data/typing.js';

export function bookAverages(st) {
  const wpm = st.ms > 0 ? Math.min(TYPING.WPM_MAX, Math.round(st.c / TYPING.WORD / (st.ms / 60000))) : 0;
  const acc = st.c > 0 ? Math.max(0, Math.round((st.c - st.e) / st.c * 100)) : 0;
  return { wpm, acc };
}
