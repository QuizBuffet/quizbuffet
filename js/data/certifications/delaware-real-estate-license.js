// Sources (read and checked 2026-12-22):
// Pearson VUE, Delaware Real Estate Candidate Handbook #090800 (January 2026):
//   Quick Reference ($88 exam fee paid at reservation, reserve online or by phone at least 24 hours ahead, no walk-ins,
//   arrive 30 minutes early, four hours), p.1 complete prelicensing education before testing, apply to the commission after passing,
//   p.4 change or cancel at least 48 hours ahead or forfeit the fee,
//   p.7 pass/fail score report; fail one portion and retake only that portion within one year of completing prelicensing education;
//   not passing both parts in 3 or fewer attempts means retaking the prelicensing course; wait 24 hours to reserve a retake;
//   scaled score 0 to 100, passing score 70.
// Pearson VUE, Delaware Real Estate State Content Outlines #090802 (04/2025): national salesperson outline effective April 1, 2025
//   (80 scored + 5 pretest); Delaware Laws, Rules, and Regulations outline effective June 1, 2020 (salesperson 40 scored + 10 pretest).
// Delaware Division of Professional Regulation, Real Estate Salesperson page (dpr.delaware.gov/boards/realestate/ressalesperson/):
//   99-hour Delaware salesperson prelicensing course; 12 hours of new licensee modules within 90 days of license issuance.
// 24 Del. C. ch. 29 (sec. 2903 commission, 2907 age 18, 2922 Guaranty Fund) and Commission regulations 2900
//   (2.1.2 three attempts, 12.1 licenses expire April 30 of even-numbered years, 14.1.2 21 CE hours in 7 modules, 14.13 new licensees).
// Domain weights are this bank's share of questions, proportional to the outline item counts (national 80, state 40).
export const cert = {
  slug: 'delaware-real-estate-license',
  name: 'Delaware Real Estate Salesperson Exam',
  seoName: 'Delaware Real Estate',
  code: 'DREC',
  group: 'real-estate',
  lang: 'en',
  country: 'US',
  vendor: 'Delaware Real Estate Commission / Pearson VUE',
  category: 'Real Estate',
  aliases: ['Delaware real estate exam', 'DE real estate license exam', 'Delaware salesperson exam'],
  tagline: 'National and Delaware state law practice for the real estate salesperson exam',
  about: 'The Delaware real estate salesperson exam is given by Pearson VUE for the Delaware Real Estate Commission. It has a general (national) portion with 80 scored items on property characteristics, ownership and title, value and appraisal, contracts and agency, practice, disclosures and environmental issues, financing and settlement, and math, and a state portion with 40 scored items on the commission and licensing, the statutory rules for licensee activities, agency relationships, and other Delaware laws such as the Unit Property Act, DUCIOA, the Landlord-Tenant Code, the realty transfer tax and the Delaware Fair Housing Act. You get four hours and must pass both portions. QuizBuffet questions follow the current Pearson VUE content outlines, 24 Del. C. ch. 29, the Real Estate Commission regulations (2900) and the other Delaware statutes named in the state outline. QuizBuffet is independent and is not affiliated with the Delaware Real Estate Commission, the Division of Professional Regulation or Pearson VUE.',
  details: 'General portion 80 scored items plus 5 pretest · State portion 40 scored items plus 10 pretest · Four hours · Scaled passing score 70 · $88 exam fee · 99-hour prelicensing course · Pearson VUE test centers',
  exam: {
    questions: '135 (120 scored: 80 general and 40 Delaware state law, plus 15 unscored pretest items)',
    minutes: 240,
    passing: 'A scaled score of 70 (on a 0 to 100 scale) on each portion; you must pass both the general and the state portion',
    cost: '$88 exam fee, paid to Pearson VUE when you reserve',
    delivery: 'Pearson VUE test centers; reserve online or by phone at least 24 hours ahead, no walk-ins',
    prerequisites: 'The 99-hour Delaware salesperson prelicensing course completed before the exam; bring the original course completion certificate',
    retake: 'Wait 24 hours before reserving again; retake only the portion you failed within one year of finishing the prelicensing course, and retake the course if you do not pass both portions in 3 attempts',
    source: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf',
  },
  officialSources: [
    { label: 'Pearson VUE: Delaware Real Estate Candidate Handbook (PDF)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090800.pdf' },
    { label: 'Pearson VUE: Delaware Real Estate State Content Outlines (PDF)', url: 'https://www.pearsonvue.com/content/dam/VUE/vue/en/documents/publications/090802.pdf' },
    { label: 'Pearson VUE: Delaware Real Estate exams', url: 'https://www.pearsonvue.com/us/en/de/realestate.html' },
    { label: 'Delaware Real Estate Commission (Division of Professional Regulation)', url: 'https://dpr.delaware.gov/boards/realestate/' },
    { label: 'Delaware Code Title 24, Chapter 29 (Real Estate)', url: 'https://delcode.delaware.gov/title24/c029/index.html' },
    { label: 'Delaware Administrative Code 2900 (Real Estate Commission)', url: 'https://regulations.delaware.gov/AdminCode/title24/2900' },
  ],
  faq: [
    { q: 'How many questions are on the Delaware real estate salesperson exam?',
      a: 'The exam has 120 scored items: 80 on the general (national) portion and 40 on the Delaware state portion. Pearson VUE also adds unscored pretest items (5 on the general portion and 10 on the state portion) that look like scored ones, so answer every question.' },
    { q: 'What score do you need to pass the Delaware real estate exam?',
      a: 'The passing score is a scaled 70 on a 0 to 100 scale, set by the Delaware Real Estate Commission with Pearson VUE. The scaled score is not the number or percentage of questions you got right, and you must pass both the general and the state portion.' },
    { q: 'How long is the Delaware real estate exam?',
      a: 'You get four hours, and you should arrive at the test center 30 minutes early. You leave with your score report; if you pass, it explains how to apply for your license with the commission.' },
    { q: 'How much does the Delaware real estate exam cost?',
      a: 'The Pearson VUE exam fee is $88, paid by credit card, debit card or voucher when you reserve. It is not refunded unless you change or cancel at least 48 hours before your exam. License fees are paid separately to the Division of Professional Regulation.' },
    { q: 'What do I need before I can take the Delaware real estate exam?',
      a: 'You must complete the 99-hour Delaware salesperson prelicensing course first and bring the original completion certificate from an approved Delaware school, plus two forms of signed ID. Delaware salesperson applicants must be at least 18 and apply for the license within 12 months of finishing the course.' },
    { q: 'What happens if you fail the Delaware real estate exam?',
      a: 'You wait 24 hours before reserving again and retake only the portion you failed, as long as you do it within one year of finishing the prelicensing course. If you do not pass both portions in 3 attempts or fewer, you must retake the prelicensing course.' },
    { q: 'Is the Delaware real estate exam hard?',
      a: 'It covers a lot: national principles and math plus Delaware rules that differ from other states, such as statutory agency and the Consumer Information Statement, the seller disclosure and radon forms, Guaranty Fund limits, the realty transfer tax and the Landlord-Tenant Code. The state portion has 40 scored items, so practice both portions until you pass each one comfortably.' },
    { q: 'What do I have to do after I get my Delaware salesperson license?',
      a: 'Within 90 days after your license is issued you must complete 12 hours of new licensee modules. Licenses are renewed every two years and expire on April 30 of each even-numbered year, and each renewal needs 21 hours of continuing education in 7 modules.' },
  ],
  affiliates: [],
  added: '2026-12-22',
  domains: [
    { slug: 'property-characteristics',      name: 'Delaware Real Property Characteristics and Land Use',               number: '1.0',  weight: 8.96 },
    { slug: 'ownership-and-title',           name: 'Delaware Ownership, Transfer, and Recording of Title',              number: '2.0',  weight: 7.46 },
    { slug: 'value-and-appraisal',           name: 'Delaware Property Value and Appraisal',                             number: '3.0',  weight: 8.96 },
    { slug: 'contracts-and-agency',          name: 'Delaware Real Estate Contracts and Agency',                         number: '4.0',  weight: 13.42 },
    { slug: 'real-estate-practice',          name: 'Delaware Real Estate Practice',                                     number: '5.0',  weight: 8.46 },
    { slug: 'disclosures-and-environmental', name: 'Delaware Property Disclosures and Environmental Issues',            number: '6.0',  weight: 7.46 },
    { slug: 'financing-and-settlement',      name: 'Delaware Financing and Settlement',                                 number: '7.0',  weight: 5.97 },
    { slug: 'real-estate-math',              name: 'Delaware Real Estate Math Calculations',                            number: '8.0',  weight: 5.97 },
    { slug: 'commission-and-licensing',      name: 'Delaware Real Estate Commission and Licensing',                     number: '9.0',  weight: 5.97 },
    { slug: 'licensee-activities',           name: 'Delaware Statutory Rules for Licensee Activities',                  number: '10.0', weight: 7.96 },
    { slug: 'agency-relationships',          name: 'Delaware Agency Relationships and Rule 14',                         number: '11.0', weight: 5.97 },
    { slug: 'property-law',                  name: 'Delaware Condo, Landlord Tenant, Transfer and Fair Housing Law',    number: '12.0', weight: 6.97 },
    { slug: 'additional-topics',             name: 'Delaware Additional State Topics',                                  number: '13.0', weight: 6.47 },
  ],
};
