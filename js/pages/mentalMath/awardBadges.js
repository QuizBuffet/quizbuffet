// Badges earned by what just happened (facts: lessonDone, perfect, daily, combo, score) and by
// the streak; stores the day each was first earned and returns the new ones.
import { MM } from '../../data/mentalMath.js';
import { flashDay } from '../quiz/flash/flashDay.js';
import { mmStreak } from './mmStreak.js';

export function awardBadges(store, lessons, f) {
  const day = flashDay();
  const n = mmStreak(store, day).n;
  const topicDone = !!lessons && MM.TOPICS.some(([topic]) => {
    const list = lessons.filter(ls => ls.topic === topic);
    return list.length && list.every(ls => store.lessons[ls.l]?.done);
  });
  const want = { first: f.setDone, perfect: f.perfect, daily: f.daily, combo10: (f.combo || 0) >= 10, score500: (f.score || 0) >= 500, streak3: n >= 3, streak7: n >= 7, topic: topicDone };
  const fresh = MM.BADGES.filter(id => want[id] && !store.bd[id]);
  for (const id of fresh) store.bd[id] = day;
  return fresh;
}
