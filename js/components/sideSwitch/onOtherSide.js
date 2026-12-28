import { OTHER_SIDE } from '../../data/otherSide.js';

// True when this page belongs to the Other Side (the learn-and-play half of the site).
export function onOtherSide(pathname = location.pathname) {
  return OTHER_SIDE.PATHS.some(p => pathname.startsWith(p));
}
