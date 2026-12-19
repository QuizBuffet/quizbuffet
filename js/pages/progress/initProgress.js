import { renderStorageStats } from './renderStorageStats.js';
import { renderStorageView } from './renderStorageView.js';
import { renderResetButtons } from './renderResetButtons.js';
import { renderCertRadars } from './renderCertRadars.js';
import { renderSavedCourses } from '../../offline/renderSavedCourses.js';
import { setMeta } from '../../components/meta/setMeta.js';
import { t } from '../../i18n/t.js';

export function init() {
  setMeta(t('progress.metaTitle'), t('progress.metaDesc'), { noindex: true });

  function render() {
    renderStorageStats();
    renderCertRadars();
    renderStorageView(render);
    renderResetButtons(render);
    renderSavedCourses();
  }

  render();
}
