// Test groups (see "Test groups" in CLAUDE.md): the live members of a cert's group, lead first,
// then manifest order. certs is the live list (the light index in the browser, the manifest certs
// in the build), so a member that is not live yet is simply not in it. [] when the cert has no
// group or the group has fewer than two live members.
export function groupMembers(cert, certs) {
  if (!cert || !cert.group) return [];
  const members = certs.filter(c => c.group === cert.group);
  if (members.length < 2) return [];
  return [...members.filter(c => c.groupLead), ...members.filter(c => !c.groupLead)];
}
