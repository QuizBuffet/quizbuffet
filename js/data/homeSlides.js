// The slides of the one banner slot at the top of the home page, in the order they show.
// Reorder: move a line. Remove a slide: delete its line. Hide the whole slot: leave the list empty.
// look picks the template in js/components/homeBanner/ (and its strings in js/i18n/en.js):
//   'stars-and-stripes' (U.S. Citizenship Test), 'toefl', 'road-signs' (US Road Signs Practice
//   Test; questions = its count in data/counts.json, signs = distinct `sign` ids in its bank:
//   update both when the bank changes), 'secplus' (Security+ SY0-801; questions = its count in
//   data/counts.json), 'codes' (Codes and Radio: tests = { slug: its count in data/counts.json }
//   for the three tests its note names), 'citizenship' (Citizenship category: tests = { slug: its
//   count in data/counts.json } for the five tests its note names), 'countdown' (New Year).
// href is where a click on the slide goes.
// Optional dates, checked in the visitor's browser, so a slide drops out with no new build:
//   from / to: 'MM-DD', a season that returns every year (it may run over New Year);
//   until: 'YYYY-MM-DD', the last day the slide shows at all.
// Run `npm run build:seo` after a change so the static index.html follows.
export const HOME_SLIDES = [
  { look: 'stars-and-stripes', href: '/us-citizenship-test/' },
  { look: 'toefl', href: '/toefl/' },
  { look: 'road-signs', href: '/us-road-signs-practice-test/', questions: 473, signs: 360 },
  { look: 'secplus', href: '/comptia-security-plus-sy0-801/', questions: 1900 },
  { look: 'codes', href: '/military-radio-basics/', tests: { 'military-radio-basics': 500, 'military-brevity-codes': 601, 'police-radio-codes': 328 } },
  { look: 'citizenship', href: '/us-citizenship-test/', tests: { 'us-citizenship-test': 300, 'canadian-citizenship-test': 820, 'australian-citizenship-test': 600, 'examen-civique-france': 700, einbuergerungstest: 914 } },
  { look: 'countdown', href: '#cert-list', from: '12-01', to: '01-07' },
];
