// The "Ask a friend" row for one practice question: a WhatsApp link (wa.me, no SDK) whose text
// holds the question, the four choices and a link to that question, never the answer; plus
// "Other apps" (the phone's share sheet) where navigator.share exists. placement is
// 'before_answer' or 'after_answer'. Clicks go through one delegated listener (bindAskFriend.js).
import { reportQid } from '../reportQuestion/reportQid.js';
import { certifications } from '../../data/certifications/index.js';
import { t } from '../../i18n/t.js';
import { askFriendLink } from './askFriendLink.js';
import { askFriendText } from './askFriendText.js';
import { bindAskFriend } from './bindAskFriend.js';

const BUBBLE = '<svg class="af-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M12 3C6.9 3 3 6.6 3 11c0 2 .8 3.8 2.2 5.2L4.5 20.5l4.1-1.6c1.1.4 2.2.6 3.4.6 5.1 0 9-3.6 9-8s-3.9-8.5-9-8.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.6 9.4a2.4 2.4 0 1 1 3.4 2.2c-.6.3-1 .8-1 1.4v.4M12 16.2v.1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

export function askFriendHtml(question, placement) {
  const ref = reportQid(question);
  if (!ref) return '';
  const cert = certifications.find(c => c.slug === ref.cert);
  const text = askFriendText(question, cert ? cert.name : ref.cert, askFriendLink(ref.cert, ref.domain, question.id));
  bindAskFriend();
  const other = typeof navigator !== 'undefined' && navigator.share
    ? `<button type="button" class="af-other">${t('ask.other')}</button>` : '';
  return `<div class="af" data-af="${ref.qid}" data-af-at="${placement}">
    <a class="af-wa" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener" title="${t('ask.title')}">${BUBBLE}<span>${t('ask.button')}</span></a>${other}
  </div>`;
}
