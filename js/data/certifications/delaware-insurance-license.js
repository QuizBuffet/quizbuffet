export const cert = {
  slug: 'delaware-insurance-license',
  added: '2026-12-22',
  name: 'Delaware Life and Health Insurance Producer Exam',
  seoName: 'Delaware Life and Health Insurance Exam',
  code: 'DE Life & Health',
  group: 'insurance-license',
  aliases: ['Delaware insurance exam', 'Delaware life and health insurance license', 'Delaware insurance producer exam'],
  vendor: 'Delaware Department of Insurance / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Delaware Life Producer and Accident and Health Producer exams, general knowledge and Delaware law portions',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE Delaware Insurance Licensing Candidate Handbook #120800 (2025):
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120800.pdf
  //   InsDE_Life01: general 50 scored + 10 pretest, 1 hr 15 min; state 40 scored + 6 pretest, 1 hour.
  //   InsDE_Health02: general 50 scored + 10 pretest, 1 hr 15 min; state 42 scored + 13 pretest, 1 hour.
  //   $90 per exam; Life and A&H scheduled the same day pay a single $90 fee. Reserve at least 24 hours ahead; change or
  //   cancel at least 48 hours ahead by phone. Scaled scores 0-100; some exams pass at 70, others at 80, and the passing
  //   score is printed on the score report. Producer exams have two portions (content, statutes and regulations); only the
  //   failed portion is retaken, but it must be passed within 1 year of passing the first or the whole exam is retaken; wait
  //   24 hours before rescheduling a retake. Life and A&H exams also in Spanish. Test centers: Dover DE, Newark DE,
  //   Philadelphia PA, Salisbury MD. No required prelicensing education. Resident producer license: NIPR application, Pearson
  //   VUE results, State Criminal Background Report, $125 fee.
  // Content outlines #120801, effective January 15, 2025: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120801.pdf
  //   (The outlines list the general portions as 50 scoreable plus 5 pretest; the handbook table says 50 plus 10. Only the
  //   scored counts, which agree, are stated below.)
  // 18 Del. C. § 1705(e): score reports valid 12 months. 18 DE Admin. Code 504: 24 CE hours including 3 in ethics each
  //   biennium, ending the last day of February of even years.
  // Domain weights are this bank's share of questions, sized in proportion to the outlines' item counts.
  about: 'A Delaware insurance producer license with the life and accident and health lines lets you sell life insurance, annuities, and health coverage in Delaware. The Delaware Department of Insurance sets the requirements and Pearson VUE delivers the exams. Life and Accident and Health are two separate exams, and each has a general knowledge portion and a Delaware statutes and regulations portion. This practice test covers both exams in one place, with one quiz per section of the January 15, 2025 content outlines: four life sections, four health sections, the Delaware laws common to all lines (licensing, continuing education, marketing practices, the Commissioner, credit insurance and the guaranty association), the Delaware rules for life insurance and annuities, the Delaware rules for health insurance, and insurance ethics and unfair practices. Delaware law questions are checked against Title 18 of the Delaware Code and the Department\'s regulations. QuizBuffet is independent and is not affiliated with the Delaware Department of Insurance or Pearson VUE.',
  details: 'Delaware Department of Insurance license, Pearson VUE exams · Life and Accident and Health are separate exams, each with a general portion and a Delaware law portion · Passing score printed on your score report (scaled) · $90 per exam, one fee for Life and A&H on the same day · $125 producer license fee · Criminal background report required · 24 CE hours every two years',
  exam: { questions: '182 scored across two exams: Life has 50 general plus 40 Delaware law, Accident and Health has 50 general plus 42 Delaware law, with unscored pretest questions added', minutes: 270,
    passing: 'Scaled score set by the Department; the required score (70 or 80 on Delaware exams) is listed on your score report',
    cost: '$90 per exam; Life and Accident and Health scheduled on the same day cost a single $90. The producer license fee is $125',
    delivery: 'Pearson VUE test centers in Dover and Newark, Delaware, Philadelphia, Pennsylvania, and Salisbury, Maryland; Life and Health exams also offered in Spanish',
    validity: 'Score reports are valid 12 months; the license renews every two years with 24 hours of continuing education (3 in ethics)',
    prerequisites: 'No required prelicensing course; a Delaware State Police criminal background report goes with the license application through NIPR',
    retake: 'Retake only the failed portion, but pass it within one year of passing the other portion or retake the whole exam; wait 24 hours before rescheduling',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120800.pdf' },
  officialSources: [
    { label: 'Delaware Insurance Licensing Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120800.pdf' },
    { label: 'Delaware Insurance Supplement content outlines, effective January 15, 2025 (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120801.pdf' },
    { label: 'Delaware Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/de/insurance.html' },
    { label: 'Delaware Department of Insurance', url: 'https://insurance.delaware.gov/' },
    { label: 'Delaware Code Title 18, Insurance', url: 'https://delcode.delaware.gov/title18/' },
    { label: '18 DE Admin. Code 504, Continuing Education for Insurance Producers', url: 'https://regulations.delaware.gov/AdminCode/title18/500/504.shtml' },
  ],
  faq: [
    { q: 'Is the Delaware life and health insurance exam one test or two?',
      a: 'Two. Delaware gives a Life Producer exam and an Accident and Health Producer exam, and you need both for a life and health license. Each exam has a general knowledge portion and a Delaware statutes and regulations portion. If you schedule both on the same day, you pay one exam fee.' },
    { q: 'How many questions are on the Delaware life and health insurance exams?',
      a: 'Each exam has 50 scored general knowledge questions. The Delaware law portion has 40 scored questions on the Life exam and 42 on the Accident and Health exam. Unscored pretest questions are mixed in, so answer every question as if it counts. The general portion allows 1 hour 15 minutes and the Delaware portion 1 hour.' },
    { q: 'What score do you need to pass the Delaware insurance exam?',
      a: 'Scores are scaled from 0 to 100. Delaware exams require a scaled score of 70 or 80 depending on the exam, and the required score is printed on your score report. A scaled score is not the percentage of questions you got right.' },
    { q: 'How much does the Delaware insurance exam cost?',
      a: 'The Pearson VUE fee is $90 per exam, paid when you book. If you schedule Life and Accident and Health on the same day, you pay a single $90 fee. The Delaware resident producer license fee is $125.' },
    { q: 'What happens if you fail part of the Delaware insurance exam?',
      a: 'You retake only the portion you failed, either general knowledge or Delaware law. You must pass it within one year of passing the other portion, or you retake the whole exam. You must wait 24 hours before rescheduling.' },
    { q: 'Do you need a prelicensing course for the Delaware insurance exam?',
      a: 'No. The Delaware Department of Insurance does not require a specific prelicensing education program. You apply for the license through NIPR after passing, with a Delaware State Police criminal background report.' },
    { q: 'How many continuing education hours does a Delaware producer need?',
      a: 'You need 24 continuing education hours each two-year period, including 3 hours of ethics. The period ends on the last day of February in even-numbered years.' },
    { q: 'Is there a free Delaware life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the life and health content outlines, including the Delaware law and ethics sections.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                 name: 'Delaware Life Policy Types',                                         number: '1.0',  weight: 10 },
    { slug: 'life-riders-provisions',            name: 'Delaware Life Policy Riders, Provisions, Options and Exclusions',    number: '2.0',  weight: 10 },
    { slug: 'life-application-underwriting',     name: 'Delaware Life Application, Underwriting and Policy Delivery',        number: '3.0',  weight: 8 },
    { slug: 'life-retirement-concepts',          name: 'Delaware Life Retirement and Other Insurance Concepts',              number: '4.0',  weight: 5.2 },
    { slug: 'health-policy-types',               name: 'Delaware Health Policy Types',                                       number: '5.0',  weight: 10.4 },
    { slug: 'health-provisions-riders',          name: 'Delaware Health Policy Provisions, Clauses and Riders',              number: '6.0',  weight: 10 },
    { slug: 'social-insurance-health-concepts',  name: 'Delaware Social Insurance and Other Health Concepts',                number: '7.0',  weight: 7.2 },
    { slug: 'health-field-underwriting',         name: 'Delaware Health Field Underwriting Procedures',                      number: '8.0',  weight: 5.2 },
    { slug: 'delaware-laws-all-lines',           name: 'Delaware Insurance Laws Common to All Lines and to Life and Health', number: '9.0',  weight: 12 },
    { slug: 'delaware-laws-life',                name: 'Delaware Laws for Life Insurance and Annuities',                     number: '10.0', weight: 6.4 },
    { slug: 'delaware-laws-health',              name: 'Delaware Laws for Health Insurance',                                 number: '11.0', weight: 8 },
    { slug: 'delaware-insurance-ethics',         name: 'Delaware Insurance Ethics and Unfair Practices',                     number: '12.0', weight: 7.6 },
  ],
};
