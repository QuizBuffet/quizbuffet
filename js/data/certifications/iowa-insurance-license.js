export const cert = {
  slug: 'iowa-insurance-license',
  added: '2026-12-22',
  name: 'Iowa Life and Health Insurance Producer Exam',
  seoName: 'Iowa Life and Health Insurance Exam',
  code: 'IA Life & Health',
  group: 'insurance-license',
  aliases: ['Iowa insurance exam', 'Iowa life and health insurance license', 'Iowa insurance producer exam'],
  vendor: 'Iowa Insurance Division / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Iowa Life and Accident and Health producer exams, general knowledge and Iowa law parts',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE Iowa Insurance Licensing Candidate Handbook #121600 (July 2025, rev01/2026):
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121600.pdf
  //   Life exam 12-IA-01 and Accident & Health exam 12-IA-02: 2 hours and $44 each. Each major lines exam has a general part and an
  //   Iowa state part. Reserve online at least 24 hours ahead, no walk-ins; test center or OnVUE online. The passing score is set by
  //   the Iowa Insurance Division (no number published). Score report says pass or fail; a failed report shows a numeric score with
  //   diagnostics. Wait 24 hours before booking a retake. Apply through NIPR within 90 days of passing. Residents: Iowa resident,
  //   at least 18 before testing, valid Social Security number.
  // Content outlines #121601: the outlines effective January 1, 2027 are used here (the January 1, 2026 outlines apply before that).
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121601.pdf
  //   Life: General 50 scored + 5 pretest; Iowa 27 scored + 5 pretest (15 common to all lines, 12 life). A&H: General 50 scored + 5
  //   pretest; Iowa 30 scored + 5 pretest (15 common, 15 A&H). So 87 questions on the Life exam and 90 on the A&H exam.
  // Iowa Code 522B.5(1)(c): $50 resident producer license fee. 191 IAC 11.3(1): 36 CE credits each CE term, 3 in ethics.
  // Domain weights are this bank's share of questions, sized in proportion to the outlines' scored item counts.
  about: 'An Iowa resident insurance producer license with the life and accident and health lines of authority lets you sell life insurance, annuities, and health and disability coverage in Iowa. The Iowa Insurance Division sets the requirements and Pearson VUE delivers the exams. Life (12-IA-01) and Accident and Health (12-IA-02) are separate exams, and each has a general knowledge part and an Iowa law part. This practice test covers both exams in one place, with one quiz per section of the content outlines that take effect January 1, 2027: four life sections, four accident and health sections, the Iowa laws common to all lines (the Insurance Commissioner, licensing, continuing education, and unfair trade practices), and the Iowa rules for life insurance and annuities and for accident and health insurance. Iowa law questions are checked against the Iowa Code and the Iowa Administrative Code, agency 191. QuizBuffet is independent and is not affiliated with the Iowa Insurance Division or Pearson VUE.',
  details: 'Iowa Insurance Division license, Pearson VUE exams · Life and Accident and Health are separate exams, each with a general part and an Iowa law part · 2 hours and $44 per exam · $50 producer license fee · Apply within 90 days of passing · 36 CE credits each term, 3 in ethics',
  exam: { questions: '87 on the Life exam (55 general knowledge plus 32 Iowa law) and 90 on the Accident and Health exam (55 plus 35), including unscored pretest questions', minutes: 240,
    passing: 'Set by the Iowa Insurance Division; the score report says pass or fail',
    cost: '$44 per exam; the resident producer license fee is $50',
    delivery: 'Pearson VUE test centers or online with OnVUE',
    validity: 'Apply for the license through NIPR within 90 days of passing; CE is 36 credits each term, 3 in ethics',
    prerequisites: 'Iowa resident, at least 18 before testing, valid Social Security number',
    retake: 'Wait 24 hours after a failed exam before booking a retake',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121600.pdf' },
  officialSources: [
    { label: 'Iowa Insurance Licensing Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121600.pdf' },
    { label: 'Iowa Insurance Supplement content outlines (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/121601.pdf' },
    { label: 'Iowa Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/ia/insurance.html' },
    { label: 'Iowa Insurance Division', url: 'https://iid.iowa.gov' },
    { label: 'Iowa Code (Iowa Legislature)', url: 'https://www.legis.iowa.gov/law/iowaCode' },
  ],
  faq: [
    { q: 'Is the Iowa life and health insurance exam one test or two?',
      a: 'Two. Iowa gives a Life exam (12-IA-01) and an Accident and Health exam (12-IA-02), and you need both for a life and health license. Each exam has a general knowledge part and an Iowa law part.' },
    { q: 'How many questions are on the Iowa life and health insurance exams?',
      a: 'Under the content outlines effective January 1, 2027, the Life exam has 55 general questions (50 scored) and 32 Iowa questions (27 scored). The Accident and Health exam has 55 general questions (50 scored) and 35 Iowa questions (30 scored). Pretest questions are not marked, so answer every question as if it counts.' },
    { q: 'Did the Iowa insurance exam change on January 1, 2027?',
      a: 'Pearson VUE published new Iowa content outlines that apply to exams taken on or after January 1, 2027. The question counts per section stay the same; the changes are mostly updated references to Iowa law. This practice test follows the 2027 outlines.' },
    { q: 'How long is the Iowa insurance exam and what does it cost?',
      a: 'The Pearson VUE handbook lists 2 hours and $44 for each exam, so Life and Accident and Health together cost $88. The resident producer license fee is $50, paid when you apply through NIPR.' },
    { q: 'What score do you need to pass the Iowa insurance exam?',
      a: 'The Iowa Insurance Division sets the passing score and the handbook does not publish a number. Your score report says pass or fail; if you fail, it shows your score and how you did on the general and Iowa parts.' },
    { q: 'What happens if you fail the Iowa insurance exam?',
      a: 'You can book the exam again, but you must wait 24 hours before making the new reservation, and you pay the exam fee again. Retakes are not booked at the test center.' },
    { q: 'How long do you have to apply after passing?',
      a: 'You must complete the license application through NIPR within 90 days of passing the exam. Allow 3 to 4 business days for your result to reach NIPR.' },
    { q: 'How many continuing education credits does an Iowa producer need?',
      a: 'A resident producer needs 36 continuing education credits each CE term, and 3 of them must be in ethics.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                 name: 'Iowa Life Policy Types',                                       number: '1.0',  weight: 10.4 },
    { slug: 'life-riders-provisions',            name: 'Iowa Life Policy Riders, Provisions, Options and Exclusions',  number: '2.0',  weight: 10.4 },
    { slug: 'life-application-underwriting',     name: 'Iowa Life Application, Underwriting and Policy Delivery',      number: '3.0',  weight: 8.8 },
    { slug: 'life-retirement-concepts',          name: 'Iowa Life Retirement and Other Insurance Concepts',            number: '4.0',  weight: 5.6 },
    { slug: 'health-policy-types',               name: 'Iowa Accident and Health Policy Types',                        number: '5.0',  weight: 11.2 },
    { slug: 'health-provisions-riders',          name: 'Iowa Accident and Health Policy Provisions, Clauses and Riders', number: '6.0', weight: 10.4 },
    { slug: 'social-insurance-health-concepts',  name: 'Iowa Social Insurance and Other Health Concepts',              number: '7.0',  weight: 8 },
    { slug: 'health-field-underwriting',         name: 'Iowa Health Field Underwriting Procedures',                    number: '8.0',  weight: 5.6 },
    { slug: 'iowa-laws-all-lines',               name: 'Iowa Insurance Laws Common to All Lines',                      number: '9.0',  weight: 13.6 },
    { slug: 'iowa-laws-life',                    name: 'Iowa Laws for Life Insurance and Annuities',                   number: '10.0', weight: 7.2 },
    { slug: 'iowa-laws-health',                  name: 'Iowa Laws for Accident and Health Insurance',                  number: '11.0', weight: 8.8 },
  ],
};
