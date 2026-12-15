// The one test featured in the big banner at the top of the home page.
// Change it: point slug at another live test and rewrite the four home.featuredTest.* strings
// in js/i18n/en.js (then every other language file, see CLAUDE.md "Languages").
// Remove it: set FEATURED_TEST to null.
// Either way run `npm run build:seo` afterwards so the static index.html follows.
// look: 'stars-and-stripes' draws the flag band (.usj-band in css/style.css); '' leaves it plain.
export const FEATURED_TEST = { slug: 'us-citizenship-test', look: 'stars-and-stripes' };
