// How many learning steps the beginner list makes (SKY.STEP figures each).
import { SKY } from '../../data/sky.js';

export function stepCount(n) {
  return Math.ceil(n / SKY.STEP);
}
