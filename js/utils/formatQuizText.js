// Escapes question data for innerHTML so literal tags (HTML/CSS, XSS, XML questions) show as text, then renders `backtick` spans as inline code
export function formatQuizText(s) {
  return String(s ?? '')
    .replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}
