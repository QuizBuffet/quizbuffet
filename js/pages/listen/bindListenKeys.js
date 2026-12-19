// Desktop keys for Listen: Space plays or pauses, the right and left arrows go to the next or
// previous question. Ignored while a control, field or dialog has focus (Space presses a
// focused button by itself). Escape is the game screen's own exit. Returns the unbind function.
export function bindListenKeys(player) {
  const onKey = e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest?.('button, a, input, select, textarea, summary, dialog, [contenteditable]')) return;
    if (e.key === ' ') { e.preventDefault(); player.toggle(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); player.next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); player.prev(); }
  };
  document.addEventListener('keydown', onKey);
  return () => document.removeEventListener('keydown', onKey);
}
