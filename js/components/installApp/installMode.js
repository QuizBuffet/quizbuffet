// What the Install app pill should be right now: 'prompt' (the browser's install offer is ready:
// a tap opens it), 'ios' (iPhone or iPad: a tap opens the Share, Add to Home Screen steps), 'help'
// (any other browser not yet offering install: a tap opens the browser-menu steps), or '' (no pill:
// already installed or turned off). The pill always shows until installed or turned off.
import { installPrompt } from '../../offline/installPrompt.js';
import { isStandalone } from '../../utils/isStandalone.js';
import { isIosDevice } from '../../utils/isIosDevice.js';
import { getInstallOff } from '../../storage/getInstallOff.js';

export function installMode() {
  if (isStandalone() || getInstallOff()) return '';
  if (installPrompt()) return 'prompt';
  if (isIosDevice()) return 'ios';
  return 'help';
}
