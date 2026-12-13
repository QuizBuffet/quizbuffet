// Small country flag shown before a cert's name when the cert sets `country` (ISO 3166
// alpha-2). One SVG per country in icons/flags/<cc>.svg; no emoji flags (Windows shows
// letters instead). Certs without a country get an empty string, so their markup is unchanged.
import { t } from '../../i18n/t.js';

export function flagHTML(country, lang) {
  const cc = String(country || '').toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return '';
  const alt = lang ? t(`country.${cc}`, {}, lang) : t(`country.${cc}`);
  return `<img src="/icons/flags/${cc.toLowerCase()}.svg" width="20" height="15" alt="${alt}" class="cert-flag" style="display:inline-block;vertical-align:-1px;margin-right:6px;border-radius:2px">`;
}
