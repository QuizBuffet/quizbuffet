// Checks the home and quick-search ranking (js/utils/search/rankCerts.js) on the queries people
// really type: short names, "+" spelled out, exam codes and typos. Each case lists the tests
// that must be in the first `top` results. Run: npm run check:search
import { certifications } from '../js/data/certifications/index.js';
import { EXTRA_EXAMS } from '../js/data/certifications/extraExams.js';
import { rankCerts } from '../js/utils/search/rankCerts.js';

const all = [...certifications, ...EXTRA_EXAMS];
const A = ['comptia-a-plus-core-1', 'comptia-a-plus-core-2'];
const CASES = [
  ['cisa', ['isaca-cisa'], 1],
  ['cism', ['isaca-cism'], 1],
  ['sscp', ['sscp'], 1],
  ['ccoa', ['isaca-ccoa'], 1],
  ['aaism', ['isaca-aaism'], 1],
  ['aair', ['isaca-aair'], 1],
  ['aaia', ['isaca-aaia'], 1],
  ['cmmc', ['cmmc-ccp'], 1],
  ['ase', ['ase-automotive'], 1],
  ['google cloud engineer', ['google-cloud-associate-cloud-engineer'], 1],
  ['teas', ['teas'], 1],
  ['shrm', ['shrm-cp'], 1],
  ['cfa', ['cfa-level-1'], 1],
  ['enrolled agent', ['enrolled-agent'], 1],
  ['photoshop', ['adobe-certified-professional-photoshop'], 1],
  ['autocad', ['autodesk-certified-user-autocad'], 1],
  ['electrician', ['electrician-license'], 1],
  ['delf', ['delf'], 1],
  ['cae', ['cambridge-english-qualifications'], 1],
  ['pte', ['pte-academic'], 1],
  ['firefighter', ['firefighter-entrance-exam'], 1],
  ['police exam', ['police-corrections-entrance-exam'], 1],
  ['usps', ['usps-virtual-entry-assessment'], 1],
  ['appraiser', ['real-estate-appraiser-exam'], 1],
  ['hawaii insurance', ['hawaii-insurance-license'], 1],
  ['indiana insurance', ['indiana-insurance-license'], 1],
  ['idaho insurance', ['idaho-insurance-license'], 1],
  ['colorado insurance', ['colorado-insurance-license'], 1],
  ['kansas insurance', ['kansas-insurance-license'], 1],
  ['connecticut insurance', ['connecticut-insurance-license'], 1],
  ['delaware insurance', ['delaware-insurance-license'], 1],
  ['dc insurance', ['district-of-columbia-insurance-license'], 1],
  ['iowa insurance', ['iowa-insurance-license'], 1],
  ['delaware real estate', ['delaware-real-estate-license'], 1],
  ['kansas real estate', ['kansas-real-estate-license'], 1],
  ['indiana real estate', ['indiana-real-estate-license'], 1],
  ['alabama real estate',['alabama-real-estate-license'],1],
  ['arkansas real estate',['arkansas-real-estate-license'],1],
  ['alaska real estate', ['alaska-real-estate-license'], 1],
  ['arizona real estate', ['arizona-real-estate-license'], 1],
  ['alaska insurance', ['alaska-insurance-license'], 1],
  ['georgia insurance', ['georgia-insurance-license'], 1],
  ['arizona notary', ['arizona-notary-exam'], 1],
  ['einbuergerungstest', ['einbuergerungstest'], 1],
  ['australian citizenship swahili', ['australian-citizenship-test-sw'], 3],
  ['ciudadania australiana',['australian-citizenship-test-es'],1],
  ['canadian citizenship',['canadian-citizenship-test'],1],
  ['discover canada',['canadian-citizenship-test'],1],
  ['test de citoyennete australienne',['australian-citizenship-test-fr'],1],
  ['australian citizenship',['australian-citizenship-test'],1],
  ['examen civique',['examen-civique-france'],1],
  ['military alphabet',['military-radio-basics'],1],
  ['brevity codes',['military-brevity-codes'],1],
  ['police codes',['police-radio-codes'],1],
  ['10-4',['police-radio-codes'],3],
  ['florida 2-15',['florida-insurance-license'],1],
  ['servsafe manager',['servsafe-manager'],1],
  ['florida notary',['florida-notary-exam'],1],
  ['texas insurance exam',['texas-insurance-license'],1],
  ['california real estate exam',['california-real-estate-license'],1],
  ['california notary exam',['california-notary-exam'],1],
  ['texas real estate exam',['texas-real-estate-license'],1],
  ['florida real estate license',['florida-real-estate-license'],1],
  ['servsafe food handler',['servsafe-food-handler'],1],
  ['food handler card',['servsafe-food-handler'],3],
  ['ged',['ged'],1],
  ['ged en espanol',['ged-es'],1],
  ['jamb',['jamb-utme'],1],
  ['utme',['jamb-utme'],1],
  ['praxis core',['praxis-core'],1],
  ['praxis 5752',['praxis-core'],1],
  ['wassce',['waec-wassce'],1],
  ['bece',['bece'],1],
  ['gre',['gre'],1],
  ['gre general test',['gre'],1],
  ['sat',['sat'],1],
  ['digital sat',['sat'],1],
  ['act',['act'],1],
  ['act test',['act'],1],
  ['epa 608',['epa-608'],1],
  ['608 certification',['epa-608'],1],
  ['sie',['sie'],1],
  ['series 7',['series-7'],1],
  ['finra',['sie','series-7'],2],
  ['ptce', ['ptce'], 1], ['pharmacy technician', ['ptce'], 1],
  ['nclex pn', ['nclex-pn'], 1], ['lpn exam', ['nclex-pn'], 1], ['nremt', ['emt'], 1], ['emt exam', ['emt'], 1], ['acls', ['acls'], 1],
  ['medical assistant', ['medical-assistant'], 1], ['cpc', ['cpc-medical-coding'], 1], ['phlebotomy', ['phlebotomy-technician'], 1],
  ['a plus', A], ['a+', A], ['aplus', A], ['A+', A], ['comptia a plus', A], ['comptia a+', A],
  ['a plus core 1', ['comptia-a-plus-core-1'], 1], ['220-1201', ['comptia-a-plus-core-1'], 1], ['2201202', ['comptia-a-plus-core-2'], 1],
  ['sec plus', ['comptia-security-plus'], 1], ['secplus', ['comptia-security-plus'], 1], ['sec+', ['comptia-security-plus'], 1],
  ['security plus', ['comptia-security-plus'], 1], ['security+', ['comptia-security-plus'], 1], ['comptia security plus exam', ['comptia-security-plus'], 1],
  ['sy0-701', ['comptia-security-plus'], 1], ['sy0701', ['comptia-security-plus'], 1], ['syo-701', ['comptia-security-plus'], 1],
  ['secuirty plus', ['comptia-security-plus'], 1], ['securty+', ['comptia-security-plus'], 1],
  ['sy0-801', ['comptia-security-plus-sy0-801'], 1], ['sy0801', ['comptia-security-plus-sy0-801'], 1], ['security+ 801', ['comptia-security-plus-sy0-801'], 1], ['security plus sy0-801', ['comptia-security-plus-sy0-801'], 1],
  ['security+', ['comptia-security-plus', 'comptia-security-plus-sy0-801'], 2],
  ['net plus', ['comptia-network-plus'], 1], ['netplus', ['comptia-network-plus'], 1], ['network+', ['comptia-network-plus'], 1], ['n10-009', ['comptia-network-plus'], 1],
  ['ccna', ['cisco-ccna'], 1], ['CCNA', ['cisco-ccna'], 1], ['cisp', ['isc2-cissp'], 1], ['cissp', ['isc2-cissp'], 1],
  ['aws cp', ['aws-cloud-practitioner'], 1], ['clf-c02', ['aws-cloud-practitioner'], 1], ['clfc02', ['aws-cloud-practitioner'], 1],
  ['cloud practitioner', ['aws-cloud-practitioner'], 1], ['cloud practioner', ['aws-cloud-practitioner'], 1],
  ['az900', ['microsoft-az-900'], 1], ['az-900', ['microsoft-az-900'], 1], ['pmp', ['pmp'], 1], ['nclex', ['nclex-rn'], 2],
  ['ceh', ['ceh'], 1], ['ethical hacker', ['ceh'], 1], ['cysa', ['comptia-cysa-plus', 'comptia-cysa-plus-cs0-004'], 2],
  ['osha 10', ['osha-10-construction'], 1], ['drone license', ['faa-part-107'], 1], ['toefl', ['toefl'], 1], ['asvab', ['asvab'], 1],
  ['dmv permit', ['california-dmv-permit-test'], 4], ['citizenship', ['us-citizenship-test'], 1], ['exetat', ['exetat'], 1],
  ['florida permit test', ['florida-dmv-permit-test'], 1], ['georgia permit', ['georgia-dds-permit-test'], 1], ['ga dds', ['georgia-dds-permit-test'], 1],
  ['cna', ['cna'], 1], ['nurse aide', ['cna'], 1], ['ny permit test', ['new-york-dmv-permit-test'], 1], ['new york permit', ['new-york-dmv-permit-test'], 1],
];
// Test groups: the home list shows only a group's lead, so search must still find every member.
// "cdl" lists the lead; "new york cdl" lists the New York versions once they are live; and every
// live non-lead member comes first for its own name.
const live = s => all.some(c => c.slug === s);
const NY_CDL = ['new-york-cdl', 'new-york-cdl-es'].filter(live);
CASES.push(['cdl', ['cdl-class-a'], 3], ['cdl class a', ['cdl-class-a'], 1]);
if (NY_CDL.length) CASES.push(['new york cdl', NY_CDL, NY_CDL.length + 1]);
for (const c of all) if (c.group && !c.groupLead) CASES.push([c.name, [c.slug], 1]);
const MUST_NOT = [['a plus', 'comptia-data-plus'], ['sec plus', 'microsoft-sc-900'], ['ccna', 'cisco-ccst-networking']];

let fail = 0;
for (const [q, want, top = want.length] of CASES) {
  const got = rankCerts(all, q).map(c => c.slug);
  const ok = want.every(s => got.slice(0, top).includes(s));
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${JSON.stringify(q).padEnd(30)} -> ${got.slice(0, 4).join(', ') || '(none)'}${got.length > 4 ? ` (+${got.length - 4})` : ''}`);
}
for (const [q, bad] of MUST_NOT) {
  const got = rankCerts(all, q).map(c => c.slug);
  const ok = !got.includes(bad);
  if (!ok) fail++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${JSON.stringify(q).padEnd(30)} does not list ${bad}`);
}
const t0 = performance.now();
for (let i = 0; i < 200; i++) rankCerts(all, ['secuirty plus', 'a plus', 'cloud practioner', 'z'][i % 4]);
console.log(`${CASES.length + MUST_NOT.length} checks, ${fail} failed; ${((performance.now() - t0) / 200).toFixed(2)} ms per search over ${all.length} tests`);
process.exit(fail ? 1 : 0);
