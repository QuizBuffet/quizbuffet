// The share picture of /skills/manners/: the game's wine page, a white card with a RUDE stamp and the
// three answers. Never the book's author (trademark).
export function mannersOgSvg(n) {
  const serif = 'font-family="Libre Baskerville, Georgia, serif" font-weight="700"';
  const sans = 'font-family="Inter, Arial, sans-serif" font-weight="700"';
  const pill = (x, w, fill, ink, label) => `<rect x="${x}" y="452" width="${w}" height="68" rx="34" fill="${fill}"/><text x="${x + w / 2}" y="497" text-anchor="middle" ${sans} font-size="30" fill="${ink}">${label}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs><radialGradient id="g" cx="50%" cy="0%" r="90%"><stop offset="0" stop-color="#5E1C45"/><stop offset="1" stop-color="#3B0F2B"/></radialGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <text x="64" y="104" ${sans} font-size="30" fill="#E9C46A">QuizBuffet</text>
  <text x="60" y="232" ${serif} font-size="88" fill="#FFFFFF">Is this</text>
  <text x="60" y="334" ${serif} font-size="88" fill="#FFFFFF">rude?</text>
  <text x="64" y="404" ${sans} font-size="30" fill="#F3DDE5">${n} everyday situations, free</text>
  ${pill(64, 136, '#C23B2E', '#FFFFFF', 'Rude')}${pill(216, 126, '#2F6FD0', '#FFFFFF', 'Fine')}${pill(358, 206, '#E9A23B', '#2A0E1F', 'It depends')}
  <g transform="rotate(4 880 310)">
    <rect x="640" y="112" width="480" height="400" rx="28" fill="#22081A" transform="translate(0 10)"/>
    <rect x="640" y="112" width="480" height="400" rx="28" fill="#FFFFFF"/>
    <rect x="650" y="122" width="460" height="380" rx="20" fill="none" stroke="#D9B8C4" stroke-width="2"/>
    <text x="684" y="184" ${sans} font-size="20" letter-spacing="3" fill="#8A2D5C">THE SITUATION</text>
    <text ${serif} font-size="32" fill="#2A0E1F"><tspan x="684" y="256">In a dark theater,</tspan><tspan x="684" y="304">you check your</tspan><tspan x="684" y="352">messages at full</tspan><tspan x="684" y="400">brightness.</tspan></text>
    <g transform="rotate(8 1030 170)"><rect x="940" y="136" width="164" height="66" rx="10" fill="#FFFFFF" stroke="#C23B2E" stroke-width="6"/><text x="1022" y="181" text-anchor="middle" ${sans} font-size="34" letter-spacing="3" fill="#C23B2E">RUDE</text></g>
  </g>
</svg>`;
}
