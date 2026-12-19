// The text a finished daily shares: "QuizBuffet CEH Daily, 8/10", the squares, and a link to the
// same daily (utm_source=daily, utm_medium whatsapp or copy). It never shows an answer.
import { dailyGrid } from './dailyGrid.js';
import { dailyScore } from './dailyScore.js';
import { t } from '../../i18n/t.js';

export function dailyShareText(ctx, medium) {
  const base = ctx.cert ? `https://quizbuffet.com/${ctx.scope}/mix/?mode=daily&` : 'https://quizbuffet.com/daily/?';
  const url = `${base}utm_source=daily&utm_medium=${medium}&utm_campaign=daily_challenge`;
  const head = t('daily.shareTitle', { name: ctx.name, score: dailyScore(ctx.run), total: ctx.run.res.length });
  return `${head}\n${dailyGrid(ctx.run.res)}\n${url}`;
}
