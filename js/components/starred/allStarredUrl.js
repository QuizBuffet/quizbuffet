// Where "Practice all starred" plays: the mixed quiz URL of the first test with stars, with
// ?starred=all (initQuiz hands it to pages/quiz/starred/initStarredAll.js, one session over the
// stars of every test). Null when nothing is starred.
export function allStarredUrl(list) {
  return list.length ? `/${list[0].cert.slug}/mix/?starred=all` : null;
}
