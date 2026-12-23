export const cert = {
  slug: 'kansas-insurance-license',
  added: '2026-12-22',
  name: 'Kansas Life and Health Insurance Producer Exam',
  seoName: 'Kansas Life and Health Insurance Exam',
  code: 'KS Life & Health',
  group: 'insurance-license',
  aliases: ['Kansas insurance exam', 'Kansas life and health insurance license', 'Kansas insurance producer exam'],
  vendor: 'Kansas Insurance Department / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Kansas Life and Accident and Health Producer exam, general knowledge and Kansas law sections',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE Kansas Insurance Candidate Handbook #121700:
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121700.pdf
  //   12-KS-05 KS Life and Accident & Health Producer: 150 minutes, $64 (single line exams 12-KS-01 and 12-KS-02: 90 minutes, $57).
  //   Passing score 70% on each exam, set by the Kansas Department of Insurance. Retake: wait 24 hours to schedule and at least
  //   seven calendar days to retest; no limit on attempts. Exam scores valid two years. Spanish combination exams at test centers only.
  //   License steps: Kansas tax clearance, fingerprints (valid 365 days) and waiver form, NIPR application with a $30 application fee
  //   and a $60 fingerprinting fee (both nonrefundable). CE: 18 hours every two years, 3 in ethics, due the last day of the birth month.
  // Content outlines #121703 (effective March 1, 2025): https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121703.pdf
  //   Combined outline: 140 scored questions plus 14 pretest; sections I to XII: 15, 15, 12, 8, 16, 15, 6, 5, 8, 18, 11, 11.
  // K.S.A. 40-4905: producer applicant at least 18 years old.
  // Delivery: the handbook describes Pearson VUE test centers only; online proctoring was not confirmed, so it is not claimed.
  // Domain weights are this bank's share of questions, sized in proportion to the outline's scored item counts.
  about: 'A Kansas insurance producer license with the life and accident and health lines of authority lets you sell life insurance, annuities, and health and disability coverage in Kansas. The Kansas Insurance Department sets the requirements and Pearson VUE delivers the exams. Most candidates take the combined KS Life and Accident and Health Producer exam, which covers both lines in one 150-minute session. This practice test follows the March 1, 2025 content outline, with one quiz per section: four life sections, four accident and health sections, the Kansas laws common to all lines (the commissioner, licensing, continuing education, unfair trade practices and the guaranty association), and the Kansas rules for life insurance and annuities and for accident and health insurance. Kansas law questions are checked against the Kansas Statutes Annotated, Chapter 40, and the Kansas Administrative Regulations. QuizBuffet is independent and is not affiliated with the Kansas Insurance Department or Pearson VUE.',
  details: 'Kansas Insurance Department license, Pearson VUE exam · Combined Life and Accident and Health exam: 140 scored questions plus 14 pretest, 150 minutes · Passing score 70% · $64 exam fee · $30 application and $60 fingerprinting fees · 18 CE hours every two years',
  exam: { questions: '154 on the combined exam (140 scored plus 14 unscored pretest)', minutes: 150,
    passing: '70%',
    cost: '$64 for the combined Life and Accident and Health exam ($57 for a single line exam); the license application fee is $30 plus a $60 fingerprinting fee',
    delivery: 'Pearson VUE test centers; Spanish versions of the combined exam are offered at test centers',
    validity: 'Exam scores are valid two years; the license renews every two years with 18 hours of continuing education (3 in ethics)',
    prerequisites: 'Age 18, a Kansas tax clearance and fingerprints; no prelicensing course is required',
    retake: 'Wait 24 hours before scheduling a retest and at least seven calendar days before retaking; no limit on attempts',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121700.pdf' },
  officialSources: [
    { label: 'Kansas Insurance Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121700.pdf' },
    { label: 'Kansas Insurance content outlines, effective March 1, 2025 (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121703.pdf' },
    { label: 'Kansas Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/ks/insurance.html' },
    { label: 'Resident producer licensing (Kansas Insurance Department)', url: 'https://www.insurance.kansas.gov/licensing/resident-producer-licensing' },
    { label: 'Kansas Statutes, Chapter 40, Insurance (Kansas Legislature)', url: 'https://www.kslegislature.gov/' },
  ],
  faq: [
    { q: 'Is the Kansas life and health insurance exam one test or two?',
      a: 'You can take it either way. Pearson VUE offers a single Life exam and a single Accident and Health exam (90 minutes each), or the combined KS Life and Accident and Health Producer exam that covers both lines in one 150-minute session.' },
    { q: 'How many questions are on the Kansas life and health insurance exam?',
      a: 'The combined exam has 140 scored questions plus 14 unscored pretest questions. The pretest questions are mixed in and look like the rest, so answer every question as if it counts.' },
    { q: 'What score do you need to pass the Kansas insurance exam?',
      a: 'You need 70% on each exam. The passing score is set by the Kansas Insurance Department.' },
    { q: 'How much does the Kansas insurance exam cost?',
      a: 'The combined Life and Accident and Health exam costs $64, and a single line exam costs $57, paid when you book. When you apply for the license through NIPR you also pay a $30 application fee and a $60 fingerprinting fee, both nonrefundable.' },
    { q: 'What happens if you fail the Kansas insurance exam?',
      a: 'You can try again. You must wait 24 hours before scheduling a retest and at least seven calendar days before retaking the exam. There is no limit on the number of attempts.' },
    { q: 'How long are Kansas insurance exam scores valid?',
      a: 'Two years. You can apply for the license before or after you take the exam, and your fingerprints are valid for 365 days.' },
    { q: 'How many continuing education hours does a Kansas producer need?',
      a: 'You need 18 hours every two years, including 3 hours of ethics. Your due date is the last day of your birth month, in odd years if you were born in an odd year and in even years if you were born in an even year.' },
    { q: 'Is there a free Kansas life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the combined content outline, including the three Kansas law sections.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                 name: 'Kansas Life Policy Types',                                      number: '1.0',  weight: 10.8 },
    { slug: 'life-riders-provisions',            name: 'Kansas Life Policy Riders, Provisions, Options and Exclusions', number: '2.0',  weight: 10.8 },
    { slug: 'life-application-underwriting',     name: 'Kansas Life Application, Underwriting and Policy Delivery',     number: '3.0',  weight: 8.4 },
    { slug: 'life-retirement-concepts',          name: 'Kansas Life Retirement and Other Insurance Concepts',           number: '4.0',  weight: 5.6 },
    { slug: 'health-policy-types',               name: 'Kansas Accident and Health Policy Types',                       number: '5.0',  weight: 11.2 },
    { slug: 'health-provisions-riders',          name: 'Kansas Health Policy Provisions, Clauses and Riders',           number: '6.0',  weight: 10.8 },
    { slug: 'social-insurance-health-concepts',  name: 'Kansas Social Insurance and Other Health Concepts',             number: '7.0',  weight: 8 },
    { slug: 'health-field-underwriting',         name: 'Kansas Health Field Underwriting Procedures',                   number: '8.0',  weight: 5.6 },
    { slug: 'kansas-laws-all-lines',             name: 'Kansas Insurance Laws Common to All Lines',                     number: '9.0',  weight: 12.8 },
    { slug: 'kansas-laws-life',                  name: 'Kansas Laws for Life Insurance and Annuities',                  number: '10.0', weight: 8 },
    { slug: 'kansas-laws-health',                name: 'Kansas Laws for Accident and Health Insurance',                 number: '11.0', weight: 8 },
  ],
};
