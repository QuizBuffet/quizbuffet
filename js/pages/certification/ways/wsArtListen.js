// Listen tile art: a green play button and a static waveform. Decorative.
const BARS = [10, 18, 12, 26, 34, 22, 40, 30, 46, 28, 36, 20, 30, 14, 24, 32, 18, 26, 12, 16];

export function wsArtListen() {
  const bars = BARS.map((h, i) => `<i style="height:${h}px"${i % 3 === 1 ? ' class="d"' : ''}></i>`).join('');
  return `<span class="ws-art ws-art-listen" aria-hidden="true"><span class="ws-play"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5v14l11-7z" fill="currentColor"/></svg></span><span class="ws-wave">${bars}</span></span>`;
}
