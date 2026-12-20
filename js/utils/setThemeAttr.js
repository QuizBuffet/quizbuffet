// Sets <html data-theme> for light or dark without storing anything. Also clears the pre-paint
// background the <head> script puts on <html> in dark mode (so the page is never white before the
// stylesheet arrives); from here on the stylesheet's --bg paints it.
export function setThemeAttr(t) {
  const h = document.documentElement;
  h.dataset.theme = t === 'dark' ? 'dark' : '';
  h.style.backgroundColor = '';
  h.style.colorScheme = t === 'dark' ? 'dark' : '';
}
