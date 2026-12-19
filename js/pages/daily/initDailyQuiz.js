// A test's own daily on the SPA quiz URL /<cert>/mix/?mode=daily (entered from initQuiz.js when
// <body data-mode="daily">): sets the title and breadcrumbs, then opens the daily in the shell.
import { setMeta } from '../../components/meta/setMeta.js';
import { setJsonLd } from '../../components/meta/setJsonLd.js';
import { openDaily } from './openDaily.js';
import { t } from '../../i18n/t.js';

export async function initDailyQuiz(certMeta) {
  const home = 'https://quizbuffet.com';
  setMeta(t('daily.title', { name: certMeta.name }), t('daily.metaDesc', { name: certMeta.name }));
  setJsonLd({
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: t('common.home'), item: `${home}/` },
      { '@type': 'ListItem', position: 2, name: certMeta.name, item: `${home}/${certMeta.slug}/` },
    ],
  });
  await openDaily(certMeta.slug, 'quiz');
}
