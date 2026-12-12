// Draws one screen's item with the renderer for its task type.
import { renderCompleteWords } from './renderCompleteWords.js';
import { renderReadingTask } from './renderReadingTask.js';
import { renderListening } from './renderListening.js';
import { renderBuildSentence } from './renderBuildSentence.js';
import { renderWritingTask } from './renderWritingTask.js';
import { renderSpeaking } from './renderSpeaking.js';
import { renderSoundCheck } from './renderSoundCheck.js';

const RENDERERS = {
  'complete-words': renderCompleteWords,
  'read-daily-life': renderReadingTask,
  'academic-passage': renderReadingTask,
  'choose-response': renderListening,
  conversation: renderListening,
  announcement: renderListening,
  'academic-talk': renderListening,
  'build-sentence': renderBuildSentence,
  email: renderWritingTask,
  'academic-discussion': renderWritingTask,
  'listen-repeat': renderSpeaking,
  interview: renderSpeaking,
  'sound-check': renderSoundCheck,
};

export function renderTask(ctx, name, scr, el) {
  const draw = RENDERERS[scr.task.type];
  if (draw) draw(ctx, name, scr, el);
  else el.innerHTML = '<p class="toefl-note">This item could not be shown. Tap Next to go on.</p>';
}
