// How a protocol is named in the Ports drill: "SSH (Secure Shell)", or just "Telnet".
export function portLabel(p) {
  return p.abbr === p.name ? p.name : `${p.abbr} (${p.name})`;
}
