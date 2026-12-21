// The long guide build-seo writes after #app (<article class="cert-guide-content">) belongs to
// the cert page the visitor landed on. Show it only while the address is that page, so an in-app
// navigation (home, another cert, a domain) does not leave it under a different page.
const norm = p => p.replace(/\/+$/, '') || '/';
const BOOT_PATH = norm(location.pathname);

export function syncLandingGuide() {
  const here = norm(location.pathname) === BOOT_PATH;
  document.querySelectorAll('.cert-guide-content').forEach(el => { el.hidden = !here; });
}
