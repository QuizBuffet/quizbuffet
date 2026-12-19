// Entry for the static /teachers/ page (scripts/build-teachers.mjs): the class quiz builder in
// #teach-app and "Add up results" in #teach-results. The page's text stays in #seo-static.
import { renderBuilder } from './renderBuilder.js';
import { renderResults } from './renderResults.js';
import { teachCss } from './teachCss.js';

function initTeachers() {
  teachCss();
  const app = document.getElementById('teach-app');
  const res = document.getElementById('teach-results');
  if (res) renderResults(res);
  if (app) renderBuilder(app);
}

initTeachers();
