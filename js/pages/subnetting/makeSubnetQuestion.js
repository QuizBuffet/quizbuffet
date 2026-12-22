// One random subnetting question: an address and prefix (/8 to /30, weighted toward /20 to /30)
// and one thing to find. `answer` is shown and used for choices, `key` is what a typed answer
// must parse to (parseAnswer), `input` names the format.
import { pickPrefix } from './pickPrefix.js';
import { randomAddress } from './randomAddress.js';
import { subnetInfo } from './subnetInfo.js';
import { intToIp } from './intToIp.js';
import { prefixToMask } from './prefixToMask.js';
import { subnetSteps } from './subnetSteps.js';
import { subnetCandidates } from './subnetCandidates.js';
import { fillChoices } from './fillChoices.js';

const KINDS = ['network', 'broadcast', 'first', 'last', 'hosts', 'mask', 'prefix'];

export function makeSubnetQuestion() {
  const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
  const prefix = pickPrefix();
  const info = subnetInfo(randomAddress(prefix), prefix);
  const addr = `${intToIp(info.ip)}/${prefix}`;
  const ipKind = { network: info.network, broadcast: info.broadcast, first: info.first, last: info.last };
  let answer;
  let key;
  let input;
  if (kind in ipKind) { answer = key = intToIp(ipKind[kind]); input = 'ip'; }
  else if (kind === 'hosts') { answer = info.hosts.toLocaleString('en-US'); key = String(info.hosts); input = 'count'; }
  else if (kind === 'mask') { answer = key = intToIp(info.mask); input = 'mask'; }
  else { answer = key = `/${prefix}`; input = 'prefix'; }
  const more = () => {
    if (input === 'count') return (2 ** (2 + Math.floor(Math.random() * 23)) - 2).toLocaleString('en-US');
    const p = 8 + Math.floor(Math.random() * 23);
    if (input === 'mask') return intToIp(prefixToMask(p));
    if (input === 'prefix') return `/${p}`;
    return intToIp((info.network + (Math.floor(Math.random() * 9) - 4) * info.size) >>> 0);
  };
  return {
    drill: 'subnet', kind, input, answer, key,
    prompt: { key: `snt.q.${kind}`, vars: { addr, p: prefix, mask: intToIp(info.mask) } },
    choices: fillChoices(answer, subnetCandidates(info, kind), more),
    steps: subnetSteps(info, kind),
  };
}
