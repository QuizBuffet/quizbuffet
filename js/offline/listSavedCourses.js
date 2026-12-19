// Every course saved on this device: [{ slug, name, date, bytes, version }], by name.
import { readSavedMeta } from './readSavedMeta.js';

export async function listSavedCourses() {
  if (!('caches' in window)) return [];
  const slugs = (await caches.keys()).filter(k => k.startsWith('qb-course-')).map(k => k.slice(10));
  const metas = await Promise.all(slugs.map(readSavedMeta));
  return metas.filter(Boolean).sort((a, b) => String(a.name).localeCompare(String(b.name)));
}
