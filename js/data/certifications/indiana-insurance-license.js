export const cert = {
  slug: 'indiana-insurance-license',
  added: '2026-12-22',
  name: 'Indiana Life and Health Insurance Producer Exam',
  seoName: 'Indiana Life and Health Insurance Exam',
  code: 'IN Life & Health',
  group: 'insurance-license',
  aliases: ['Indiana insurance exam', 'Indiana life and health insurance license', 'Indiana insurance producer exam'],
  vendor: 'Indiana Department of Insurance / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Indiana Life and Health producer exam, general knowledge and Indiana law sections',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE Indiana Insurance Examination Candidate Handbook #121500 (August 2026):
  //   https://home.pearsonvue.com/Publications/121500.pdf (copy used: 121500.pdf from the owner)
  //   Life & Health (L&H) exam: 150 questions, 180 minutes seat time, passing score 70 (scaled). Life alone and Health alone:
  //   95 questions, 120 minutes each. Exam fee $69 (L&H, Life, Health), paid at reservation; non-refundable except with
  //   48 hours' notice. Reserve at least 24 hours ahead. Retake: wait 48 hours. Prelicensing course required (Life, Accident
  //   & Health for the L&H exam). After passing, apply on Sircon or NIPR.
  // Content outlines #121501, effective November 26, 2025: L&H general knowledge 100 scored plus 10 pretest;
  //   Indiana state section 35 scored plus 5 pretest.
  // IC 27-1-15.6-6: age 18; certified prelicensing course completed not more than 6 months before the application is received.
  // IC 27-1-15.6-32: renewal every 2 years; resident fee $40, nonresident $90.
  // IC 27-1-15.7-2: 24 CE hours per renewal, at least 3 on ethical practices for life, health or annuity qualifications.
  // IC 27-1-15.6-7(e): a lapsed license can be reinstated within 12 months without an exam if CE was completed (penalty 3x the fee).
  // Domain weights are this bank's share of questions, sized in proportion to the outline's scored item counts.
  about: 'An Indiana insurance producer license with the life and the accident and health lines of authority lets you sell life insurance, annuities, and health coverage in Indiana. The Indiana Department of Insurance sets the requirements and Pearson VUE delivers the exams. You can take the combined Life and Health exam, which has a general knowledge section and an Indiana law section, or the Life and the Health exams separately. This practice test follows the November 26, 2025 content outline for the combined exam, with one quiz per section: four life sections, four accident and health sections, the Indiana laws and rules common to all lines (the Department of Insurance, producer licensing, compliance, and unfair claims practices), and the Indiana life and health regulations. Indiana law questions are checked against Indiana Code Title 27 and 760 IAC. QuizBuffet is independent and is not affiliated with the Indiana Department of Insurance or Pearson VUE.',
  details: 'Indiana Department of Insurance license, Pearson VUE exam · Combined Life and Health exam: 150 questions in 180 minutes · Scaled passing score 70 · $69 exam fee · 48-hour wait to retake · Prelicensing course required · 24 CE hours every two years',
  exam: { questions: '150 (110 general knowledge with 100 scored, plus 40 Indiana law with 35 scored)', minutes: 180,
    passing: 'Scaled score of 70',
    cost: '$69 exam fee, paid when you book. The resident license renewal fee is $40 every two years',
    delivery: 'Pearson VUE test centers',
    validity: 'The license renews every two years with 24 hours of continuing education (3 in ethics)',
    prerequisites: 'Age 18 and a certified Life, Accident and Health prelicensing course completed within 6 months before you apply for the license',
    retake: 'Wait 48 hours, then book again online or by phone and pay the fee again',
    source: 'https://home.pearsonvue.com/Publications/121500.pdf' },
  officialSources: [
    { label: 'Indiana Insurance Examination Candidate Handbook (Pearson VUE)', url: 'https://home.pearsonvue.com/Publications/121500.pdf' },
    { label: 'Indiana Insurance content outlines, effective November 26, 2025 (Pearson VUE)', url: 'https://home.pearsonvue.com/Publications/121501.pdf' },
    { label: 'Indiana Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/in/insurance.html' },
    { label: 'Indiana Department of Insurance, producer licensing', url: 'https://www.in.gov/idoi/2446.htm' },
    { label: 'Indiana Code Title 27, Insurance (Indiana General Assembly)', url: 'https://iga.in.gov/ic/2026/Title_27.pdf' },
  ],
  faq: [
    { q: 'How many questions are on the Indiana life and health insurance exam?',
      a: 'The combined Life and Health exam has 150 questions and a seat time of 180 minutes. Under the November 26, 2025 outline, 110 are general knowledge (100 scored) and 40 are Indiana law (35 scored). The unscored pretest questions are mixed in, so answer every question as if it counts.' },
    { q: 'What score do you need to pass the Indiana insurance exam?',
      a: 'You need a scaled score of 70. You get a pass or fail score report at the end of the exam.' },
    { q: 'How much does the Indiana insurance exam cost?',
      a: 'The Pearson VUE fee is $69 for the Life and Health exam (also $69 for Life alone or Health alone), paid by card or voucher when you book. To change or cancel and keep your fee, call Pearson VUE at least 48 hours ahead.' },
    { q: 'Do you need a prelicensing course for the Indiana insurance exam?',
      a: 'Yes. For the Life and Health exam you complete an approved Life, Accident and Health prelicensing course, and you must have finished it no more than 6 months before the Department receives your license application. Holders of designations such as CLU, CFP or ChFC can ask for a waiver and take only the Indiana laws and regulations exam.' },
    { q: 'What happens if you fail the Indiana insurance exam?',
      a: 'You wait 48 hours, then book a new exam online or by phone with Pearson VUE and pay the fee again. Retakes cannot be booked at the test center.' },
    { q: 'How many continuing education hours does an Indiana producer need?',
      a: 'You need 24 hours of continuing education to renew every two years. With a life or health line, at least 3 of those hours must cover ethical practices in selling life, health or annuity products, and no more than 4 can be sales or motivation topics.' },
    { q: 'Is there a free Indiana life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the Life and Health content outline, including the Indiana law sections.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                name: 'Indiana Life Policy Types',                                    number: '1.0',  weight: 10.6 },
    { slug: 'life-provisions-riders',           name: 'Indiana Life Policy Provisions, Riders, Options and Exclusions', number: '2.0',  weight: 10.2 },
    { slug: 'life-application-underwriting',    name: 'Indiana Life Application, Underwriting and Policy Delivery',   number: '3.0',  weight: 8.5 },
    { slug: 'life-retirement-concepts',         name: 'Indiana Life Retirement and Other Insurance Concepts',         number: '4.0',  weight: 5.7 },
    { slug: 'health-policy-types',              name: 'Indiana Accident and Health Policy Types',                     number: '5.0',  weight: 11.4 },
    { slug: 'health-provisions-riders',         name: 'Indiana Health Policy Provisions, Clauses and Riders',         number: '6.0',  weight: 10.2 },
    { slug: 'social-insurance-health-concepts', name: 'Indiana Social Insurance and Other Health Concepts',           number: '7.0',  weight: 7.7 },
    { slug: 'health-field-underwriting',        name: 'Indiana Health Field Underwriting Procedures',                 number: '8.0',  weight: 5.7 },
    { slug: 'indiana-laws-all-lines',           name: 'Indiana Insurance Laws and Rules Common to All Lines',         number: '9.0',  weight: 17 },
    { slug: 'indiana-life-regulations',         name: 'Indiana Life Insurance Regulations',                           number: '10.0', weight: 6.5 },
    { slug: 'indiana-health-regulations',       name: 'Indiana Health Insurance Regulations',                         number: '11.0', weight: 6.5 },
  ],
};
