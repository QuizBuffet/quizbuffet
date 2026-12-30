// The link in a shared result: the mental math page with where it was shared from.
import { MM } from '../../data/mentalMath.js';

export function shareUrl(campaign) {
  return `https://quizbuffet.com${MM.PATH}?utm_source=mental_math&utm_medium=share&utm_campaign=${campaign}`;
}
