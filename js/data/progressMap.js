// Progress map and ready meter rules (js/components/progressMap/). Percentages are 0-100.
export const PM = {
  MIN: 10,      // answered questions in a topic before its reading counts as steady
  WEAK_MIN: 3,  // answered questions before a topic can be named the weakest
  STRONG: 80,   // topic score for green (strong)
  SHAKY: 65,    // topic score for yellow (shaky); below it is red (weak)
  READY: 80,    // readiness for "Looks ready" (and no red topic)
};
