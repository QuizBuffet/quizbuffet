// The iris: a clear circle in the middle of the screen with near-black all around it (a huge
// shadow), inline styled. Scaling it down closes the view to a point; scaling it up opens it.
export function irisEl() {
  const el = document.createElement('div');
  el.className = 'bh-hole';
  el.setAttribute('aria-hidden', 'true');
  el.style.cssText = 'position:fixed;left:50%;top:50%;z-index:2147483647;width:150vmax;height:150vmax;margin:-75vmax 0 0 -75vmax;border-radius:50%;box-shadow:0 0 0 150vmax #04050a, inset 0 0 60px 30px #04050a;pointer-events:none;';
  return el;
}
