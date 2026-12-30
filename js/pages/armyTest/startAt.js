// A new sitting: draws the questions, picks one worked example per part, sends the start event and
// opens part 1's directions.
import { AT } from '../../data/armyTest.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { loadBank } from './loadBank.js';
import { drawTest } from './drawTest.js';
import { genSeries } from './genSeries.js';
import { scrambleWords } from './scrambleWords.js';
import { renderAt } from './renderAt.js';

export function startAt(ctx) {
  clearInterval(ctx.tick);
  loadBank().then(bank => {
    const parts = drawTest(bank);
    const examples = {};
    for (const part of AT.PARTS) {
      if (part.id === 'series') { examples.series = genSeries(1); continue; }
      const used = new Set(parts.find(p => p.id === part.id).items.map(x => x.id));
      const ex = bank[part.id].find(x => x.lv === 1 && !used.has(x.id));
      examples[part.id] = part.id === 'sent' ? { ...ex, mix: scrambleWords(ex.s) } : ex;
    }
    ctx.run = { parts, examples, pi: 0, qi: 0, deadline: 0 };
    ctx.view = 'part';
    trackEvent('army_test_start', {});
    renderAt(ctx);
  }, () => { ctx.view = 'err'; renderAt(ctx); });
}
