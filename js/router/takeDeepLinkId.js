// Reads the ?q=<question id> deep link once and drops it from the address bar (utm and other
// params stay for the page_view), so a reload resumes the session instead of re-pinning.
export function takeDeepLinkId() {
  const params = new URLSearchParams(location.search);
  const id = params.get('q');
  if (id === null) return null;
  params.delete('q');
  const rest = params.toString();
  history.replaceState(history.state, '', location.pathname + (rest ? `?${rest}` : '') + location.hash);
  return id;
}
