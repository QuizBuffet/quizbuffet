export const cert = {
  slug: 'idaho-insurance-license',
  added: '2026-12-22',
  name: 'Idaho Life and Health Insurance Producer Exam',
  seoName: 'Idaho Life and Health Insurance Exam',
  code: 'ID Life & Health',
  group: 'insurance-license',
  aliases: ['Idaho insurance exam', 'Idaho life and health insurance license', 'Idaho insurance producer exam'],
  vendor: 'Idaho Department of Insurance / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Idaho Life Producer and Accident and Health or Sickness Producer exams, general and Idaho law parts',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE Idaho Insurance Candidate Handbook #121300 (the live PDF is byte-identical to the copy used):
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121300.pdf
  //   ID Life Producer (InsID-Life0001) and ID Accident & Health or Sickness Producer (InsID-AH0002): 120 minutes, $65 each
  //   ("price for State, General, or Combo"). Each exam has a general section and a state section; a candidate who passes one
  //   section and fails the other retakes only the failed section. Retake 24 hours after the last attempt, new fee, no limit on
  //   attempts. Results valid 180 days (also Idaho Code 41-1006(4)). Fingerprints valid six months; fingerprint fee $65.
  //   English and Spanish. Apply for the license through NIPR. No passing score is published in the handbook, so none is given here.
  // Content outlines #121301, effective July 31, 2025: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121301.pdf
  //   Each line: General Knowledge 50 scored plus 5 pretest; Idaho state 25 scored plus 6 pretest (86 per exam, 172 for both).
  // Idaho Department of Insurance, Testing and Fingerprints page: each line of authority is its own test; no pre-licensing education.
  // Idaho Code 41-1007: age 18, fingerprints, fees, passed exams. IDAPA 18.01.02.030: producer license $80; renewal $80 biennial or $60
  //   electronically. IDAPA 18.06.04 and the DOI CE page: 24 CE hours each two years with at least 3 in ethics.
  // Domain weights are this bank's share of questions, sized in proportion to the outlines' scored item counts.
  about: 'An Idaho insurance producer license with the life and the accident and health or sickness lines of authority lets you sell life insurance, annuities, and health and disability coverage in Idaho. The Idaho Department of Insurance sets the requirements and Pearson VUE delivers the exams. Each line of authority is its own exam, the Life Producer exam and the Accident and Health or Sickness Producer exam, and each has a general knowledge section and an Idaho law section. This practice test covers both exams in one place, with one quiz per section of the July 31, 2025 content outlines: four life sections, four health sections, the Idaho laws common to all lines (the Director, definitions, licensing, producer duties, contracts, marketing practices, credit insurance, the guaranty association and assignments), and the Idaho rules for life insurance and annuities and for health and disability insurance. Idaho law questions are checked against Idaho Code Title 41 and the IDAPA 18 rules. QuizBuffet is independent and is not affiliated with the Idaho Department of Insurance or Pearson VUE.',
  details: 'Idaho Department of Insurance license, Pearson VUE exams · Life and Accident and Health are separate exams, each with a general section and an Idaho law section · $65 per exam · Results valid 180 days · Fingerprints required · $80 producer license fee · 24 CE hours every two years',
  exam: { questions: '172 (two exams of 86: per line, 55 general knowledge with 50 scored, plus 31 Idaho law with 25 scored)', minutes: 240,
    cost: '$65 per exam (Life, and Accident and Health or Sickness); the producer license fee is $80 and the fingerprint fee is $65',
    delivery: 'Pearson VUE test centers or online with OnVUE, in English or Spanish',
    validity: 'Exam results are valid 180 days; the license renews every two years with 24 hours of continuing education (3 in ethics)',
    prerequisites: 'Age 18 and fingerprints for a background check; Idaho requires no pre-licensing course',
    retake: 'Retake 24 hours after your last attempt with a new fee, with no limit on attempts; if you pass one section, you retake only the section you failed',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121300.pdf' },
  officialSources: [
    { label: 'Idaho Insurance Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121300.pdf' },
    { label: 'Idaho Insurance content outlines, effective July 31, 2025 (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121301.pdf' },
    { label: 'Idaho Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/id/insurance.html' },
    { label: 'Testing and fingerprints (Idaho Department of Insurance)', url: 'https://doi.idaho.gov/industry/licensing-services/testing-and-fingerprints/' },
    { label: 'Idaho Code Title 41, Insurance (Idaho Legislature)', url: 'https://legislature.idaho.gov/statutesrules/idstat/Title41/' },
  ],
  faq: [
    { q: 'Is the Idaho life and health insurance exam one test or two?',
      a: 'Two. In Idaho each line of authority is its own exam, so a life and health license takes the Life Producer exam and the Accident and Health or Sickness Producer exam. Each exam has a general knowledge section and an Idaho law section.' },
    { q: 'How many questions are on the Idaho life and health insurance exams?',
      a: 'Under the July 31, 2025 content outlines, each exam has 55 general knowledge questions (50 scored) and 31 Idaho law questions (25 scored), with 120 minutes per exam. The unscored pretest questions are mixed in, so answer every question as if it counts.' },
    { q: 'How much does the Idaho insurance exam cost?',
      a: 'The Pearson VUE fee is $65 per exam, paid when you book, so the Life and the Accident and Health exams cost $65 each. The fingerprint fee is also $65, and the producer license fee is $80.' },
    { q: 'What happens if you fail the Idaho insurance exam?',
      a: 'You can book a retake 24 hours after your last attempt and pay the exam fee again, with no limit on attempts. Each exam has a general section and a state section; if you passed one of them, you retake only the section you failed.' },
    { q: 'How long are Idaho insurance exam results valid?',
      a: 'Your results are valid for 180 days. Idaho Code 41-1006 says a license application that the Department of Insurance receives more than 180 days after you pass is denied, so apply through NIPR soon after you pass and are fingerprinted.' },
    { q: 'Does Idaho require a pre-licensing course for the insurance exam?',
      a: 'No. The Idaho Department of Insurance does not require pre-licensing education, and you do not need state approval to book the exam. You do need to be at least 18 and submit fingerprints for a background check.' },
    { q: 'How many continuing education hours does an Idaho producer need?',
      a: 'A resident producer needs 24 continuing education hours every two years, including at least 3 hours of ethics. Selling long-term care or annuities also takes separate product training before your first sale.' },
    { q: 'Is there a free Idaho life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the life and health content outlines, including the Idaho law sections.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                 name: 'Idaho Life Policy Types',                                      number: '1.0',  weight: 11.2 },
    { slug: 'life-riders-provisions',            name: 'Idaho Life Policy Riders, Provisions, Options and Exclusions', number: '2.0',  weight: 11.2 },
    { slug: 'life-application-underwriting',     name: 'Idaho Life Application, Underwriting and Policy Delivery',     number: '3.0',  weight: 8.8 },
    { slug: 'life-retirement-concepts',          name: 'Idaho Life Retirement and Other Insurance Concepts',           number: '4.0',  weight: 6 },
    { slug: 'health-policy-types',               name: 'Idaho Health Policy Types',                                    number: '5.0',  weight: 12 },
    { slug: 'health-provisions-riders',          name: 'Idaho Health Policy Provisions, Clauses and Riders',           number: '6.0',  weight: 11.2 },
    { slug: 'social-insurance-health-concepts',  name: 'Idaho Social Insurance and Other Health Concepts',             number: '7.0',  weight: 8 },
    { slug: 'health-field-underwriting',         name: 'Idaho Health Field Underwriting Procedures',                   number: '8.0',  weight: 6 },
    { slug: 'idaho-laws-all-lines',              name: 'Idaho Insurance Laws Common to All Lines',                     number: '9.0',  weight: 11.2 },
    { slug: 'idaho-laws-life',                   name: 'Idaho Laws for Life Insurance and Annuities',                  number: '10.0', weight: 7.2 },
    { slug: 'idaho-laws-health',                 name: 'Idaho Laws for Health and Disability Insurance',               number: '11.0', weight: 7.2 },
  ],
};
