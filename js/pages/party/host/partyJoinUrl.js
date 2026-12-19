// The join address a QR code and the lobby show: /party/?code=XXXX on this site, tagged
// utm_source=party so GA4 shows party joins, plus the test's language when it is not English.
export function partyJoinUrl(code, lang = 'en') {
  const u = new URL('/party/', location.origin);
  u.searchParams.set('code', code);
  if (lang && lang !== 'en') u.searchParams.set('lang', lang);
  u.searchParams.set('utm_source', 'party');
  u.searchParams.set('utm_medium', 'qr');
  return u.href;
}
