import { renderStorageStats } from './renderStorageStats.js';
import { renderStorageView } from './renderStorageView.js';
import { renderResetButtons } from './renderResetButtons.js';
import { renderCertRadars } from './renderCertRadars.js';
import { renderProgressMaps } from '../../components/progressMap/renderProgressMaps.js';
import { renderSavedCourses } from '../../offline/renderSavedCourses.js';
import { renderStarredProgress } from '../../components/starred/renderStarredProgress.js';
import { setMeta } from '../../components/meta/setMeta.js';
import { t } from '../../i18n/t.js';

export function init() {
  setMeta(t('progress.metaTitle'), t('progress.metaDesc'), { noindex: true });

  function render() {
    renderStorageStats();
    renderProgressMaps();
    renderCertRadars();
    renderStorageView(render);
    renderResetButtons(render);
    renderStarredProgress();
    renderSavedCourses();
  }

  render();
}
