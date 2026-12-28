// Resolves once the arriving page has its final look, so the sections are measured where they
// will stay: the stylesheet loaded, the web fonts ready, and no change to the page for QUIET_MS
// (the home page draws its test list after the HTML). Never waits more than MAX_MS.
const QUIET_MS = 120;
const MAX_MS = 1500;

const cssReady = () => {
  const link = document.querySelector('link[href*="/css/style.min.css"]');
  return !link || [...document.styleSheets].some(s => s.ownerNode === link);
};

export function pageSettled() {
  return new Promise(done => {
    let quiet, finished = false;
    const finish = () => { if (finished) return; finished = true; obs.disconnect(); clearTimeout(quiet); clearTimeout(cap); done(); };
    const check = () => {
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        if (!cssReady() || document.fonts.status !== 'loaded') return check();
        finish();
      }, QUIET_MS);
    };
    const obs = new MutationObserver(check);
    obs.observe(document.body, { childList: true, subtree: true });
    const cap = setTimeout(finish, MAX_MS);
    check();
  });
}
