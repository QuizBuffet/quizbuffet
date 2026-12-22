// One plain line on a cert page that points to a matching page of a sister site (the
// "More from us" sites in promoSites.js). Keyed by cert slug; line and link text are i18n keys.
// Read at build time by scripts/build-seo.mjs (sisterLinkHtml, cert page guide block).
export const SISTER_UTM = 'utm_source=quizbuffet&utm_medium=referral&utm_campaign=sister_site';

export const sisterLinks = {
  'cdl-class-a': { url: 'https://dotdecoded.com/us/cdl-schools/', line: 'sister.cdlLine', link: 'sister.cdlLink' },
};
