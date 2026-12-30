// The verdict for a score: great, passed or not yet (DR.GREAT, DR.PASS).
import { DR } from '../../data/drawing.js';

export function verdictKey(score) {
  return score >= DR.GREAT ? 'dr.verdictGreat' : score >= DR.PASS ? 'dr.verdictPass' : 'dr.verdictFail';
}
