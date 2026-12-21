// Opens and closes the settings sheet (a modal dialog, so the page behind is dimmed and inert):
// the gear opens it; Close, a tap on the dimmed page, Escape and the phone's back gesture close
// it. Escape is handled here (default prevented) so the game screen does not read it as Exit.
// Closing hands focus back to the gear.
export function bindListenSheet(sheet, opener) {
  const close = () => { if (sheet.open) sheet.close(); opener.focus({ preventScroll: true }); };
  opener.addEventListener('click', () => { if (!sheet.open) sheet.showModal(); });
  sheet.querySelector('#lsn-close').addEventListener('click', close);
  sheet.addEventListener('click', e => { if (e.target === sheet) close(); });
  sheet.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    close();
  });
  sheet.addEventListener('cancel', e => { e.preventDefault(); close(); });
  return close;
}
