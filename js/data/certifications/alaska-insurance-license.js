export const cert = {
  slug: 'alaska-insurance-license',
  added: '2026-12-22',
  name: 'Alaska Life and Health Insurance Producer Exam',
  seoName: 'Alaska Life and Health Insurance Exam',
  code: 'AK Life & Health',
  group: 'insurance-license',
  aliases: ['Alaska insurance exam', 'Alaska life and health insurance license', 'Alaska insurance producer exam'],
  vendor: 'Alaska Division of Insurance / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Alaska Life Producer and Health Producer exams, general knowledge and Alaska law parts',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE Alaska Insurance Licensing Candidate Handbook #122200 (September 2023; the live PDF is byte-identical to the copy used):
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122200.pdf
  //   Life (exam code 01) and Health (02) are separate producer exams, each with a General part (1 hour 15 minutes) and a State part
  //   (1 hour); a Life and Health license needs both exams. Passing score 70 (scaled). $89 per exam; at a physical test center two
  //   exams from the allowable combinations in one session cost a single $89; OnVUE charges each exam. A failed exam is retaken in full
  //   (Parts 1 and 2). OnVUE: four attempts per exam, waits of 7, 14 and 30 days after attempts one to three, then test centers only.
  //   Results valid one year. Eligibility: age 18, Alaska resident, trustworthy and competent, pass the exam (AS 21.27.020).
  //   Fingerprint card with a $48.25 fee. Change or cancel 48 hours ahead by phone (24 hours online for OnVUE).
  // Content outlines #122203, effective March 3, 2025: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122203.pdf
  //   Each line: General Knowledge 50 scored plus 5 pretest; Alaska State 40 scoreable plus 10 pretest (so 105 per exam, 210 for both).
  //   (The 2023 handbook table still lists 60 general items per line; the newer outline counts are used here.)
  // 3 AAC 31.020(a)(1): $75 initial application or biennial renewal for an insurance producer license.
  // 3 AAC 23.100(b) and AS 21.27.020(f): 24 CE credit hours per two-year license period, at least 3 on insurance ethics; up to 8 hours carry over.
  // Pearson VUE Alaska insurance page (last updated 2026-08-10): same OnVUE retake rule; book up to one calendar day before.
  // Domain weights are this bank's share of questions, sized in proportion to the outlines' scored item counts.
  about: 'An Alaska insurance producer license with the life and health lines of authority lets you sell life insurance, annuities, and accident and health coverage in Alaska. The Alaska Division of Insurance sets the requirements and Pearson VUE delivers the exams. Life and health are two separate exams, the Life Producer exam and the Health Producer exam, and each has a general knowledge part and an Alaska law part. This practice test covers both exams in one place, with one quiz per section of the March 3, 2025 content outlines: four life sections, four health sections, the Alaska laws common to all lines (Director of Insurance, definitions, licensing, continuing education, and marketing practices), and the Alaska rules for life insurance and annuities and for health and disability insurance. Alaska law questions are checked against Alaska Statutes Title 21 and the Alaska Administrative Code. QuizBuffet is independent and is not affiliated with the Alaska Division of Insurance or Pearson VUE.',
  details: 'Alaska Division of Insurance license, Pearson VUE exams · Life and Health are separate exams, each with a general part and an Alaska law part · Scaled passing score 70 · $89 per exam · $75 producer license fee · Fingerprints required · 24 CE hours every two years',
  exam: { questions: '210 (two exams of 105: per line, 55 general knowledge with 50 scored, plus 50 Alaska law with 40 scored)', minutes: 270,
    passing: 'Scaled score of 70 on each exam',
    cost: '$89 per exam; at a Pearson VUE test center, Life and Health taken in one session cost a single $89. The producer license fee is $75',
    delivery: 'Pearson VUE test centers in Alaska or online with OnVUE',
    validity: 'Exam results are valid one year; the license renews every two years with 24 hours of continuing education (3 in ethics)',
    prerequisites: 'Age 18, Alaska resident, trustworthy and competent; a fingerprint card goes with the license application',
    retake: 'A failed exam is retaken in full (general and Alaska parts). Online: four attempts per exam, with waits of 7, 14 and 30 days after attempts one to three',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122200.pdf' },
  officialSources: [
    { label: 'Alaska Insurance Licensing Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122200.pdf' },
    { label: 'Alaska Insurance Supplement content outlines, effective March 3, 2025 (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/122203.pdf' },
    { label: 'Alaska Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/ak/insurance.html' },
    { label: 'Alaska Division of Insurance', url: 'https://www.commerce.alaska.gov/web/ins/' },
    { label: 'Alaska Statutes Title 21, Insurance (Alaska Legislature)', url: 'https://www.akleg.gov/basis/statutes.asp#21' },
  ],
  faq: [
    { q: 'Is the Alaska life and health insurance exam one test or two?',
      a: 'Two. Alaska gives a Life Producer exam and a Health Producer exam, and you need both for a life and health license. Each exam has a general knowledge part and an Alaska law part. At a Pearson VUE test center you can take both in one session.' },
    { q: 'How many questions are on the Alaska life and health insurance exams?',
      a: 'Under the March 3, 2025 content outlines, each exam has 55 general knowledge questions (50 scored) and 50 Alaska law questions (40 scored). The unscored pretest questions are mixed in, so answer every question as if it counts.' },
    { q: 'What score do you need to pass the Alaska insurance exam?',
      a: 'You need a scaled score of 70. The scaled score is not the number or percentage of questions you got right. If you pass, your score report says pass with no number; if you fail, you see a score for each failed part.' },
    { q: 'How much does the Alaska insurance exam cost?',
      a: 'The Pearson VUE fee is $89 per exam, paid when you book. At a physical test center, two exams from the allowed combinations in one session (such as Life and Health) cost a single $89. Online exams are charged one by one. The Alaska producer license fee is $75.' },
    { q: 'What happens if you fail the Alaska insurance exam?',
      a: 'You retake the entire exam, both the general and the Alaska parts. Online with OnVUE you get four attempts per exam and must wait 7 days after the first, 14 days after the second and 30 days after the third; later attempts are at a test center.' },
    { q: 'How long are Alaska insurance exam results valid?',
      a: 'One year from the exam date. Your scores must be less than a year old when you apply for the license, with your fingerprint card.' },
    { q: 'How many continuing education hours does an Alaska producer need?',
      a: 'Once you have held the license for a full two-year period, you need 24 continuing education credit hours to renew, including at least 3 hours of insurance ethics. Up to 8 extra hours can carry over to the next period.' },
    { q: 'Is there a free Alaska life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the life and health content outlines, including the Alaska law sections.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                 name: 'Alaska Life Policy Types',                                      number: '1.0',  weight: 10 },
    { slug: 'life-riders-provisions',            name: 'Alaska Life Policy Riders, Provisions, Options and Exclusions', number: '2.0',  weight: 10 },
    { slug: 'life-application-underwriting',     name: 'Alaska Life Application, Underwriting and Policy Delivery',     number: '3.0',  weight: 8 },
    { slug: 'life-retirement-concepts',          name: 'Alaska Life Retirement and Other Insurance Concepts',           number: '4.0',  weight: 5.2 },
    { slug: 'health-policy-types',               name: 'Alaska Health Policy Types',                                    number: '5.0',  weight: 10.8 },
    { slug: 'health-provisions-riders',          name: 'Alaska Health Policy Provisions, Clauses and Riders',           number: '6.0',  weight: 10 },
    { slug: 'social-insurance-health-concepts',  name: 'Alaska Social Insurance and Other Health Concepts',             number: '7.0',  weight: 7.2 },
    { slug: 'health-field-underwriting',         name: 'Alaska Health Field Underwriting Procedures',                   number: '8.0',  weight: 5.2 },
    { slug: 'alaska-laws-all-lines',             name: 'Alaska Insurance Laws Common to All Lines',                     number: '9.0',  weight: 20 },
    { slug: 'alaska-laws-life',                  name: 'Alaska Laws for Life Insurance and Annuities',                  number: '10.0', weight: 6.8 },
    { slug: 'alaska-laws-health',                name: 'Alaska Laws for Health and Disability Insurance',               number: '11.0', weight: 6.8 },
  ],
};
