export const cert = {
  slug: 'district-of-columbia-insurance-license',
  added: '2026-12-22',
  name: 'District of Columbia Life and Health Insurance Producer Exam',
  seoName: 'DC Life and Health Insurance Exam',
  code: 'DC Life & Health',
  group: 'insurance-license',
  aliases: ['DC insurance exam', 'Washington DC life and health insurance license', 'DC insurance producer exam'],
  vendor: 'DC Department of Insurance, Securities and Banking (DISB) / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the DC Life and Health producer exams, general knowledge and District of Columbia law',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE District of Columbia Insurance Licensing Candidate Handbook #120900 (September 2022):
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120900.pdf
  //   Exams are offered individually (no combination exams). Life (01) 2 hours, Health (02) 2 hours. Scaled passing score 70.
  //   $75 per exam, paid at reservation; reserve at least 24 hours ahead, no walk-ins; change or cancel 48 hours ahead.
  //   After a failed exam, wait 24 hours before making a new reservation. Apply for the license within 1 year of passing, at nipr.com.
  //   CE: 24 credit hours every two years, at least 6 hours per line of authority, due by license expiration (last day of the birth month).
  //   Test centers: over 200 nationwide. The handbook's pre-licensing paragraph contradicts itself, so no pre-licensing claim is made here.
  // Content outlines #120901, effective September 2, 2025: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120901.pdf
  //   Life: general 50 scored + 5 pretest, DC law 30 scored + 5 pretest (90). Accident and Health: general 50 + 5, DC law 25 + 5 (85).
  // DC law questions are checked against D.C. Code Title 31 (code.dccouncil.gov). 26-A DCMR (variable annuities, variable life)
  //   was not fetched, so those topics are tested as general principles only.
  // Domain weights are this bank's share of questions.
  about: 'A District of Columbia insurance producer license with the life and accident and health lines of authority lets you sell life insurance, annuities, and health coverage in the District. The Department of Insurance, Securities and Banking (DISB) licenses producers and Pearson VUE delivers the exams. Life and Accident and Health are two separate exams, and each has a general knowledge part and a District of Columbia law part. This practice test covers both exams in one place, with one quiz per section of the September 2, 2025 content outlines: four life sections, four health sections, the DC laws common to all lines (the Commissioner, licensing, continuing education, unfair trade practices, claims, and guaranty associations), and the DC rules for life insurance and annuities and for accident and health insurance. DC law questions are checked against D.C. Code Title 31. QuizBuffet is independent and is not affiliated with DISB or Pearson VUE.',
  details: 'DISB license, Pearson VUE exams · Life and Accident and Health are separate exams, each with a general part and a DC law part · 2 hours per exam · Scaled passing score 70 · $75 per exam · Apply for the license within 1 year of passing · 24 CE hours every two years',
  exam: { questions: '175 (Life 90: 55 general with 50 scored, plus 35 DC law with 30 scored; Accident and Health 85: 55 general with 50 scored, plus 30 DC law with 25 scored)', minutes: 240,
    passing: 'Scaled score of 70 on each exam',
    cost: '$75 per exam, paid when you book',
    delivery: 'Pearson VUE test centers (reserve at least 24 hours ahead; no walk-ins)',
    validity: 'Apply for the license within 1 year of passing; the license renews every two years with 24 hours of continuing education',
    prerequisites: 'Pass the exam for each line, then apply for the license at nipr.com within 1 year',
    retake: 'Wait 24 hours after a failed exam before making a new reservation; retakes are booked with Pearson VUE, not at the test center',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120900.pdf' },
  officialSources: [
    { label: 'District of Columbia Insurance Licensing Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120900.pdf' },
    { label: 'District of Columbia Insurance Supplement content outlines, effective September 2, 2025 (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120901.pdf' },
    { label: 'District of Columbia Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/dc/insurance.html' },
    { label: 'DC Department of Insurance, Securities and Banking', url: 'https://disb.dc.gov/' },
    { label: 'D.C. Code Title 31, Insurance and Securities (Council of the District of Columbia)', url: 'https://code.dccouncil.gov/us/dc/council/code/titles/31' },
  ],
  faq: [
    { q: 'Is the DC life and health insurance exam one test or two?',
      a: 'Two. The District gives a Life exam and an Accident and Health exam, and you need both for life and health lines of authority. Each exam has a general knowledge part and a District of Columbia law part, and each is booked and paid for on its own.' },
    { q: 'How many questions are on the DC life and health insurance exams?',
      a: 'Under the September 2, 2025 content outlines, the Life exam has 55 general questions (50 scored) and 35 DC law questions (30 scored). The Accident and Health exam has 55 general questions (50 scored) and 30 DC law questions (25 scored). Unscored pretest questions are mixed in, so answer every question as if it counts.' },
    { q: 'How long is the DC insurance exam?',
      a: 'You get 2 hours for the Life exam and 2 hours for the Accident and Health exam.' },
    { q: 'What score do you need to pass the DC insurance exam?',
      a: 'You need a scaled score of 70. If you pass, your score report says pass; if you fail, it shows a numeric score and diagnostic information to help you study.' },
    { q: 'How much does the DC insurance exam cost?',
      a: 'The Pearson VUE fee is $75 per exam, paid by credit card, debit card or voucher when you book. Fees are not accepted at the test center and are not refundable unless you change or cancel at least 48 hours ahead.' },
    { q: 'What happens if you fail the DC insurance exam?',
      a: 'You must wait 24 hours before making a new reservation, and you book the retake with Pearson VUE online or by phone, not at the test center. You pay the $75 fee again.' },
    { q: 'How many continuing education hours does a DC producer need?',
      a: 'You need 24 credit hours every two years, with at least 6 hours related to each line of authority, taken with an approved provider and finished by your license expiration date, the last day of your birth month.' },
    { q: 'Is there a free DC life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the life and health content outlines, including the District of Columbia law sections.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                 name: 'District of Columbia Life Policy Types',                                      number: '1.0',  weight: 10 },
    { slug: 'life-riders-provisions',            name: 'District of Columbia Life Policy Riders, Provisions, Options and Exclusions', number: '2.0',  weight: 10 },
    { slug: 'life-application-underwriting',     name: 'District of Columbia Life Application, Underwriting and Policy Delivery',     number: '3.0',  weight: 8 },
    { slug: 'life-retirement-concepts',          name: 'District of Columbia Life Retirement and Other Insurance Concepts',           number: '4.0',  weight: 5.2 },
    { slug: 'health-policy-types',               name: 'District of Columbia Health Policy Types',                                    number: '5.0',  weight: 10.8 },
    { slug: 'health-provisions-riders',          name: 'District of Columbia Health Policy Provisions, Clauses and Riders',           number: '6.0',  weight: 10 },
    { slug: 'social-insurance-health-concepts',  name: 'District of Columbia Social Insurance and Other Health Concepts',             number: '7.0',  weight: 7.2 },
    { slug: 'health-field-underwriting',         name: 'District of Columbia Health Field Underwriting Procedures',                   number: '8.0',  weight: 5.2 },
    { slug: 'dc-laws-all-lines',                 name: 'District of Columbia Insurance Laws Common to All Lines',                     number: '9.0',  weight: 20 },
    { slug: 'dc-laws-life',                      name: 'District of Columbia Laws for Life Insurance and Annuities',                  number: '10.0', weight: 6.8 },
    { slug: 'dc-laws-health',                    name: 'District of Columbia Laws for Accident and Health Insurance',                 number: '11.0', weight: 6.8 },
  ],
};
