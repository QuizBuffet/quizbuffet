// Entry point for the home route: wires search input to cert list filter
import { renderHero } from './renderHero.js';
import { renderNewYear } from '../../components/newYear/renderNewYear.js';
import { initHomeBanner } from '../../components/homeBanner/initHomeBanner.js';
import { initJumbotron } from '../../components/jumbotron/initJumbotron.js';
import { renderFeatured } from './renderFeatured.js';
import { renderHomeSponsor } from './renderHomeSponsor.js';
import { renderComingSoonMarquee } from './renderComingSoonMarquee.js';
import { renderCertList } from './renderCertList.js';
import { searchHome } from './searchHome.js';
import { renderAd } from '../../components/ad/renderAd.js';
import { renderTotalBadge } from '../../components/totalBadge/renderTotalBadge.js';
import { certifications } from '../../data/certifications/index.js';
import { EXTRA_EXAMS } from '../../data/certifications/extraExams.js';
import { setMeta } from '../../components/meta/setMeta.js';
import { setJsonLd } from '../../components/meta/setJsonLd.js';
import { initFloatingEmoji } from '../../components/floatingEmoji/floatingEmoji.js';
import { loadComingSoon } from '../../data/comingSoon/loadComingSoon.js';
import { renderHomeSaved } from '../../offline/renderHomeSaved.js';
import { renderHomeContinue } from '../../components/homeContinue/renderHomeContinue.js';

export async function init() {
  setMeta(
    'QuizBuffet: Free Certification Practice Tests',
    'Free, no-account practice tests for CompTIA, AWS, Azure, Cisco, CISSP, OSHA, CDL, FAA Part 107, EMT, CNA, Real Estate, ServSafe, and dozens more high-demand certifications. Domain-by-domain quizzes with instant feedback.'
  );
  setJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    'name': 'QuizBuffet',
    'url': 'https://quizbuffet.com',
    'description': 'Free practice tests for high-demand IT, cybersecurity, cloud, healthcare, trades, transportation, and finance certifications. Domain-organized quizzes with instant feedback and progress tracking. No account required.',
    'applicationCategory': 'EducationalApplication',
    'operatingSystem': 'Any',
    'featureList': 'Domain-by-domain quizzes, progress tracking, instant feedback, explanations, no account required',
    'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
    'provider': { '@type': 'EducationalOrganization', 'name': 'QuizBuffet', 'url': 'https://quizbuffet.com', 'parentOrganization': { '@type': 'Organization', 'name': 'Artivico Lab', 'url': 'https://artivicolab.com/' } },
  });

  const comingSoon = await loadComingSoon();

  renderComingSoonMarquee(comingSoon);
  initHomeBanner();
  renderNewYear();
  // The list also carries the exams that have their own section (TOEFL); everything else on the
  // page (featured, counts, random domain) stays on the manifest certs only.
  const exams = [...certifications, ...EXTRA_EXAMS];
  const list = filter => renderCertList(exams, comingSoon, filter);
  renderHero(comingSoon, filter => searchHome(filter, list));
  initJumbotron();
  renderHomeSponsor();
  renderHomeContinue();
  renderHomeSaved();
  renderFeatured(null, certifications);
  renderAd('ad-top');
  renderTotalBadge('total-badge');
  const q = new URLSearchParams(location.search).get('q') || '';
  searchHome(q, list);
  if (q) { const input = document.getElementById('domain-search'); if (input) input.value = q; }
  renderAd('ad-bottom');
  initFloatingEmoji();
}
