// Sister sites shown in the pull-out side tab (js/components/promoTab/). Wording lives in
// js/i18n (promo.<id>.desc, promo.<id>.meta). langUrl: a site's own page in that language.
export const PROMO_UTM = 'utm_source=quizbuffet&utm_medium=referral&utm_campaign=side_tab';

export const promoSites = [
  { id: 'btwinus', name: 'Btwinus', host: 'btwinus.com', mark: 'B', url: 'https://btwinus.com/', langUrl: { fr: 'https://btwinus.com/fr/' } },
  { id: 'offlinepixels', name: 'OfflinePixels', host: 'offlinepixels.com', mark: 'O', url: 'https://offlinepixels.com/' },
  { id: 'dotdecoded', name: 'DOTDecoded', host: 'dotdecoded.com', mark: 'D', url: 'https://dotdecoded.com/' },
];
