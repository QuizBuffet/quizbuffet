export const cert = {
  slug: 'colorado-insurance-license',
  added: '2026-12-22',
  name: 'Colorado Life and Health Insurance Producer Exam',
  seoName: 'Colorado Life and Health Insurance Exam',
  code: 'CO Life & Health',
  group: 'insurance-license',
  aliases: ['Colorado insurance exam', 'Colorado life and health insurance license', 'Colorado insurance producer exam'],
  vendor: 'Colorado Division of Insurance / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Colorado Life and Accident and Health producer exams, general knowledge and Colorado law parts',
  // Facts checked 2026-12-22 on official sources only:
  // Pearson VUE Colorado Insurance Licensing Candidate Handbook #120600 (July 2026):
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120600.pdf
  //   Life (01) 2 hours and Accident and Health (02) 2 hours. Up to two exams in one session for a single fee of $41, paid when booking.
  //   Change or cancel at least 48 hours ahead. Retake: wait 24 hours before making a new reservation. Scaled scores 0 to 100, passing
  //   score set by the Division (number not published); numeric scores reported only to failing candidates. Passing scores valid one year
  //   and the license application must be received within one year. Resident Life and A&H applicants must finish pre-licensing training
  //   first (valid one year). Spanish versions available. License fee $44 per authority (resident new), renewal $27 per authority;
  //   continuation every two years on the last day of the birth month; 24 CE hours with 3 in ethics and 18 in the lines held.
  // 3 CCR 702-1, Regulation 1-2-5: 50 pre-licensing hours per line (3 ethics, 3 general Colorado law, 4 line Colorado law).
  // Content outlines #120606, effective January 1, 2024: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120606.pdf
  //   Life: 50 scored plus 5 pretest general, 30 scoreable plus 5 pretest Colorado (90 items). Accident and Health: 50 plus 5 general,
  //   30 plus 6 Colorado (91 items).
  // Domain weights are this bank's share of questions.
  about: 'A Colorado insurance producer license with the life and the accident and health lines of authority lets you sell life insurance, annuities, and health and disability coverage in Colorado. The Colorado Division of Insurance, part of the Department of Regulatory Agencies, sets the requirements and Pearson VUE delivers the exams. Life and Accident and Health are two separate exams, and each one has a general knowledge part and a Colorado law part. Before you test you must finish 50 hours of pre-licensing training for each line. This free practice test follows the Pearson VUE content outlines: life policies, riders and provisions, underwriting and retirement concepts; health policy types, provisions, social insurance and field underwriting; and Colorado law for all lines, for life and annuities, and for sickness and accident insurance. QuizBuffet is an independent study site and is not affiliated with the Colorado Division of Insurance or Pearson VUE.',
  details: 'Colorado Division of Insurance license, Pearson VUE exams · Life and Accident and Health are separate 2-hour exams, each with a general part and a Colorado law part · 50 hours of pre-licensing training per line · $41 covers up to two exams in one session · $44 license fee per line of authority · 24 CE hours every two years',
  exam: { questions: '181 (two exams: Life 90, with 55 general knowledge and 35 Colorado law; Accident and Health 91, with 55 general knowledge and 36 Colorado law; pretest items included)', minutes: 240,
    passing: 'Scaled score set by the Colorado Division of Insurance (0 to 100 scale); numeric scores are reported only to failing candidates',
    cost: '$41 for up to two exams taken in one session, paid when booking. The resident producer license fee is $44 per line of authority',
    delivery: 'Pearson VUE test centers, by reservation (no walk-ins); Spanish versions available',
    validity: 'Passing scores are valid one year; the license is continued every two years with 24 hours of continuing education (3 in ethics)',
    prerequisites: 'Age 18, Colorado resident, and 50 hours of pre-licensing training for each line, completed within one year before passing',
    retake: 'Wait 24 hours before making a new reservation for a retake',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120600.pdf' },
  officialSources: [
    { label: 'Colorado Insurance Licensing Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120600.pdf' },
    { label: 'Colorado Insurance content outlines, effective January 1, 2024 (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/120606.pdf' },
    { label: 'Colorado Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/co/insurance.html' },
    { label: 'Colorado Division of Insurance', url: 'https://doi.colorado.gov/' },
    { label: 'Colorado Revised Statutes (Colorado General Assembly)', url: 'https://leg.colorado.gov/colorado-revised-statutes' },
  ],
  faq: [
    { q: 'Is the Colorado life and health insurance exam one test or two?',
      a: 'Two. Colorado gives a Life exam and an Accident and Health exam, and you need both for a life and health license. Each exam has a general knowledge part and a Colorado law part, and each allows 2 hours. You can take both in one session at a Pearson VUE test center.' },
    { q: 'How many questions are on the Colorado life and health insurance exams?',
      a: 'Under the January 1, 2024 content outlines, the Life exam has 55 general knowledge questions (50 scored) and 35 Colorado law questions (30 scored). The Accident and Health exam has 55 general questions (50 scored) and 36 Colorado questions (30 scored). Pretest questions are mixed in and are not marked.' },
    { q: 'Do you need pre-licensing training for the Colorado insurance exam?',
      a: 'Yes. Colorado residents must complete 50 hours of pre-licensing training for each line, including 3 hours of ethics, 3 hours of general Colorado law and 4 hours of Colorado law for that line. The training is valid for one year, so you must pass the exam within a year of finishing it.' },
    { q: 'How much does the Colorado insurance exam cost?',
      a: 'The Pearson VUE fee is $41, and it covers up to two exams taken in one session, such as Life and Accident and Health. After you pass, the resident license fee is $44 for each line of authority.' },
    { q: 'What score do you need to pass the Colorado insurance exam?',
      a: 'The Division of Insurance sets the passing score on a scaled range of 0 to 100. The scaled score is not the number or percentage of questions you got right. If you pass, you are not given a number; if you fail, you see your score to show how close you came.' },
    { q: 'What happens if you fail the Colorado insurance exam?',
      a: 'You can book a retake, but you must wait 24 hours before making the new reservation, and you cannot book it at the test center. Book it online or by phone the same way as the first exam.' },
    { q: 'How many continuing education hours does a Colorado producer need?',
      a: 'Starting with your second two-year cycle, you need 24 hours of continuing education, including 3 hours of ethics and at least 18 hours in the lines you hold. Up to 12 extra hours earned in the last 120 days of a cycle can carry over.' },
    { q: 'Is there a free Colorado life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the life and health content outlines, including the three Colorado law sections.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'life-policy-types',                 name: 'Colorado Life Policy Types',                                   number: '1.0',  weight: 10.8 },
    { slug: 'life-provisions-riders',            name: 'Colorado Life Provisions, Riders, Options and Exclusions',     number: '2.0',  weight: 10.8 },
    { slug: 'life-application-underwriting',     name: 'Colorado Life Application, Underwriting and Policy Delivery',  number: '3.0',  weight: 8.4 },
    { slug: 'life-retirement-concepts',          name: 'Colorado Life Retirement and Other Insurance Concepts',        number: '4.0',  weight: 5.6 },
    { slug: 'health-policy-types',               name: 'Colorado Accident and Health Policy Types',                    number: '5.0',  weight: 11.2 },
    { slug: 'health-provisions-riders',          name: 'Colorado Accident and Health Provisions, Clauses and Riders',  number: '6.0',  weight: 10.8 },
    { slug: 'social-insurance-health-concepts',  name: 'Colorado Social Insurance and Other Health Concepts',          number: '7.0',  weight: 7.6 },
    { slug: 'health-field-underwriting',         name: 'Colorado Health Field Underwriting Procedures',                number: '8.0',  weight: 5.6 },
    { slug: 'colorado-laws-all-lines',           name: 'Colorado Insurance Laws Common to All Lines',                  number: '9.0',  weight: 14 },
    { slug: 'colorado-laws-life',                name: 'Colorado Laws for Life Insurance and Annuities',               number: '10.0', weight: 7.2 },
    { slug: 'colorado-laws-health',              name: 'Colorado Laws for Sickness and Accident Insurance',            number: '11.0', weight: 8 },
  ],
};
