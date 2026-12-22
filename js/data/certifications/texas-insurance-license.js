export const cert = {
  slug: 'texas-insurance-license',
  added: '2026-12-22',
  name: 'Texas Life and Health Insurance Agent Exam',
  seoName: 'Texas Life and Health Insurance Exam',
  code: 'TX Life & Health',
  group: 'insurance-license',
  groupLead: true,
  aliases: ['Texas insurance exam', 'Texas life and health insurance license', 'TDI exam', 'Texas life and health exam', 'Texas insurance license test', 'Texas general lines life accident health', 'InsTX-LAH05'],
  vendor: 'TDI / Pearson VUE',
  category: 'Insurance',
  country: 'US',
  tagline: 'Practice for the Texas General Lines Life, Accident, Health and HMO agent exam, general and Texas law sections',
  // Facts checked 2026-12-22 on official pages only:
  // Pearson VUE Texas Insurance Licensing Candidate Handbook #124400 (October 2024 edition, downloaded 2026-12-22):
  //   https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124400.pdf
  //   "Available exams and fees at test centers": InsTX-LAH05 General Lines - Life, Accident & Health - English, 150 minutes, $49
  //   (InsTX-LAH25 Spanish, same time and fee); two parts (general and state), scored as one exam; pretest questions unscored;
  //   scaled score 0 to 100, passing score 70; retake: a candidate who failed can schedule a new exam within one day, no limit on
  //   attempts; change or cancel at least 48 hours before by phone, else the fee is forfeited; two current signature IDs, the
  //   primary government issued with photo; arrive 30 minutes early; license age 18; apply within 12 months of passing;
  //   $50 application fee per license type; fingerprints through IdentoGO; licenses typically valid two years; 24 CE hours every
  //   two years, 3 of ethics, at least half in a classroom; $50 fine per missing CE hour, up to $500 per license.
  // Content outlines #124401, effective September 1, 2026: https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124401.pdf
  //   Life and Health General Knowledge: 100 scoreable plus 10 pretest questions; Life and Health Agent State Specific: 30 scoreable
  //   plus 5 pretest questions (so 145 questions, 130 scored).
  // TDI General lines life, accident, health and HMO license, apply: https://www.tdi.texas.gov/agent/general-life-apply.html
  //   (last updated 11/2/2026): $50 application fee, apply through Sircon or NIPR, IdentoGO fingerprints, 180-day temporary license.
  // Domain weights are this bank's share of questions, sized in proportion to the outline's scoreable item counts.
  about: 'The Texas General Lines Life, Accident, Health and HMO agent license lets you sell life insurance, annuities, and health coverage in Texas. The Texas Department of Insurance (TDI) sets the exam and Pearson VUE delivers it at test centers in English or Spanish. The exam has two parts scored as one: a general knowledge section on life and health products, provisions, underwriting, and social insurance, and a Texas section on the Texas Insurance Code and TDI rules (licensing, continuing education, unfair practices, claims, replacement, small group, Medicare supplement, and HMOs). This practice test follows the September 1, 2026 content outline, with one quiz per outline section and Texas law questions checked against the statute text.',
  details: 'TDI license, Pearson VUE exam (InsTX-LAH05) · 145 questions (130 scored, 15 pretest) · 150 minutes · Scaled passing score 70 · $49 exam fee · $50 license application fee · Fingerprints required · 24 CE hours every two years',
  exam: { questions: '145 (130 scored: 100 general knowledge, 30 Texas law; plus 15 unscored pretest questions)', minutes: 150,
    passing: 'Scaled score of 70 on a 0 to 100 scale',
    cost: '$49 exam fee, plus a $50 TDI license application fee after you pass',
    delivery: 'Pearson VUE test centers, in English or Spanish',
    validity: 'Individual licenses are typically valid for two years; 24 hours of continuing education (3 in ethics) each period',
    prerequisites: 'Age 18; apply for the license within 12 months of passing, with an IdentoGO fingerprint receipt',
    retake: 'No limit on attempts; after a failed exam you can schedule a new one within one day, paying the fee again',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124400.pdf' },
  officialSources: [
    { label: 'Texas Insurance Licensing Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124400.pdf' },
    { label: 'Texas Insurance Content Outlines, effective September 1, 2026 (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124401.pdf' },
    { label: 'Texas Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/tx/insurance.html' },
    { label: 'General lines life, accident, health and HMO license: apply (TDI)', url: 'https://www.tdi.texas.gov/agent/general-life-apply.html' },
    { label: 'Texas Insurance Code (Texas Legislature)', url: 'https://statutes.capitol.texas.gov/' },
  ],
  faq: [
    { q: 'How many questions are on the Texas life and health insurance exam?',
      a: 'The General Lines Life, Accident and Health exam has 145 questions. 130 are scored: 100 on general life and health knowledge and 30 on Texas law. The other 15 are unscored pretest questions mixed in with the rest, so answer every question.' },
    { q: 'How long is the Texas life and health insurance exam?',
      a: 'You get 150 minutes. That is a little over a minute per question, so pace yourself and do not get stuck on one item.' },
    { q: 'What score do you need to pass the Texas insurance exam?',
      a: 'You need a scaled score of 70. Pearson VUE converts your raw score to a 0 to 100 scale, so 70 is not the same as 70% of the questions. The general and Texas sections are scored together as one exam, not separately.' },
    { q: 'How much does the Texas life and health insurance exam cost?',
      a: 'The Pearson VUE exam fee is $49. You pay it when you book, since payment is not accepted at the test center. After you pass, TDI charges a $50 license application fee.' },
    { q: 'What happens if you fail the Texas insurance exam?',
      a: 'You can schedule a new exam within one day of the failed attempt, and there is no limit on attempts. You pay the exam fee each time.' },
    { q: 'How long do you have to apply for the license after passing?',
      a: 'You must submit a complete license application within 12 months of passing. After that, you have to pass the exam again. You apply online through Sircon or NIPR, and most applicants also send TDI an IdentoGO fingerprint receipt.' },
    { q: 'How many continuing education hours does a Texas life and health agent need?',
      a: 'Most Texas agent licenses need 24 hours of continuing education every two years, including 3 hours of ethics, with at least half in a classroom setting. Missing hours bring a $50 fine per hour, up to $500 per license.' },
    { q: 'Is there a free Texas life and health insurance practice test?',
      a: 'Yes. This practice test is free, with an explanation for every answer and no account required. It has one quiz for each section of the September 1, 2026 content outline, including the Texas law sections.' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Shop Texas Life and Health Insurance Exam Prep on Amazon', url: 'https://www.amazon.com/s?k=texas+life+and+health+insurance+exam+prep&tag=0003aa-20' },
  ],
  domains: [
    { slug: 'life-policy-types',                       name: 'Types of Life Policies',                                  number: '1.0',  weight: 11.6 },
    { slug: 'life-riders-provisions-options',          name: 'Life Policy Riders, Provisions, Options and Exclusions',  number: '2.0',  weight: 11.6 },
    { slug: 'life-application-underwriting-delivery',  name: 'Application, Underwriting and Policy Delivery',           number: '3.0',  weight: 9.2 },
    { slug: 'retirement-and-other-insurance-concepts', name: 'Retirement and Other Insurance Concepts',                 number: '4.0',  weight: 6 },
    { slug: 'health-policy-types',                     name: 'Types of Health Policies',                                number: '5.0',  weight: 12.4 },
    { slug: 'health-provisions-clauses-riders',        name: 'Health Policy Provisions, Clauses and Riders',            number: '6.0',  weight: 11.6 },
    { slug: 'social-insurance-and-health-concepts',    name: 'Social Insurance and Other Health Concepts',              number: '7.0',  weight: 8.4 },
    { slug: 'field-underwriting-procedures',           name: 'Field Underwriting Procedures',                           number: '8.0',  weight: 6 },
    { slug: 'texas-rules-life-and-health',             name: 'Texas Statutes and Rules Common to Life and Health',      number: '9.0',  weight: 10.8 },
    { slug: 'texas-rules-life-only',                   name: 'Texas Statutes and Rules for Life Insurance',             number: '10.0', weight: 4.8 },
    { slug: 'texas-rules-accident-health-hmo',         name: 'Texas Statutes and Rules for Accident, Health and HMOs',  number: '11.0', weight: 7.6 },
  ],
  // How to book it (build-seo.mjs, /texas-insurance-license/how-to-book/). Every fact checked on the pages in sources on 2026-12-22.
  booking: {
    name: 'Texas Life and Health Exam',
    checked: '2026-12-22',
    runBy: 'The Texas Department of Insurance (TDI) sets the exam and issues the license. Pearson VUE delivers the exam.',
    register: 'Create a Pearson VUE account for the Texas insurance program (client code TXINS), then book the General Lines - Life, Accident & Health exam online or by phone at (888) 754-7667. Book at least 24 hours before the exam date; walk-ins are not available.',
    registerUrl: 'https://www.pearsonvue.com/us/en/tx/insurance.html',
    account: 'A Pearson VUE web account. The name on it must match the legal name on your government-issued ID.',
    cost: '$49 exam fee (InsTX-LAH05 in English, InsTX-LAH25 in Spanish), paid when you book or with a Pearson VUE voucher; payment is not accepted at the test center. After you pass, the TDI license application fee is $50.',
    delivery: 'Pearson VUE test centers, 150 minutes, in English or Spanish.',
    id: 'Two current forms of signature ID, in English, with names that exactly match your registration: a primary government-issued ID with photo and signature (for example a driver license or passport) and a secondary ID with a signature (for example a Social Security card or a credit or debit card). Expired IDs are refused, with no grace period.',
    reschedule: 'Call Pearson VUE at least 48 hours before the exam to change or cancel; you can move the fee to a new booking or ask for a refund. With less notice, or if you miss the exam, the fee is lost, except for an excused absence (illness, death in the family, accident, court or jury duty, military duty, weather) requested within 14 days.',
    retake: 'After a failed exam you can schedule a new one within one day, with no limit on attempts. Each attempt needs a new exam fee.',
    steps: [
      'Read the Pearson VUE Texas Insurance Licensing Candidate Handbook and the September 1, 2026 content outline.',
      'Create your Pearson VUE account and book the General Lines - Life, Accident & Health exam online or by phone, paying the $49 fee.',
      'Arrive at the test center 30 minutes early with two acceptable forms of ID.',
      'Get fingerprinted through IdentoGO (most applicants need this) and keep the receipt.',
      'Within 12 months of passing, apply for the license through Sircon or NIPR and pay the $50 application fee.',
    ],
    sources: [
      { name: 'Texas Insurance Licensing Candidate Handbook (Pearson VUE)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/124400.pdf' },
      { name: 'Texas Insurance exams (Pearson VUE)', url: 'https://www.pearsonvue.com/us/en/tx/insurance.html' },
      { name: 'General lines life, accident, health and HMO license: apply (TDI)', url: 'https://www.tdi.texas.gov/agent/general-life-apply.html' },
    ],
  },
};
