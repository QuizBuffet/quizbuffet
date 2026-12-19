// Draws the join URL as a QR code into el, in the browser, with the vendored encoder
// (js/vendor/qrcode, MIT): no image service. Dark modules on a white quiet zone whatever the
// theme, since phone cameras read dark-on-light codes most reliably.
export async function partyQr(el, url) {
  if (!el) return;
  const { qrcode } = await import('../../../vendor/qrcode/qrcode.mjs');
  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  const n = qr.getModuleCount();
  const q = 4;
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + q} ${r + q}h1v1h-1z`;
  el.innerHTML = `<svg viewBox="0 0 ${n + q * 2} ${n + q * 2}" width="176" height="176" shape-rendering="crispEdges" aria-hidden="true" focusable="false"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
