// URL of a course's offline manifest, written by scripts/build-offline.mjs. A saved course
// keeps its own copy under this URL in its cache: that copy is what was saved.
export function offlineMetaUrl(slug) {
  return `/data/offline/${slug}.json`;
}
