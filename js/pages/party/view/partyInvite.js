// The lobby's invite buttons: Copy invite link (clipboard, the button says "Link copied" for a
// moment) and Share (the phone's share sheet with the join link and the room code). A cancelled
// share sheet or a blocked clipboard changes nothing.
import { t } from '../../../i18n/t.js';

export function partyInvite(btn, view) {
  if (btn.dataset.local === 'share') {
    navigator.share?.({ title: t('mode.social'), text: t('party.shareText', { name: view.name, code: view.code }), url: view.link }).catch(() => {});
    return;
  }
  const label = btn.textContent;
  navigator.clipboard?.writeText(view.link).then(() => {
    btn.textContent = t('party.copied');
    setTimeout(() => { if (btn.isConnected) btn.textContent = label; }, 1800);
  }).catch(() => {});
}
