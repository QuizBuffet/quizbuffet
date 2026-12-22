// The "Ask a friend" message: test name, question, the four choices with letters, and a link to
// that exact question (and, for a question with a sign, a line saying the link shows it). Never
// the answer. Question content stays in the test's language; the
// frame (ask.text) is in the page's. Kept under ASK.MAX characters so the wa.me link opens on
// every phone: choices first get trimmed, then the question; the link is always whole.
import { t } from '../../i18n/t.js';
import { trimText } from './trimText.js';

const ASK = { MAX: 1500, CHOICE: 220, CHOICE_MIN: 90, CODE: 300, QUESTION_MIN: 200 };

function choicesText(answers, max) {
  return answers.map(a => `${a.id.toUpperCase()}. ${trimText(a.text, max)}${a.code ? ` ${trimText(a.code, 80)}` : ''}`).join('\n');
}

export function askFriendText(question, name, url) {
  let choices = choicesText(question.answers, ASK.CHOICE);
  const frame = q => t('ask.text', { name, question: q, choices, url });
  if (frame('').length + ASK.QUESTION_MIN > ASK.MAX) choices = choicesText(question.answers, ASK.CHOICE_MIN);
  const raw = String(question.code || '').trim();
  const code = raw ? `\n\`\`\`\n${raw.length > ASK.CODE ? `${raw.slice(0, ASK.CODE - 3)}...` : raw}\n\`\`\`` : '';
  // A sign cannot travel in the text: one line describes its look (the alt, never its meaning) and
  // says the link shows it.
  const sign = question.sign ? `${t('ask.sign', { alt: question._sign?.[2] || t('sign.alt') })}\n` : '';
  const room = Math.max(ASK.QUESTION_MIN, ASK.MAX - frame('').length - code.length - sign.length);
  return frame(sign + trimText(question.text, room) + code);
}
