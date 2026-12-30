// A case as text: the scene, the suspects (a description, or what they said), the numbered clues
// and the question. Shared by the game and the static sample case. Case text is English.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function sceneHtml(c) {
  const sus = c.suspects.map(s => `<li><b>${esc(s.n)}</b>${s.d.startsWith('"') ? ': ' : ', '}${esc(s.d)}</li>`).join('');
  return `
        <div class="dt-scene" lang="en">${c.scene.map(p => `<p>${esc(p)}</p>`).join('')}</div>
        <h3 class="dt-sh">${esc(t('dt.suspects'))}</h3>
        <ul class="dt-sus" lang="en">${sus}</ul>
        <h3 class="dt-sh">${esc(t('dt.clues'))}</h3>
        <ol class="dt-clues" lang="en">${c.clues.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
}
