// The first beat of every side switch: the page keeps its look but stops scrolling and taking
// clicks while it is swallowed. unswallow.js undoes it.
export function lockPage() {
  const html = document.documentElement;
  html.classList.add('side-bh-out');
  html.style.overflow = 'hidden';
  document.body.style.pointerEvents = 'none';
}
