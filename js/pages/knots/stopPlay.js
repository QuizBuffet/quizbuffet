// Stops the step player (see playSteps).
export function stopPlay(ctx) {
  clearInterval(ctx.timer);
  ctx.timer = 0;
}
