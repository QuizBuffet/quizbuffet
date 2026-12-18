// Marks a connector as drawn (.rm-on) once the row of the test it points to has been revealed.
export function markLines(chart) {
  chart.querySelectorAll('.rm-line:not(.rm-on)').forEach(line => {
    const target = chart.querySelector(`.rm-node[data-slug="${line.dataset.to}"]`);
    if (target?.closest('.rm-level')?.classList.contains('rm-in')) line.classList.add('rm-on');
  });
}
