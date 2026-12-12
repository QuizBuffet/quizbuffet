// One sponsored study link with its provider badge.
const BADGES = {
  udemy:   'Udemy',
  amazon:  'Amazon',
  comptia: 'CompTIA',
  intuit:  'Intuit',
  lab:     'Lab',
};

export function studyLinkHTML(a) {
  return `
          <a href="${a.url}" class="affiliate-link affiliate-${a.provider}" target="_blank" rel="nofollow sponsored noopener noreferrer">
            <span class="affiliate-badge affiliate-badge-${a.provider}">${BADGES[a.provider] || a.provider}</span>
            ${a.label} →
          </a>`;
}
