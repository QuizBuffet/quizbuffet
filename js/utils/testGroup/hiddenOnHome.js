// Test groups: a member that is not the lead stays off the home list (cards, static grid, ItemList)
// while its group's lead is live. Search still finds it.
export function hiddenOnHome(cert, certs) {
  if (!cert.group || cert.groupLead) return false;
  return certs.some(c => c.group === cert.group && c.groupLead);
}
