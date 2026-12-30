// The page language for country names (the <html lang>, first part).
export function pageLang() {
  return typeof document === 'undefined' ? 'en' : (document.documentElement.lang || 'en').split('-')[0];
}
