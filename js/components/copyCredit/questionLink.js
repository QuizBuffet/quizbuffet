// Link back to one question: the domain quiz opens on it (?q=, read by initQuiz.js).
// utm_source=copy marks visits that came from pasted quiz text in GA4.
export function questionLink(ref) {
  const [cert, domain, id] = ref.split('/');
  return `https://quizbuffet.com/${cert}/${domain}/quiz/?q=${encodeURIComponent(id)}&utm_source=copy&utm_medium=referral`;
}
