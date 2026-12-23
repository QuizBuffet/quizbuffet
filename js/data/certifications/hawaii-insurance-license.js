export const cert = {
  slug: 'hawaii-insurance-license',
  added: '2026-12-22',
  name: 'Hawaii Life and Health Insurance Producer Exam',
  seoName: 'Hawaii Life and Health Insurance Exam',
  code: 'HI Life & Health',
  group: 'insurance-license',
  aliases: ['Hawaii insurance exam', 'Hawaii life and health insurance license', 'Hawaii insurance producer exam'],
  vendor: 'Hawaii Insurance Division (DCCA) / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Hawaii Life Producer and Accident and Health or Sickness exams, general knowledge and Hawaii law parts',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE Hawaii Insurance Licensing Candidate Handbook #121200 (January 2026):
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121200.pdf
  //   Life (InsHI_Life01) and Accident & Health and Sickness (InsHI_Health02) are separate exams, each General 75 minutes plus State 45 minutes.
  //   Up to two exams in one session. Examination fee $75, paid when booking. Passing score 70 (scaled). Must be 18. No prelicensing education required.
  //   Retake: test center, 24 hours after each fail; OnVUE, two weeks after the first fail, four weeks after each later fail.
  //   Change or cancel at least 48 hours ahead. Test centers: Hilo, Honolulu, Haleiwa, Kahului; OnVUE online.
  // Content outlines #121201, effective January 1, 2026: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121201.pdf
  //   Life: General 50 scoreable plus 5 pretest; Hawaii 35 scoreable plus 6 pretest (96). A&H: General 50 plus 5; Hawaii 35 plus 5 (95). Both: 191.
  // HRS 431:9A-106(a)(4): the exam must be passed within the two years before the license is issued; (a)(5) fingerprints.
  // HRS 431:9A-124(b): 24 CE credit hours before renewal; Life and A&H only = 21 hours on those lines plus 3 on ethics or Hawaii insurance laws and rules.
  // HRS 431:9A-155: no carryover. DCCA CE FAQ (cca.hawaii.gov/ins/continuing-education-ce-faq/): providers report within 15 days, keep certificates 4 years.
  // DCCA fee schedule (cca.hawaii.gov/ins/fees/), individual resident producer: $150 initial, $100 renewal.
  // DCCA apply page: fingerprints through Fieldprint, application on NIPR within 60 days of fingerprinting.
  // Domain weights are this bank's share of questions, sized in proportion to the outlines' scored item counts.
  about: 'A Hawaii insurance producer license with the life and accident and health or sickness lines of authority lets you sell life insurance, annuities, and health and disability coverage in Hawaii. The Hawaii Insurance Division of the Department of Commerce and Consumer Affairs sets the requirements and Pearson VUE delivers the exams. Life and accident and health are two separate exams, and each has a general knowledge part and a Hawaii law part. This practice test covers both exams in one place, with one quiz per section of the January 1, 2026 content outlines: four life sections, four accident and health sections, the Hawaii laws common to all lines (the Insurance Commissioner, definitions, licensing, marketing practices and the guaranty association), and the Hawaii rules for life insurance and annuities and for accident and health insurance, including the Prepaid Health Care Act and Temporary Disability Insurance. Hawaii law questions are checked against the Hawaii Revised Statutes. QuizBuffet is independent and is not affiliated with the Hawaii Insurance Division or Pearson VUE.',
  details: 'Hawaii Insurance Division license, Pearson VUE exams · Life and Accident and Health are separate exams, each with a general part and a Hawaii law part · Scaled passing score 70 · $75 exam fee · $150 producer license fee · Fingerprints required · 24 CE hours before each renewal',
  exam: { questions: '191 (Life: 55 general knowledge with 50 scored, plus 41 Hawaii law with 35 scored; Accident and Health: 55 general with 50 scored, plus 40 Hawaii law with 35 scored)', minutes: 240,
    passing: 'Scaled score of 70 on each exam',
    cost: '$75 examination fee, paid to Pearson VUE when you book. The resident producer license fee is $150',
    delivery: 'Pearson VUE test centers in Hawaii or online with OnVUE; up to two exams in one session',
    validity: 'You must pass within the two years before your license is issued; the license renews with 24 hours of continuing education (3 on ethics or Hawaii laws and rules)',
    prerequisites: 'Age 18; no prelicensing course required; fingerprints and the license application on NIPR within 60 days of fingerprinting',
    retake: 'At a test center, wait 24 hours after each fail. Online with OnVUE, wait two weeks after the first fail and four weeks after each later fail',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121200.pdf' },
  officialSources: [
    { label: 'Hawaii Insurance Licensing Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121200.pdf' },
    { label: 'Hawaii Insurance content outlines, effective January 1, 2026 (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121201.pdf' },
    { label: 'Hawaii Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/hi/insurance.html' },
    { label: 'Hawaii Insurance Division, producer licensing (DCCA)', url: 'https://cca.hawaii.gov/ins/producers-instructions_insurance_license/' },
    { label: 'Hawaii Insurance Division, continuing education (DCCA)', url: 'https://cca.hawaii.gov/ins/producers-continuing_education/' },
  ],
  faq: [
    { q: 'Is the Hawaii life and health insurance exam one test or two?',
      a: 'Two. Hawaii gives a Life Producer exam and an Accident and Health or Sickness exam, and you need both for life and health lines of authority. Each exam has a general knowledge part and a Hawaii law part. You can take up to two exams in one session.' },
    { q: 'How many questions are on the Hawaii life and health insurance exams?',
      a: 'Under the January 1, 2026 content outlines, each exam has 55 general knowledge questions (50 scored). The Hawaii law part has 41 questions on the Life exam and 40 on the Accident and Health exam, with 35 scored on each. Unscored pretest questions are mixed in, so answer every question as if it counts.' },
    { q: 'How long is the Hawaii insurance exam?',
      a: 'Each exam allows 75 minutes for the general part and 45 minutes for the Hawaii part, so 2 hours per exam and 4 hours if you take Life and Accident and Health together.' },
    { q: 'What score do you need to pass the Hawaii insurance exam?',
      a: 'You need a scaled score of 70. The scaled score is not the number or percentage of questions you got right. If you fail, your score report shows your score and diagnostic information; a passing report simply says pass.' },
    { q: 'How much does the Hawaii insurance exam cost?',
      a: 'The examination fee is $75, paid by card or voucher when you book with Pearson VUE; it is not accepted at the test center. After you pass, the resident producer license fee is $150.' },
    { q: 'What happens if you fail the Hawaii insurance exam?',
      a: 'At a test center you can retest after 24 hours. Online with OnVUE you wait two weeks after your first fail and four weeks after each later fail.' },
    { q: 'How many continuing education hours does a Hawaii producer need?',
      a: 'You need 24 credit hours before each license renewal. With only life and accident and health lines, that is 21 hours on those lines plus 3 hours on ethics or Hawaii insurance laws and rules. Extra hours do not carry over to the next renewal.' },
    { q: 'Is there a free Hawaii life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the life and accident and health content outlines, including the Hawaii law sections.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                 name: 'Hawaii Life Policy Types',                                         number: '1.0',  weight: 10 },
    { slug: 'life-riders-provisions',            name: 'Hawaii Life Policy Riders, Provisions, Options and Exclusions',    number: '2.0',  weight: 10 },
    { slug: 'life-application-underwriting',     name: 'Hawaii Life Application, Underwriting and Policy Delivery',        number: '3.0',  weight: 8 },
    { slug: 'life-retirement-concepts',          name: 'Hawaii Life Retirement and Other Insurance Concepts',              number: '4.0',  weight: 5.2 },
    { slug: 'health-policy-types',               name: 'Hawaii Accident and Health Policy Types',                          number: '5.0',  weight: 10.8 },
    { slug: 'health-provisions-riders',          name: 'Hawaii Accident and Health Policy Provisions, Clauses and Riders', number: '6.0',  weight: 10 },
    { slug: 'social-insurance-health-concepts',  name: 'Hawaii Social Insurance and Other Health Concepts',                number: '7.0',  weight: 7.2 },
    { slug: 'health-field-underwriting',         name: 'Hawaii Accident and Health Field Underwriting Procedures',         number: '8.0',  weight: 5.2 },
    { slug: 'hawaii-laws-all-lines',             name: 'Hawaii Insurance Laws Common to All Lines',                        number: '9.0',  weight: 20 },
    { slug: 'hawaii-laws-life',                  name: 'Hawaii Laws for Life Insurance and Annuities',                     number: '10.0', weight: 6.8 },
    { slug: 'hawaii-laws-health',                name: 'Hawaii Laws for Accident and Health Insurance',                    number: '11.0', weight: 6.8 },
  ],
};
