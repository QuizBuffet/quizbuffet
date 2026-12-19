// The note above the transcript: no speech at all, no voice for the test's language (named
// in the visitor's language), or the plain tip.
import { getLang } from '../../i18n/getLang.js';
import { t } from '../../i18n/t.js';

export function listenNoteText(ctx) {
  if (!ctx.canSpeak) return t('listen.noSpeech');
  if (ctx.voicesKnown && !ctx.voices.length) {
    let language = ctx.lang;
    try { language = new Intl.DisplayNames([getLang()], { type: 'language' }).of(ctx.lang) || ctx.lang; } catch (_) {}
    return t('listen.noVoice', { language });
  }
  return t('listen.tip');
}
