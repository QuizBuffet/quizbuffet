// One Supercharge tile: its art, name and one line. A link when it can be played (attrs carries
// data-mode or data-open-embed), else a plain block with a Locked badge and the unlock rule.
import { t } from '../../../i18n/t.js';

const LOCK = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2h1v11H6V10zm2 0h6V8a3 3 0 0 0-6 0z" fill="currentColor"/></svg>';

export function wsTileHtml({ cls, art, name, line, href, attrs = '', locked = false }) {
  const body = `${art}<span class="ws-name">${name}</span><span class="ws-tline">${line}</span>`;
  return locked
    ? `<div class="ws-tile ${cls} ws-locked"><span class="ws-lock">${LOCK}${t('cert.waysLocked')}</span>${body}</div>`
    : `<a class="ws-tile ${cls}" href="${href}"${attrs}>${body}</a>`;
}
