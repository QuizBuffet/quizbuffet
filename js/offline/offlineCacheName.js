// Cache name for a saved course ('core' is the shared app shell every saved course needs).
// sw.js keeps every cache with these prefixes when a deploy renames its own cache.
export function offlineCacheName(slug) {
  return slug === 'core' ? 'qb-offline-core' : `qb-course-${slug}`;
}
