// Generates the subnetting practice page, called from build-seo.mjs with its helpers (see
// "Subnetting practice" in CLAUDE.md):
//   subnetting/index.html  indexable static page: intro, the #snt-app mount for the three drills
//                          (js/pages/subnetting/initSubnetting.js), a worked example, the CIDR cheat
//                          table /8 to /30 and the Network+ port table, a visible FAQ that matches its
//                          FAQPage JSON-LD, and sources. Every number is computed here with the same
//                          functions the drills use, never typed by hand.
// subnetLinkHtml(cert) is the "Free practice tool" line on the cert pages listed in SUBNET.CERTS.
// Every visible string is an i18n key (snt.*).
import fs from 'node:fs';
import path from 'node:path';
import { t } from '../js/i18n/t.js';
import { SUBNET } from '../js/data/subnetting.js';
import { PORTS } from '../js/data/ports.js';
import { subnetInfo } from '../js/pages/subnetting/subnetInfo.js';
import { ipToInt } from '../js/pages/subnetting/ipToInt.js';
import { intToIp } from '../js/pages/subnetting/intToIp.js';
import { prefixToMask } from '../js/pages/subnetting/prefixToMask.js';
import { subnetSteps } from '../js/pages/subnetting/subnetSteps.js';
import { sntStepText } from '../js/pages/subnetting/sntStepText.js';
import { portLabel } from '../js/pages/subnetting/portLabel.js';

const SOURCES = [
  ['snt.srcComptia', 'https://www.comptia.org/en-us/certifications/network/'],
  ['snt.srcIana', 'https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml'],
  ['snt.srcRfc3021', 'https://www.rfc-editor.org/rfc/rfc3021'],
];

export function subnetLinkHtml(cert) {
  if (!SUBNET.CERTS.includes(cert.slug)) return '';
  return `<p class="cert-subnet">${t('snt.certLine')} <a href="/subnetting/">${t('snt.certLink')}</a></p>`;
}

