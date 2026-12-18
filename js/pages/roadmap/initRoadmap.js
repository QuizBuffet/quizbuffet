// Enhances the static /roadmap/ pages (scripts/build-roadmaps.mjs). Without this file the
// chart and the step list are already complete; this adds the SVG connectors, the reveal
// motion (skipped with prefers-reduced-motion), the hover/focus highlight, and read-only
// progress rings from the visitor's stored quiz answers.
import { setupChart } from './setupChart.js';
import { revealOnView } from './revealOnView.js';

const motion = !window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window;

document.querySelectorAll('[data-rm-chart]').forEach(chart => setupChart(chart, motion));

const hub = document.querySelector('[data-rm-hub]');
if (hub && motion) {
  hub.classList.add('rm-anim');
  revealOnView([...hub.children], item => item.classList.add('rm-in'));
}
