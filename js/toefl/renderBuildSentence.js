// Build a Sentence: tap the word groups in order to fill the reply; tap a placed group to take it
// back. The groups are shuffled the same way every time, so a refresh keeps the layout.
import { esc } from './esc.js';
import { seededOrder } from './seededOrder.js';

export function renderBuildSentence(ctx, name, scr, el) {
  const t = scr.task, st = ctx.state.sections[name];
  const order = seededOrder(t.chunks.length, t.id);
  const draw = () => {
    const placed = st.answers[t.id] || [];
    // Chunks are lowercase; with no lead text the first placed group starts the sentence.
    const shown = (c, i) => (i === 0 && !t.lead ? c.charAt(0).toUpperCase() + c.slice(1) : c);
    const slots = t.chunks.map((_, i) => placed[i] !== undefined
      ? `<button type="button" class="toefl-chunk toefl-chunk-placed" data-slot="${i}" aria-label="Remove ${esc(t.chunks[placed[i]])}">${esc(shown(t.chunks[placed[i]], i))}</button>`
      : '<span class="toefl-slot" aria-hidden="true"></span>').join(' ');
    const bank = order.filter(i => !placed.includes(i))
      .map(i => `<button type="button" class="toefl-chunk" data-chunk="${i}">${esc(t.chunks[i])}</button>`).join(' ');
    el.innerHTML = `
      <p class="toefl-kind">Build a Sentence</p>
      <p class="toefl-help">Tap the word groups in order to build a correct reply. Tap a placed group to take it back.</p>
      <p class="toefl-context"><span class="toefl-who">First speaker:</span> ${esc(t.context)}</p>
      <p class="toefl-build"><span class="toefl-who">You:</span> ${t.lead ? `${esc(t.lead)} ` : ''}${slots}${esc(t.end || '')}</p>
      <div class="toefl-bank">${bank || '<span class="toefl-muted">Every group is placed. Tap one to move it.</span>'}</div>
      ${placed.length ? '<button type="button" class="toefl-link-btn" data-clear="1">Clear</button>' : ''}`;
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const placed = (st.answers[t.id] || []).slice();
    if (b.dataset.chunk !== undefined) placed.push(Number(b.dataset.chunk));
    else if (b.dataset.slot !== undefined) placed.splice(Number(b.dataset.slot), 1);
    else if (b.dataset.clear) placed.length = 0;
    else return;
    st.answers[t.id] = placed;
    ctx.save();
    draw();
    const first = el.querySelector('.toefl-bank .toefl-chunk') || el.querySelector('.toefl-chunk-placed');
    if (first) first.focus();
  });
  draw();
}
