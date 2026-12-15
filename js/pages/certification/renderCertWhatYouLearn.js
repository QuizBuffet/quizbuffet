// Readable rundown of each domain: weight, name, and a one-line tie back to the exam.
// Gives the page substantive body copy beyond the dashboard cards.
import { t } from '../../i18n/t.js';
import { getLang } from '../../i18n/getLang.js';
import { fmtPct } from '../../i18n/fmtPct.js';

export function renderCertWhatYouLearn(cert) {
  const el = document.getElementById('cert-what-you-learn');
  if (!el) return;

  const en = getLang() === 'en';
  // English keeps its original line break; the dictionary stores the lead on one line.
  // bankWeights: the weights are our bank's section shares, so no exam-weight wording at all.
  const bank = !!cert.bankWeights;
  const lead = bank
    ? t('cert.learnLeadBank', { name: cert.name, domains: cert.domains.length })
    : en
    ? `The ${cert.name} exam is organized into ${cert.domains.length} domains weighted by the official exam guide.
        Our practice tests follow the same breakdown, so the time you spend here mirrors the time you'll spend on exam day.`
    : t('cert.learnLead', { name: cert.name, domains: cert.domains.length });

  el.innerHTML = `
    <section class="cert-learn">
      <h2 class="cert-section-title">${t('cert.learnTitle', { code: cert.code })}</h2>
      <p class="cert-learn-lead">
        ${lead}
      </p>
      <ol class="cert-learn-list">
        ${cert.domains.map((d, i) => {
          const num = (d.number || '').toString().replace(/\.0$/, '') || String(i + 1);
          return `
            <li class="cert-learn-item">
              <div class="cert-learn-head">
                <span class="cert-learn-num">${num}</span>
                <h3 class="cert-learn-name">${d.name}</h3>
                ${bank ? '' : `<span class="cert-learn-weight">${t('common.weightOfExam', { pct: fmtPct(d.weight) })}</span>`}
              </div>
              <p class="cert-learn-desc">
                ${bank ? t('cert.learnDescBank', { domain: d.name, code: cert.code }) : t('cert.learnDesc', { domain: en ? d.name.toLowerCase() : d.name, code: cert.code })}
                <a href="/${cert.slug}/${d.slug}/">${t('cert.learnLink')}</a>
              </p>
            </li>`;
        }).join('')}
      </ol>
    </section>`;
}
