// Paints ink strokes (points [x, y, ms] from 0 to 1 across the w x h box) on a 2D canvas context:
// one path per stroke, so a stroke never darkens itself, while strokes laid over each other build
// up tone, as pencil and pen hatching do. A tap paints a dot.
export function drawStrokes(g, strokes, w, h, lw, alpha) {
  g.save();
  g.globalAlpha = alpha;
  g.strokeStyle = '#16181f';
  g.fillStyle = '#16181f';
  g.lineWidth = lw;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  for (const st of strokes) {
    if (!st.length) continue;
    g.beginPath();
    if (st.length === 1) {
      g.arc(st[0][0] * w, st[0][1] * h, lw / 2, 0, Math.PI * 2);
      g.fill();
      continue;
    }
    g.moveTo(st[0][0] * w, st[0][1] * h);
    for (let i = 1; i < st.length; i++) g.lineTo(st[i][0] * w, st[i][1] * h);
    g.stroke();
  }
  g.restore();
}
