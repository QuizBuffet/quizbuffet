// The marks over the drawing for the question on screen: the asked spot (Name it), then after an
// answer the right part with its name, the part the player tapped or picked, and the tap itself.
import { plateOf } from './plateOf.js';
import { partName } from './partName.js';

export function marksOf(run) {
  const plate = plateOf(run.plate);
  const ask = run.order[run.qi];
  const at = (id, kind, label) => ({ x: plate.spots[id][0], y: plate.spots[id][1], kind, label });
  const last = run.last;
  if (!last) return run.mode === 'name' ? [at(ask, 'ask', '')] : [];
  const marks = [];
  const other = run.mode === 'find' ? last.near : last.pick;
  if (!last.ok && other && other !== ask) marks.push(at(other, 'wrong', partName(other)));
  marks.push(at(ask, 'right', partName(ask)));
  if (run.mode === 'find') marks.push({ x: last.x, y: last.y, kind: 'dot', label: '' });
  return marks;
}
