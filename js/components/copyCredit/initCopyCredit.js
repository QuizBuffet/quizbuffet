// Copying quiz content (question, answers, explanations, review rows, static sample
// questions) adds one "From QuizBuffet.com: <link>" line under the copied text. Copying is
// never blocked; other selections, and selections in form fields, are left to the browser.
import { selectedQuestionRef } from './selectedQuestionRef.js';
import { questionLink } from './questionLink.js';
import { t } from '../../i18n/t.js';

const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function initCopyCredit() {
  document.addEventListener('copy', e => {
    const el = document.activeElement;
    if (!e.clipboardData || (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)))) return;
    const sel = document.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    const text = sel.toString();
    const ref = text.trim() ? selectedQuestionRef(sel) : '';
    if (!ref) return;
    const url = questionLink(ref);
    const box = document.createElement('div');
    for (let i = 0; i < sel.rangeCount; i++) box.appendChild(sel.getRangeAt(i).cloneContents());
    e.clipboardData.setData('text/plain', `${text}\n\n${t('copy.credit', { url })}`);
    e.clipboardData.setData('text/html', `${box.innerHTML}<p>${t('copy.credit', { url: `<a href="${esc(url)}">${esc(url)}</a>` })}</p>`);
    e.preventDefault();
  });
}
