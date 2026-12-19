// URL a mode plays at: the domain quiz, or the cert-wide mixed quiz when there is no domain.
// Plain practice carries no ?mode, so it stays the one engine's default URL.
export function modeLaunchUrl(modeId, certSlug, domainSlug) {
  const base = domainSlug ? `/${certSlug}/${domainSlug}/quiz/` : `/${certSlug}/mix/`;
  return modeId === 'practice' ? base : `${base}?mode=${encodeURIComponent(modeId)}`;
}
