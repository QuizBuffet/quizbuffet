// The question line for a question kind (also used by the build for the static samples).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { elementOf } from './elementOf.js';

export function promptHtml(q) {
  const el = elementOf(q.z);
  if (q.kind === 'sym') return `<p class="pt-ask">${esc(t('pt.qSym'))}</p><p class="pt-big" translate="no">${esc(el.s)}</p>`;
  if (q.kind === 'name') return `<p class="pt-ask">${esc(t('pt.qName'))}</p><p class="pt-big pt-bigname">${esc(el.n)}</p>`;
  if (q.kind === 'num') return `<p class="pt-ask">${esc(t('pt.qNum'))}</p><p class="pt-big">${el.z}</p>`;
  return `<p class="pt-ask">${esc(t('pt.qFind'))}</p><p class="pt-big pt-bigname">${esc(el.n)}</p>`;
}
