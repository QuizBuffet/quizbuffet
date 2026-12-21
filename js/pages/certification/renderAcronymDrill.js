// The cert page's two match games (Acronym match, Service match), each with its numbered section
// header; the "N left" hint sits in the header's note.
import { renderMatchDrill } from '../../components/matchDrill/renderMatchDrill.js';
import { cpHeadHtml } from './cpHeadHtml.js';
import { t } from '../../i18n/t.js';

export function renderAcronymDrill(items) {
  renderMatchDrill({
    mountId: 'acronym-drill',
    heading: t('drill.acronymTitle'),
    head: hint => cpHeadHtml(t('drill.acronymTitle'), 'acronym-match', hint),
    items,
    hintNoun: 'acronym',
    soundProfile: 'acronym',
  });
}

export function renderServiceDrill(items) {
  renderMatchDrill({
    mountId: 'service-drill',
    heading: t('drill.serviceTitle'),
    head: hint => cpHeadHtml(t('drill.serviceTitle'), 'service-match', hint),
    items,
    hintNoun: 'service',
    soundProfile: 'service',
  });
}
