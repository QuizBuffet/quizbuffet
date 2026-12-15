// Exams listed with the live certs that are NOT manifest certs: each has its own hand-built
// section (pages, data and build script of its own) and no question bank in data/certifications.
// Read by the home list, the footer, the quick-search bar and scripts/build-seo.mjs (static home
// grid, ItemList, practice-tests hub, llms files, feed). Never add these slugs to _manifest.js:
// build:seo would then write a cert landing page and domain pages over the hand-built section.
// `href` is the section's landing page; `labelKey` is the i18n key shown where a cert shows its
// question count; `keywords` are extra search words; `added` is the day the section went live.
export const EXTRA_EXAMS = [
  {
    slug: 'toefl',
    href: '/toefl/',
    name: 'TOEFL iBT',
    code: 'TOEFL iBT',
    vendor: 'ETS',
    category: 'Language',
    keywords: 'english language test',
    tagline: 'Full-length English test in the 2026 format: Reading, Listening, Writing, and Speaking',
    labelKey: 'exam.fullLengthTest',
    added: '2026-12-12',
    domains: [],
  },
];
