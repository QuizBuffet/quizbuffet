// The network check's answer from its parts: no signaling or no UDP is 'blocked', a symmetric
// NAT is 'likely-blocked', anything else 'ok'.
export function netVerdict(signaling, natType) {
  if (!signaling || natType === 'none') return 'blocked';
  return natType === 'symmetric' ? 'likely-blocked' : 'ok';
}
