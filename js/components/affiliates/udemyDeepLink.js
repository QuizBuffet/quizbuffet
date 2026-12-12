// Wraps a udemy.com URL in the site's Impact affiliate deep link.
const UDEMY_TRACKING_BASE = 'https://trk.udemy.com/c/7254431/3193860/39854';

export function udemyDeepLink(destUrl) {
  return `${UDEMY_TRACKING_BASE}?u=${encodeURIComponent(destUrl)}`;
}
