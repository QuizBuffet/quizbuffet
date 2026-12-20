export function getColorTheme() {
  return localStorage.getItem('qb_color') || 'buffet';
}

export function applyColorTheme(c) {
  document.documentElement.dataset.color = c;
  // The <head> script's pre-paint background is for the stored colour; the stylesheet takes over.
  document.documentElement.style.backgroundColor = '';
  localStorage.setItem('qb_color', c);
}
