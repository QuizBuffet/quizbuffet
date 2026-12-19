// Fits a game screen's content to the space under its top bar: the largest zoom (--gs-k on the
// .gs-body, used by .gs-fit) between MIN and the screen's top size at which nothing overflows,
// found by a short binary search. Long stems get smaller text instead of a scroll. When even MIN
// does not fit and the screen has a question (shrinkSel), the question gets its own scroll box
// and the answers stay in view under it ("pinned"), as long as the question box keeps at least
// 64px (three lines). Otherwise (explanations, the lobby, the board on a small phone) the whole
// .gs-body scrolls on its own. The page behind never scrolls.
const MIN = 0.8;
const STEPS = 6;

function search(fits, top) {
  if (fits(top)) return top;
  if (!fits(MIN)) return 0;
  let lo = MIN;
  let hi = top;
  for (let i = 0; i < STEPS; i++) {
    const mid = (lo + hi) / 2;
    if (fits(mid)) lo = mid; else hi = mid;
  }
  const k = Math.floor(lo * 1000) / 1000;
  fits(k);
  return k;
}

export function fitGameScreen(body, shrinkSel = '') {
  const top = innerWidth >= 768 && innerHeight >= 760 ? 1.12 : 1;
  const box = body.firstElementChild;
  const keep = body.scrollTop;
  const unpin = () => {
    body.classList.remove('gs-pin');
    box.style.height = '';
    body.querySelectorAll('.gs-col').forEach(el => el.classList.remove('gs-col'));
    body.querySelectorAll('.gs-shrink').forEach(el => el.classList.remove('gs-shrink'));
  };
  const set = k => body.style.setProperty('--gs-k', String(k));
  const plain = k => { set(k); return body.scrollHeight <= body.clientHeight + 1; };
  unpin();
  body.classList.remove('gs-scroll');
  const k = search(plain, top);
  if (k) return k;

  const q = shrinkSel ? body.querySelector(shrinkSel) : null;
  if (q && box.contains(q)) {
    body.classList.add('gs-pin');
    q.classList.add('gs-shrink');
    for (let el = q.parentElement; el && el !== box; el = el.parentElement) el.classList.add('gs-col');
    const pinned = kk => {
      set(kk);
      box.style.height = `${body.clientHeight / kk}px`;
      return body.scrollHeight <= body.clientHeight + 1 && q.getBoundingClientRect().height >= 64;
    };
    const kp = search(pinned, top);
    if (kp) return kp;
    unpin();
  }
  set(MIN);
  body.classList.add('gs-scroll');
  body.scrollTop = keep;
  return MIN;
}
