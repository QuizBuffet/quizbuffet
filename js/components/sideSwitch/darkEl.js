// A full-screen near-black layer (inline styled, starts transparent) that ends a swallow.
export function darkEl() {
  const el = document.createElement('div');
  el.className = 'bh-dark';
  el.style.cssText = 'position:fixed;inset:0;z-index:2147483646;background:#04050a;opacity:0;pointer-events:none;';
  return el;
}
