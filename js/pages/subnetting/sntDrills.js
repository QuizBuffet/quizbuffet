// The three drills of /subnetting/, in tab order, with their question makers. Ports has no
// typing mode (it is always four choices).
import { makeSubnetQuestion } from './makeSubnetQuestion.js';
import { makeBinaryQuestion } from './makeBinaryQuestion.js';
import { makePortQuestion } from './makePortQuestion.js';

export const SNT_DRILLS = [
  { id: 'subnet', make: makeSubnetQuestion, typing: true },
  { id: 'binary', make: makeBinaryQuestion, typing: true },
  { id: 'ports', make: makePortQuestion, typing: false },
];
