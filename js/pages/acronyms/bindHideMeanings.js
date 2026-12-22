// "Hide meanings": blurs every meaning so the list becomes a self-test; a tap (or Enter or Space on
// a focused entry) shows that one meaning, and another tap hides it again.
export function bindHideMeanings(btn, list) {
  const rows = () => list.querySelectorAll('dl > div');
  const flip = row => { if (row && list.classList.contains('acro-masked')) row.classList.toggle('acro-open'); };
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(on));
    list.classList.toggle('acro-masked', on);
    document.getElementById('acro-hint').hidden = !on;
    rows().forEach(r => {
      r.classList.remove('acro-open');
      if (on) r.tabIndex = 0; else r.removeAttribute('tabindex');
    });
  });
  list.addEventListener('click', e => flip(e.target.closest('dl > div')));
  list.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const row = e.target.closest('dl > div');
    if (!row || e.target !== row) return;
    e.preventDefault();
    flip(row);
  });
}