export function buildSubnettingPage({ ROOT, SITE, ORG, htmlEscape: esc, buildStaticPageHtml, writeClean, lastCommitDate, firstPublishDate, bylineHtml }) {
  const url = `${SITE}/subnetting/`;
  const num = n => n.toLocaleString('en-US');
  const ex = subnetInfo(ipToInt(SUBNET.EXAMPLE.ip), SUBNET.EXAMPLE.prefix);
  const addr = `${SUBNET.EXAMPLE.ip}/${SUBNET.EXAMPLE.prefix}`;
  const exSteps = [...subnetSteps(ex, 'last'), subnetSteps(ex, 'hosts').pop()];
  const exRows = [['snt.exMask', intToIp(ex.mask)], ['snt.exNetwork', intToIp(ex.network)], ['snt.exBroadcast', intToIp(ex.broadcast)],
    ['snt.exFirst', intToIp(ex.first)], ['snt.exLast', intToIp(ex.last)], ['snt.exHosts', num(ex.hosts)]];
  const cidr = [];
  for (let p = SUBNET.MIN; p <= SUBNET.MAX; p++) {
    const size = 2 ** (32 - p);
    cidr.push(`<tr><th scope="row">/${p}</th><td>${intToIp(prefixToMask(p))}</td><td>${num(size)}</td><td>${num(size - 2)}</td></tr>`);
  }
  const ports = PORTS.map(p => `<tr><th scope="row">${esc(portLabel(p))}</th><td>${p.ports.join('/')}</td><td>${p.iana.map(([svc, port, tr]) => esc(t('snt.ianaEntry', { svc, port, tr: t(tr === 'u' ? 'snt.udp' : 'snt.tcpUdp') }))).join(', ')}</td></tr>`);
  const faq = [1, 2, 3, 4, 5].map(i => [t(`snt.faq${i}q`), t(`snt.faq${i}a`)]);
  const modified = [lastCommitDate('scripts/build-subnetting.mjs'), lastCommitDate('js/data/ports.js'), lastCommitDate('js/data/subnetting.js')].sort().pop();
  const published = firstPublishDate('subnetting', 'scripts/build-subnetting.mjs');
  const body = `
    <section class="cs-about snt-page">
      <p class="snt-beta"><span class="qb-beta">${esc(t('career.beta'))}</span></p>
      <p class="cert-byline">${bylineHtml(modified, published)}</p>
      <p>${esc(t('snt.intro'))}</p>
      <h2 id="drills">${esc(t('snt.drillsTitle'))}</h2>
      <div id="snt-app" class="snt-app"><noscript><p>${esc(t('snt.noscript'))}</p></noscript></div>
      <h2 id="example">${esc(t('snt.exTitle', { addr }))}</h2>
      <p>${esc(t('snt.exIntro'))}</p>
      <ol class="snt-ex-steps">${exSteps.map(s => `
        <li>${sntStepText(s)}</li>`).join('')}
      </ol>
      <div class="snt-table-wrap">
      <table class="snt-table snt-ex-table">
        <caption>${esc(t('snt.exResult'))}</caption>
        <tbody>${exRows.map(([k, v]) => `
          <tr><th scope="row">${esc(t(k))}</th><td>${v}</td></tr>`).join('')}
        </tbody>
      </table>
      </div>
      <p>${esc(t('snt.edge'))}</p>
      <h2 id="cheat-sheet">${esc(t('snt.tableTitle'))}</h2>
      <div class="snt-table-wrap">
      <table class="snt-table">
        <thead><tr><th scope="col">${esc(t('snt.tablePrefix'))}</th><th scope="col">${esc(t('snt.tableMask'))}</th><th scope="col">${esc(t('snt.tableAddrs'))}</th><th scope="col">${esc(t('snt.tableHosts'))}</th></tr></thead>
        <tbody>
          ${cidr.join('\n          ')}
        </tbody>
      </table>
      </div>
      <h2 id="ports">${esc(t('snt.portsTitle'))}</h2>
      <p>${esc(t('snt.portsIntro'))}</p>
      <div class="snt-table-wrap">
      <table class="snt-table">
        <thead><tr><th scope="col">${esc(t('snt.tableProtocol'))}</th><th scope="col">${esc(t('snt.tablePort'))}</th><th scope="col">${esc(t('snt.tableIana'))}</th></tr></thead>
        <tbody>
          ${ports.join('\n          ')}
        </tbody>
      </table>
      </div>
      <section class="cert-faq">
        <h2 class="cert-section-title">${esc(t('snt.faqTitle'))}</h2>${faq.map(([q, a]) => `
        <div class="cert-faq-item">
          <h3>${esc(q)}</h3>
          <p>${esc(a)}</p>
        </div>`).join('')}
      </section>
      <h2>${esc(t('snt.sourcesTitle'))}</h2>
      <ul class="snt-sources">${SOURCES.map(([k, href]) => `
        <li><a href="${href}" rel="noopener" target="_blank">${esc(t(k))}</a></li>`).join('')}
      </ul>
    </section>
    <p class="cs-back"><a href="/">${t('common.backToAllCerts')}</a></p>`;
  const jsonLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': t('snt.breadcrumb'), 'item': url }] },
    { '@type': 'WebPage', 'name': t('snt.pageTitle'), 'description': t('snt.pageDesc'), 'url': url, 'publisher': ORG,
      'datePublished': published, 'dateModified': modified,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` },
      'citation': SOURCES.map(([k, href]) => ({ '@type': 'CreativeWork', 'name': t(k), 'url': href })) },
    { '@type': 'FAQPage', 'mainEntity': faq.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) },
  ] };
  fs.mkdirSync(path.join(ROOT, 'subnetting'), { recursive: true });
  writeClean(path.join(ROOT, 'subnetting', 'index.html'), buildStaticPageHtml({
    url, title: t('snt.pageTitle'), desc: t('snt.pageDesc'), jsonLd,
    h1: t('snt.h1'), tagline: t('snt.tagline'), bodyHtml: body, containerClass: 'container-snt',
    afterScripts: '<script type="module" src="/js/pages/subnetting/initSubnetting.js"></script>',
    breadcrumbHtml: `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">${t('common.home')}</a> <span aria-hidden="true">›</span> ${esc(t('snt.breadcrumb'))}</nav>`,
  }));
  return { url, lastmod: modified };
}
