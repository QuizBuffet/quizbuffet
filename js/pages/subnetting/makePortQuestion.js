// One random Ports question from js/data/ports.js: which protocol uses a port, or which port a
// protocol uses, with four choices. Protocols that share the asked port (SSH and SFTP on 22) or
// the same port list are never offered as wrong choices.
import { PORTS } from '../../data/ports.js';
import { portLabel } from './portLabel.js';
import { fillChoices } from './fillChoices.js';
import { shuffle } from './shuffle.js';
import { t } from '../../i18n/t.js';

export function makePortQuestion() {
  const p = PORTS[Math.floor(Math.random() * PORTS.length)];
  const ports = p.ports.join('/');
  const steps = [{ key: 'snt.port.uses', vars: { name: portLabel(p), ports, count: p.ports.length } },
    { key: 'snt.port.iana', vars: { list: p.iana.map(([svc, port, tr]) => t('snt.ianaEntry', { svc, port, tr: t(tr === 'u' ? 'snt.udp' : 'snt.tcpUdp') })).join(', ') } }];
  if (p.note) steps.push({ key: `snt.portNote.${p.id}`, vars: {} });
  if (Math.random() < 0.5) {
    const port = p.ports[Math.floor(Math.random() * p.ports.length)];
    const others = shuffle(PORTS.filter(o => !o.ports.includes(port))).map(portLabel);
    return { drill: 'ports', kind: 'p2n', input: 'choice', answer: portLabel(p), key: portLabel(p),
      prompt: { key: 'snt.q.p2n', vars: { port } }, choices: fillChoices(portLabel(p), others, () => null), steps };
  }
  const others = shuffle(PORTS.map(o => o.ports.join('/')).filter(s => s !== ports));
  return { drill: 'ports', kind: 'n2p', input: 'choice', answer: ports, key: ports,
    prompt: { key: 'snt.q.n2p', vars: { name: portLabel(p) } }, choices: fillChoices(ports, others, () => null), steps };
}
