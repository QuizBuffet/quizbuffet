// Acronym pages (/<slug>/acronyms/, scripts/build-acronym-pages.mjs): a live test gets one when its
// acronym list (js/data/acronyms/<slug>.js) has at least MIN usable entries. The cert page then shows
// only the first PREVIEW entries of the list and links the page for the rest.
export const ACRO_PAGE = { SLUG: 'acronyms', MIN: 20, PREVIEW: 30 };
