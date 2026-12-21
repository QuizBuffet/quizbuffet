// Listen mode choices: speeds, thinking pauses (seconds) and the default pause, the gaps
// between parts, and the reading speed used only for the "about N minutes per 20" estimate
// (CPS: characters a voice reads per second at 1x, a typical figure; the line says "about").
export const LISTEN = {
  RATES: [0.75, 1, 1.25, 1.5],
  PAUSES: [3, 5, 10],
  PAUSE: 5,
  GAP_MS: 900,
  BEAT_Q_MS: 1500,
  BEAT_OPT_MS: 500,
  CPS: 15,
  PER: 20,
};
