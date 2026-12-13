import { renderMatchDrill } from '../../components/matchDrill/renderMatchDrill.js';
import { t } from '../../i18n/t.js';

export function renderAcronymDrill(items) {
  renderMatchDrill({
    mountId: 'acronym-drill',
    heading: t('drill.acronymTitle'),
    items,
    hintNoun: 'acronym',
    soundProfile: 'acronym',
  });
}

export function renderServiceDrill(items) {
  renderMatchDrill({
    mountId: 'service-drill',
    heading: t('drill.serviceTitle'),
    items,
    hintNoun: 'service',
    soundProfile: 'service',
  });
}
