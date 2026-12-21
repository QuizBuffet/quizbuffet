// The "Why?" link under a practice explanation: one plain link to the page that teaches the
// question's topic, its own domain page /<cert>/<domain>/ (mixed quizzes use the question's own
// domain via reportQid, never mix). Only practice passes { why: true } to renderExplanation.
import { reportQid } from '../reportQuestion/reportQid.js';
import { certifications } from '../../data/certifications/index.js';
import { t } from '../../i18n/t.js';
import { escAttr } from '../homeCats/escAttr.js';
import { bindWhyLink } from './bindWhyLink.js';

export function whyLinkHtml(question) {
  const ref = reportQid(question);
  if (!ref) return '';
  const cert = certifications.find(c => c.slug === ref.cert);
  const dom = cert && (cert.domains || []).find(d => d.slug === ref.domain);
  const name = (dom && dom.name) || question.name || ref.domain;
  bindWhyLink();
  return `<p class="why"><a class="why-a" href="/${ref.cert}/${ref.domain}/" data-why="${ref.qid}">${escAttr(t('why.link', { domain: name }))}</a></p>`;
}
