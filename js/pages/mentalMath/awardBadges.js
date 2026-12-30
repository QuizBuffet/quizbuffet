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
  const bookDone = !!lessons && lessons.every(ls => store.lessons[ls.l]?.done);
  const combo = f.combo || 0, score = f.score || 0, plays = store.plays || 0;
  const want = {
    first: f.setDone, perfect: f.perfect, topic: topicDone, book: bookDone, daily: f.daily,
    combo5: combo >= 5, combo10: combo >= 10, combo20: combo >= 20,
    score250: score >= 250, score500: score >= 500, score1000: score >= 1000,
    plays10: plays >= 10, plays50: plays >= 50, streak3: n >= 3, streak7: n >= 7, streak30: n >= 30,
  };
  const fresh = MM.BADGES.filter(id => want[id] && !store.bd[id]);
  for (const id of fresh) store.bd[id] = day;
  return fresh;
}
