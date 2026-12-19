// One document listener (installed once) for every "Ask a friend" row: the WhatsApp link opens
// on its own (a real link), "Other apps" opens the phone's share sheet with the same text.
import { injectAskFriendCss } from './injectAskFriendCss.js';
import { sendAskFriend } from './sendAskFriend.js';

let bound = false;

export function bindAskFriend() {
  if (bound) return;
  bound = true;
  injectAskFriendCss();
  document.addEventListener('click', e => {
    const el = e.target.closest?.('.af a, .af button');
    if (!el) return;
    const box = el.closest('.af');
    if (el.classList.contains('af-wa')) { sendAskFriend(box, 'whatsapp'); return; }
    const text = new URL(box.querySelector('.af-wa').href).searchParams.get('text');
    navigator.share({ text }).then(() => sendAskFriend(box, 'share_sheet'), () => {});
  });
}
