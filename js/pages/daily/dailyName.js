// Display name of a daily: "CEH Daily" for a test, "Daily Mix" for the site-wide one.
import { dailyShortName } from './dailyShortName.js';
import { t } from '../../i18n/t.js';

export function dailyName(cert) {
  return cert ? t('daily.testName', { name: dailyShortName(cert) }) : t('daily.mixName');
}
