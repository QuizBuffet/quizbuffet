// The slides of the home page jumbotron (js/components/jumbotron/), in the order they show.
// id: the slide, its tab, its demo (jumboDemoHtml.js) and its strings (jumbo.<id>.* in js/i18n).
// links: the buttons on the slide; the first is the big one. mode goes to the jumbotron_click
// event; label is an i18n key, {test} in it is JUMBO_TEST_NAME. pick adds "or pick your test".
// Run `npm run build:seo` after a change so the static index.html follows.
export const JUMBO_TEST = 'comptia-security-plus';
export const JUMBO_TEST_NAME = 'Security+';
// The road signs slide starts practice on its own test (the first test whose questions show a sign).
export const JUMBO_SIGNS_TEST = 'us-road-signs-practice-test';
// The new Security+ version (SY0-801) slide starts its own mixed quiz.
export const JUMBO_NEW_SEC_TEST = 'comptia-security-plus-sy0-801';

const mix = mode => `/${JUMBO_TEST}/mix/${mode ? `?mode=${mode}` : ''}`;

export const JUMBO_SLIDES = [
  { id: 'practice', pick: true, links: [{ mode: 'practice', href: mix(), label: 'jumbo.practice.cta' }] },
  { id: 'flashcards', pick: true, links: [{ mode: 'flashcards', href: mix('flashcards'), label: 'jumbo.flashcards.cta' }] },
  { id: 'social', pick: true, links: [{ mode: 'social', href: mix('social'), label: 'jumbo.social.cta' }] },
  { id: 'signs', pick: true, links: [{ mode: 'road-signs', href: `/${JUMBO_SIGNS_TEST}/mix/`, label: 'jumbo.signs.cta' }] },
  { id: 'secplus', pick: true, links: [{ mode: 'sy0-801', href: `/${JUMBO_NEW_SEC_TEST}/mix/`, label: 'jumbo.secplus.cta' }] },
  { id: 'supercharge', pick: true, links: [
    { mode: 'sudden-death', href: mix('sudden-death'), label: 'jumbo.supercharge.cta' },
    { mode: 'listen', href: mix('listen'), label: 'jumbo.supercharge.listen' },
    { mode: 'word-scramble', href: mix('word-scramble'), label: 'jumbo.supercharge.scramble' },
  ] },
  { id: 'daily', links: [{ mode: 'daily', href: '/daily/', label: 'jumbo.daily.cta' }] },
  { id: 'offline', pick: true, links: [{ mode: 'offline', href: `/${JUMBO_TEST}/`, label: 'jumbo.offline.cta' }] },
  { id: 'teachers', links: [{ mode: 'teachers', href: '/teachers/', label: 'jumbo.teachers.cta' }] },
];
