// What the Install app pill should be right now: 'prompt' (the browser's install offer is ready),
// 'ios' (iPhone or iPad: opens the Add to Home Screen steps), 'wait' (a browser that can offer
// install has not yet: the pill's room is kept, invisible, so it can appear without moving the
// search pill), or '' (no pill: already installed, turned off, or a browser with no install offer).
import { installPrompt } from '../../offline/installPrompt.js';
import { isStandalone } from '../../utils/isStandalone.js';
import { isIosDevice } from '../../utils/isIosDevice.js';
import { getInstallOff } from '../../storage/getInstallOff.js';

export function installMode(waitOver) {
  if (isStandalone() || getInstallOff()) return '';
  if (installPrompt()) return 'prompt';
  if (isIosDevice()) return 'ios';
  return 'onbeforeinstallprompt' in window && !waitOver ? 'wait' : '';
}
