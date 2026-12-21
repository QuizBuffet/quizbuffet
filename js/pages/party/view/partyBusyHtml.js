// Three dots that pulse while something is on its way (checking the network, connecting,
// waiting for the host). Decorative; still with prefers-reduced-motion.
export function partyBusyHtml() {
  return '<span class="pt-busy" aria-hidden="true"><i></i><i></i><i></i></span>';
}
