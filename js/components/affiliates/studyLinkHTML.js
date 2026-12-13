// One sponsored study link with its provider badge.
import { t } from '../../i18n/t.js';

const BADGES = {
  udemy:   'Udemy',
  amazon:  'Amazon',
  comptia: 'CompTIA',
  intuit:  'Intuit',
};

export function studyLinkHTML(a) {
  return `
          <a href="${a.url}" class="affiliate-link affiliate-${a.provider}" target="_blank" rel="nofollow sponsored noopener noreferrer">
            <span class="affiliate-badge affiliate-badge-${a.provider}">${a.provider === 'lab' ? t('aff.badgeLab') : (BADGES[a.provider] || a.provider)}</span>
            ${a.label} →
          </a>`;
}
