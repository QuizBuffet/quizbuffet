// The evening season of a figure from the right ascension of its centre (degrees): about
// SKY.EVENING_H (9 p.m. local standard time) a figure is highest when the sidereal time equals its
// right ascension, and the sidereal time at 9 p.m. is about 21h near September 22 and gains 2h a
// month, so each 6h band of right ascension belongs to one season: fall 21h to 3h, winter 3h to
// 9h, spring 9h to 15h, summer 15h to 21h.
import { SKY } from '../../data/sky.js';

const ORDER = ['fall', 'winter', 'spring', 'summer'];

export function seasonOf(raDeg) {
  const h = raDeg / 15;
  return ORDER[Math.floor(((((h - SKY.EVENING_H) % 24) + 24) % 24) / 6)];
}
