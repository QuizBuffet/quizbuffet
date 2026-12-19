// Entry for the static /college/ page (scripts/build-college.mjs): wires the "Tell us which
// flavor you want first" buttons in #college-vote. The page's text stays in #seo-static.
import { renderCollegeVote } from './renderCollegeVote.js';

const box = document.getElementById('college-vote');
if (box) renderCollegeVote(box);
