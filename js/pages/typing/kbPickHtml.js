// The keyboard choice (QWERTY or AZERTY): the lessons, the keyboard guide and the finger hints
// follow it. Buttons with aria-pressed; the choice is kept in qb_typing.kb.
import { t } from '../../i18n/t.js';
import { TYPING_KBS } from '../../data/typingKeys.js';
import { kbOf } from './kbOf.js';

export function kbPickHtml(ctx) {
  const kb = kbOf(ctx);
  return `<div class="typ-kbpick" role="group" aria-label="${t('typ.kbLabel')}">
      <span class="typ-kbpick-l" aria-hidden="true">${t('typ.kbLabel')}</span>${TYPING_KBS.map(id => `
      <button type="button" class="typ-kbbtn" data-kb="${id}" aria-pressed="${id === kb}">${t(`typ.kb.${id}`)}</button>`).join('')}
    </div>`;
}
