// Persists the last answered question (and the choice order it was shown in) to sessionStorage
// so the explanation survives a reload in the same order; cleared only on Next
export function saveWrongAnswer(domainSlug, questionId, chosen, order) {
  sessionStorage.setItem(`qbs_${domainSlug}_wrong`, JSON.stringify({ questionId, chosen, order }));
  sessionStorage.removeItem(`qbs_${domainSlug}_shown`);
}
