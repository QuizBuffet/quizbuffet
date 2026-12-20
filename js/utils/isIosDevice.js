// iPhone, iPod or iPad (iPadOS reports itself as a Mac with touch points). These have no install
// prompt: a page is added with Share, then Add to Home Screen.
export function isIosDevice() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}
