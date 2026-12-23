// Sources (read and checked 2026-12-22):
// Pearson VUE, Indiana Real Estate Candidate Handbook #091500:
//   reserve online or by phone (800) 274-2717 at least 48 hours ahead, no walk-ins; change or cancel at least 48 hours ahead or the fee is owed;
//   fees paid by credit card, debit card or voucher when you reserve; arrive 30 minutes early;
//   ReIN-Broker 240 minutes, 145 questions, scaled passing score 75, $58; ReIN-BrokerEnd (Broker by Endorsement) 90 minutes, 60 questions, 75, $55;
//   broker candidates complete the 90-hour prelicensing course first, and both parts must be passed within one year of completing it;
//   fail one part and retake only that part; numeric scores are reported only to candidates who fail.
// Pearson VUE, Indiana Real Estate Content Outlines #091501 (effective March 1, 2025): national portion 80 scored + 5 pretest;
//   Indiana broker state portion 50 scored + 5 to 10 pretest (Commission 5, Licensing 9, Statutory and Regulatory 12,
//   Statutes and Rules Governing Licensees 17, Office Procedures 7).
// Indiana Code IC 25-34.1 (license law), IC 25-1-7 and 25-1-11 (complaints and sanctions), IC 32-21-5 and 32-21-6 (disclosures),
//   and 876 IAC 1 to 10 (commission rules), read on iga.in.gov.
// Indiana licenses only brokers (IC 25-34.1-3-4.1); there is no salesperson license.
// Domain weights are this bank's share of questions, proportional to the outline item counts (national 80, state 50).
export const cert = {
  slug: 'indiana-real-estate-license',
  name: 'Indiana Real Estate Broker Exam',
  seoName: 'Indiana Real Estate',
  code: 'IREC',
  group: 'real-estate',
  lang: 'en',
  country: 'US',
  vendor: 'Indiana Real Estate Commission / Pearson VUE',
  category: 'Real Estate',
  aliases: ['Indiana real estate exam', 'Indiana broker exam', 'Indiana real estate license exam'],
  tagline: 'National and Indiana state law practice for the real estate broker exam',
  about: 'Indiana licenses real estate brokers only, so every new licensee takes the broker exam, given by Pearson VUE for the Indiana Real Estate Commission. It has a national part with 80 scored items on property characteristics, ownership and title, value and appraisal, contracts and agency, practice, disclosures and environmental issues, financing and settlement, and math, and a state part with 50 scored items on the commission, licensing, statutory and regulatory requirements, the statutes and rules that govern licensees, and office procedures. QuizBuffet questions follow the current Pearson VUE content outlines, the Indiana license law in IC 25-34.1, the commission rules in 876 IAC, and the Indiana seller disclosure and psychologically affected property statutes. QuizBuffet is independent and is not affiliated with the Indiana Real Estate Commission, the Indiana Professional Licensing Agency or Pearson VUE.',
  details: 'National part 80 scored items plus 5 pretest · State part 50 scored items plus 5 to 10 pretest · 145 questions in 240 minutes · Scaled passing score 75 · $58 exam fee · 90-hour prelicensing course · Pearson VUE test centers',
  exam: {
    questions: '145 (130 scored: 80 national and 50 Indiana state law, plus unscored pretest items)',
    minutes: 240,
    passing: 'A scaled score of 75 on each part; you must pass both the national and the state part',
    cost: '$58 exam fee, paid to Pearson VUE when you reserve',
    delivery: 'Pearson VUE test centers; reserve online or by phone at least 48 hours ahead, no walk-ins',
    validity: 'Both parts must be passed within one year of completing the 90-hour prelicensing course',
    prerequisites: 'The 90-hour Indiana broker prelicensing course; to be licensed you must also be at least 18 and have a high school diploma or equivalent',
    retake: 'Make a new reservation online or by phone; if you pass one part and fail the other, you retake only the failed part',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091500.pdf',
  },
  officialSources: [
    { label: 'Pearson VUE: Indiana Real Estate Candidate Handbook (PDF)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091500.pdf' },
    { label: 'Pearson VUE: Indiana Real Estate Content Outlines (PDF)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/091501.pdf' },
    { label: 'Pearson VUE: Indiana Real Estate exams', url: 'https://www.pearsonvue.com/us/en/in/realestate.html' },
    { label: 'Indiana Professional Licensing Agency: Real Estate Commission', url: 'https://www.in.gov/pla/professions/real-estate-home/' },
    { label: 'Indiana Code Title 25 (IC 25-34.1, Real Estate Brokers)', url: 'https://iga.in.gov/laws/2026/ic/titles/25#25-34.1' },
    { label: 'Indiana Administrative Code Title 876 (Real Estate Commission)', url: 'https://iar.iga.in.gov/code/current/876' },
  ],
  faq: [
    { q: 'How many questions are on the Indiana real estate broker exam?',
      a: 'The exam has 145 questions. 130 are scored: 80 on the national part and 50 on the Indiana state part. The rest are unscored pretest items (5 on the national part and 5 to 10 on the state part) that look like scored ones, so answer every question.' },
    { q: 'What score do you need to pass the Indiana real estate exam?',
      a: 'The passing score is a scaled 75, set by the Indiana Professional Licensing Agency with Pearson VUE. A scaled score is not the percentage of questions you got right, and you must pass both the national and the state part.' },
    { q: 'How long is the Indiana real estate broker exam?',
      a: 'You get 240 minutes (four hours) for both parts. Plan to arrive at the test center 30 minutes early to check in.' },
    { q: 'How much does the Indiana real estate exam cost?',
      a: 'The Pearson VUE fee for the broker exam is $58, paid by credit card, debit card or voucher when you reserve. If you change or cancel less than 48 hours before the exam, you still owe the fee.' },
    { q: 'Does Indiana have a real estate salesperson license?',
      a: 'No. Indiana licenses brokers only, so every new licensee takes the broker exam and starts as a broker associated with a broker company. Managing broker is a further step that takes added experience and education.' },
    { q: 'What do I need before I can take the Indiana real estate exam?',
      a: 'You must complete the 90-hour broker prelicensing course first. You then have one year from finishing the course to pass both parts of the exam, and to be licensed you must be at least 18 with a high school diploma or equivalent.' },
    { q: 'What happens if you fail one part of the Indiana real estate exam?',
      a: 'You retake only the part you failed, by making a new reservation online or by phone (not at the test center). Both parts still have to be passed within one year of finishing your prelicensing course.' },
    { q: 'What do I have to do after I get my Indiana broker license?',
      a: 'In your first two years you complete 30 hours of postlicensing education instead of continuing education. After that, brokers complete 12 hours of continuing education each year, 36 hours per three-year license period.' },
  ],
  affiliates: [],
  added: '2026-12-22',
  domains: [
    { slug: 'property-characteristics',      name: 'Indiana Real Property Characteristics and Land Use',     number: '1.0',  weight: 7.5 },
    { slug: 'ownership-and-title',           name: 'Indiana Ownership, Transfer, and Recording of Title',    number: '2.0',  weight: 6 },
    { slug: 'value-and-appraisal',           name: 'Indiana Property Value and Appraisal',                   number: '3.0',  weight: 7.5 },
    { slug: 'contracts-and-agency',          name: 'Indiana Real Estate Contracts and Agency',               number: '4.0',  weight: 11.5 },
    { slug: 'real-estate-practice',          name: 'Indiana Real Estate Practice',                           number: '5.0',  weight: 9 },
    { slug: 'disclosures-and-environmental', name: 'Indiana Property Disclosures and Environmental Issues',  number: '6.0',  weight: 7 },
    { slug: 'financing-and-settlement',      name: 'Indiana Financing and Settlement',                       number: '7.0',  weight: 6 },
    { slug: 'real-estate-math',              name: 'Indiana Real Estate Math Calculations',                  number: '8.0',  weight: 6 },
    { slug: 'real-estate-commission',        name: 'Indiana Real Estate Commission',                         number: '9.0',  weight: 4 },
    { slug: 'licensing',                     name: 'Indiana Real Estate Licensing',                          number: '10.0', weight: 7 },
    { slug: 'statutory-requirements',        name: 'Indiana Statutory and Regulatory Requirements',          number: '11.0', weight: 9.5 },
    { slug: 'agency-relationships',          name: 'Indiana Real Estate Agency Relationships',               number: '12.0', weight: 6.5 },
    { slug: 'licensee-conduct',              name: 'Indiana Licensee Conduct',                               number: '13.0', weight: 7 },
    { slug: 'office-procedures',             name: 'Indiana Real Estate Office Procedures',                  number: '14.0', weight: 5.5 },
  ],
};
