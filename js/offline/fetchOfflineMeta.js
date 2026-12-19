// The live offline manifest for a course (or 'core'), straight from the network.
import { offlineMetaUrl } from './offlineMetaUrl.js';

export async function fetchOfflineMeta(slug) {
  const res = await fetch(offlineMetaUrl(slug), { cache: 'no-store' });
  if (!res.ok) throw new Error(`offline meta ${slug}: ${res.status}`);
  return res.json();
}
