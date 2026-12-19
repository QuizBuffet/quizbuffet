// True when this browser can keep a course for offline use (Cache API and a service worker).
export function offlineSupported() {
  return typeof window !== 'undefined' && 'caches' in window && 'serviceWorker' in navigator && window.isSecureContext;
}
