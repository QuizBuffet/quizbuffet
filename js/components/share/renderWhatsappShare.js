// Plain "Share on WhatsApp" link (wa.me, no SDK): text in the page's language, with the
// canonical quizbuffet.com URL of the cert or domain. Pass score for a results screen, or a
// finished message (Sudden Death: its own text and link) as custom.
import { certifications } from '../../data/certifications/index.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { t } from '../../i18n/t.js';

export function renderWhatsappShare(el, placement, certSlug, domainSlug = '', score = null, custom = null) {
  const cert = certifications.find(c => c.slug === certSlug);
  if (!el || !cert) return;
  const dom = cert.domains.find(d => d.slug === domainSlug);
  const url = `https://quizbuffet.com/${cert.slug}/${dom ? `${dom.slug}/` : ''}`;
  const name = dom ? dom.name : cert.name;
  const text = custom || (score
    ? t('share.scoreText', { correct: score.correct, answered: score.answered, name, url })
    : t('share.pageText', { name, url }));
  el.innerHTML = `<p class="quiz-meta"><a href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener">${t('share.whatsapp')}</a></p>`;
  el.querySelector('a').addEventListener('click', () => {
    trackEvent('share', { method: 'whatsapp', cert: cert.slug, domain: dom ? dom.slug : (domainSlug === '__mix__' ? 'mix' : ''), placement });
  });
}
