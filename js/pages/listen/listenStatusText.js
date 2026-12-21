// The status line under the transcript: "think 5 s · 1x · Ava (en-US)", the thinking pause,
// the speed and the voice actually chosen (name and language), or the phone default wording
// when the phone has no voice for the test's language.
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function listenStatusText(ctx) {
  const voice = ctx.voice ? `${ctx.voice.name} (${ctx.voice.lang})` : t('listen.voiceDefault');
  return t('listen.status', { secs: fmtNum(ctx.prefs.pause), rate: t('listen.rate', { rate: fmtNum(ctx.prefs.rate) }), voice });
}
