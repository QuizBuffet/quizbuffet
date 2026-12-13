// Primary Udemy link for a cert: its udemyCourseUrl if set, else a Udemy search by code + name.
// The search label uses the cert name (trailing "(CODE)" dropped) so non-IT certs read naturally.
import { udemyDeepLink } from './udemyDeepLink.js';
import { t } from '../../i18n/t.js';

export function udemyCourseLink(cert) {
  if (cert.udemyCourseUrl) {
    return { provider: 'udemy', label: t('common.udemyTopRated', { code: cert.code }), url: udemyDeepLink(cert.udemyCourseUrl) };
  }
  const search = `https://www.udemy.com/courses/search/?q=${encodeURIComponent(`${cert.code} ${cert.name}`)}`;
  return { provider: 'udemy', label: t('common.udemyCourses', { name: cert.name.replace(/\s*\([^)]*\)$/, '') }), url: udemyDeepLink(search) };
}
