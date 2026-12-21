// An online player's place in the standings, from the view's scores: "You lead by 40", "You are
// tied for the lead", or "Place 2, 70 behind Maya" (the player just above). Empty for the host's
// own phone in pass the phone and for anyone not playing.
import { partyEsc } from './partyEsc.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyStandingHtml(view) {
  const me = view.players.find(p => p.id === view.me);
  if (view.conn !== 'online' || !me || view.players.length < 2) return '';
  const others = view.players.filter(p => p.id !== me.id).sort((a, b) => b.score - a.score);
  const above = others.filter(p => p.score > me.score);
  if (!above.length) {
    const gap = me.score - others[0].score;
    return gap > 0 ? t('party.standLead', { n: fmtNum(gap) }) : t('party.standTie');
  }
  const next = above[above.length - 1];
  return t('party.standBehind', { rank: fmtNum(above.length + 1), n: fmtNum(next.score - me.score), name: partyEsc(next.name) });
}
