// Entry point for the domain route: shows progress, stats, and action buttons for a single domain
import { renderAd } from '../../components/ad/renderAd.js';
import { loadDomain } from '../../loader/loadDomain.js';
import { certifications } from '../../data/certifications/index.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { getRouteParams } from '../../router/initRouter.js';
import { renderDomainHeader } from './renderDomainHeader.js';
import { renderDomainProgress } from './renderDomainProgress.js';
import { renderDomainActions } from './renderDomainActions.js';
import { renderSessionHistory } from './renderSessionHistory.js';
import { renderWeakSpots } from './renderWeakSpots.js';
import { renderModeEntry } from '../../components/supercharge/renderModeEntry.js';
import { renderOfflineSave } from '../../offline/renderOfflineSave.js';
import { renderStarredEntry } from '../../components/starred/renderStarredEntry.js';
import { setMeta } from '../../components/meta/setMeta.js';
import { setJsonLd } from '../../components/meta/setJsonLd.js';
import { renderWhatsappShare } from '../../components/share/renderWhatsappShare.js';
import { t } from '../../i18n/t.js';

export async function init() {
  renderAd('ad-top');
  const { cert: certSlug, domain: domainSlug } = getRouteParams();
  const storageKey = certSlug ? `${certSlug}--${domainSlug}` : domainSlug;

  const certMeta   = certifications.find(c => c.slug === certSlug);
  const domainMeta = certMeta?.domains.find(d => d.slug === domainSlug);
  const certBack   = certSlug ? `/${certSlug}/` : '/';
  const quizUrl    = `/${certSlug}/${domainSlug}/quiz/`;

  if (!certMeta || !domainMeta) {
    document.getElementById('domain-header').innerHTML = `<p>${t('domain.notFound')} <a href="${certBack}">${t('common.back')}</a></p>`;
    // J11: #app now has real content; safe to hide the static #seo-static fallback (see the
    // comment on this page's <head> script in build-seo.mjs for why this isn't done eagerly).
    document.documentElement.classList.add('js');
    setJsonLd(null);
    renderAd('ad-bottom');
    return;
  }

  const questions = await loadDomain(certSlug, domainSlug, certMeta);

  const vars = { domain: domainMeta.name, name: certMeta.name, code: certMeta.code, count: questions.length };
  setMeta(t('domain.metaTitle', vars), t('domain.metaDesc', vars));
  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Quiz', 'LearningResource'],
        'name': t('domain.ldName', vars),
        'description': t('domain.ldDesc', vars),
        'url': `https://quizbuffet.com/${certSlug}/${domainSlug}/`,
        'numberOfQuestions': questions.length,
        'educationalLevel': 'Professional',
        'learningResourceType': t('domain.ldType'),
        'teaches': domainMeta.name,
        'about': [
          { '@type': 'Thing', 'name': certMeta.name },
          { '@type': 'Thing', 'name': domainMeta.name },
        ],
        'provider': { '@type': 'EducationalOrganization', 'name': 'QuizBuffet', 'url': 'https://quizbuffet.com' },
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
        'keywords': t('domain.ldKeywords', vars),
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': 'https://quizbuffet.com/' },
          { '@type': 'ListItem', 'position': 2, 'name': certMeta.name, 'item': `https://quizbuffet.com/${certSlug}/` },
          { '@type': 'ListItem', 'position': 3, 'name': domainMeta.name, 'item': `https://quizbuffet.com/${certSlug}/${domainSlug}/` },
        ],
      },
    ],
  });
  const prog      = getDomainProgress(storageKey);

  renderDomainHeader(certMeta, domainMeta, certBack);
  // J11: #app now has real content; safe to hide the static #seo-static fallback (see the
  // comment on this page's <head> script in build-seo.mjs for why this isn't done eagerly).
  document.documentElement.classList.add('js');
  renderDomainProgress(prog, questions.length);
  renderDomainActions(storageKey, prog, questions, quizUrl);
  renderModeEntry(certSlug, domainSlug);
  renderStarredEntry(certMeta, domainSlug, questions.map(q => q.id));
  renderOfflineSave(certSlug);
  renderSessionHistory(storageKey);
  renderWeakSpots(storageKey, questions);
  renderWhatsappShare(document.getElementById('domain-share'), 'domain', certSlug, domainSlug);
  renderAd('ad-bottom');
}
