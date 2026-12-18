// Hover or keyboard focus on a test lights up its incoming and outgoing connectors and the
// tests at their other ends, and dims the rest.
export function bindHighlight(chart) {
  const clear = () => {
    chart.classList.remove('rm-focus');
    chart.querySelectorAll('.rm-hot, .rm-near').forEach(el => el.classList.remove('rm-hot', 'rm-near'));
  };
  const light = node => {
    clear();
    const slug = node.dataset.slug;
    const lines = chart.querySelectorAll(`.rm-line[data-from="${slug}"], .rm-line[data-to="${slug}"]`);
    if (!lines.length) return;
    chart.classList.add('rm-focus');
    lines.forEach(line => {
      line.classList.add('rm-hot');
      const other = line.dataset.from === slug ? line.dataset.to : line.dataset.from;
      chart.querySelector(`.rm-node[data-slug="${other}"]`)?.classList.add('rm-near');
    });
  };
  chart.addEventListener('pointerover', e => { const n = e.target.closest('.rm-node'); if (n) light(n); });
  chart.addEventListener('pointerleave', clear);
  chart.addEventListener('focusin', e => { const n = e.target.closest('.rm-node'); if (n) light(n); });
  chart.addEventListener('focusout', e => { if (!chart.contains(e.relatedTarget)) clear(); });
}
