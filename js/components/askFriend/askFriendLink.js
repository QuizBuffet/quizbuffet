// Link to one question for "Ask a friend": the domain quiz opens on it (?q=, read by
// initQuiz.js). The utm params mark these visits in GA4.
export function askFriendLink(cert, domain, id) {
  return `https://quizbuffet.com/${cert}/${domain}/quiz/?q=${encodeURIComponent(id)}&utm_source=whatsapp&utm_medium=social&utm_campaign=ask_friend`;
}
