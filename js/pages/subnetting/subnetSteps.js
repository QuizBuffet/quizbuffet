// The worked steps for one subnetting question, as i18n keys with their values (snt.step.*).
// Variables whose name ends in Html are trusted markup; every other one is escaped when drawn.
import { intToIp } from './intToIp.js';
import { ipToBin } from './ipToBin.js';

export function subnetSteps(info, kind) {
  const h = 32 - info.prefix;
  const oct = info.oct + 1;
  const ipOct = (info.ip >>> (24 - (8 * info.oct))) & 255;
  const steps = [{ key: 'snt.step.bits', vars: { p: info.prefix, h } }];
  if (kind !== 'hosts') steps.push({ key: 'snt.step.mask', vars: { mask: intToIp(info.mask), binHtml: ipToBin(info.mask).split('.').map(o => `<span class="snt-nw">${o}</span>`).join('.<wbr>') } });
  if (kind === 'prefix') steps.push({ key: 'snt.step.prefix', vars: { p: info.prefix } });
  if (kind === 'mask' || kind === 'prefix') return steps;
  if (kind !== 'hosts') {
    steps.push({ key: 'snt.step.block', vars: { n: oct, m: info.maskOct, b: info.block } });
    steps.push({ key: 'snt.step.network', vars: { n: oct, v: ipOct, b: info.block, base: ipOct - (ipOct % info.block), net: intToIp(info.network) } });
  }
  if (kind === 'broadcast' || kind === 'first' || kind === 'last') {
    steps.push({ key: 'snt.step.broadcast', vars: { next: intToIp(info.broadcast + 1), bc: intToIp(info.broadcast) } });
  }
  if (kind === 'first' || kind === 'last') {
    steps.push({ key: 'snt.step.range', vars: { first: intToIp(info.first), last: intToIp(info.last) } });
  }
  if (kind === 'hosts') {
    steps.push({ key: 'snt.step.hosts', vars: { powHtml: `2<sup>${h}</sup>`, total: info.size.toLocaleString('en-US'), hosts: info.hosts.toLocaleString('en-US') } });
  }
  return steps;
}
