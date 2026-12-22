// Sources (read and checked 2026-12-22):
// Pearson VUE, Arkansas Real Estate and Property Management Candidate Handbook #090400 (June 2026): Quick Reference
//   (approved application and authorization to test first, reserve online or by phone, at least 24 hours ahead, no walk-ins,
//   $75 exam fee, $75 for both salesperson parts scheduled together or $75 per part scheduled separately, arrive 30 minutes early,
//   two to four hours to complete the exam); p.4 authorized for unlimited attempts for one year from Commission approval;
//   p.5 salesperson requirements (18, 60 hours with 30 in basic principles, license fees to AREC within 90 days of passing),
//   out-of-state licensees may take only the Arkansas law portion; p.6 post-license course within six months;
//   p.17 passing scaled score 70 on the general and state parts; retake only the failed part within six months, else the whole exam;
//   p.19 $50 application fee to AREC, state and federal background check.
// Pearson VUE, Arkansas Real Estate and Property Management Content Outlines #090402 (06/2026): national salesperson outline
//   effective April 1, 2025 (80 scored + 5 pretest); Arkansas salesperson outline effective December 1, 2025 (30 scored + 10 pretest).
// AREC: Arkansas Real Estate License Law, A.C.A. 17-42-101 et seq. (April 2026 compilation), Commission Rules (2024 compilation and
//   the 2025 rule changes, 17 CAR 220), Arkansas Time-Share Act (A.C.A. 18-14).
// Domain weights are this bank's share of questions, proportional to the outline item counts (national 80, state 30).
export const cert = {
  slug: 'arkansas-real-estate-license',
  name: 'Arkansas Real Estate Salesperson Exam',
  seoName: 'Arkansas Real Estate',
  code: 'AREC',
  group: 'real-estate',
  lang: 'en',
  country: 'US',
  vendor: 'AREC / Pearson VUE',
  category: 'Real Estate',
  added: '2026-12-22',
  aliases: ['Arkansas real estate exam', 'AR real estate license exam', 'AREC exam'],
  tagline: 'National and Arkansas state law practice for the AREC salesperson exam',
  about: 'The Arkansas real estate salesperson exam is given by Pearson VUE for the Arkansas Real Estate Commission (AREC). It has two parts that are scored separately: a national (general) part of 85 items (80 scored) on property characteristics and land use, ownership and title, value and appraisal, contracts and agency, practice, disclosures and environmental issues, financing and settlement, and math, and an Arkansas law part of 40 items (30 scored) on the Commission and the Recovery Fund, licensing, the statutory rules for licensee activities such as trust funds, advertising, broker price opinions and property management, other requirements such as time-shares, and agency relationships and disclosures. Before you test you complete 60 hours of real estate education, file an application with AREC and receive an authorization to test. QuizBuffet is an independent practice site and is not affiliated with AREC or Pearson VUE; questions follow the current Pearson VUE content outlines, the Arkansas Real Estate License Law (A.C.A. 17-42), the Commission rules, and the Arkansas Time-Share Act.',
  details: 'National part 85 items (80 scored) · Arkansas law part 40 items (30 scored) · Scaled score of 70 on each part · $75 exam fee · 60 hours of prelicense education · Pearson VUE test centers',
  exam: {
    questions: '125 (national 85 and Arkansas law 40, including 15 unscored pretest items)',
    passing: 'A scaled score of 70 on the general part and 70 on the Arkansas law part; each part is scored separately',
    cost: '$75 exam fee paid to Pearson VUE when you reserve ($75 for both parts scheduled together, $75 per part scheduled separately)',
    delivery: 'Pearson VUE test centers; reserve online or by phone at least 24 hours ahead, no walk-ins',
    validity: 'Pay your license fee and Recovery Fund fee to AREC within 90 days of passing, or the result is void and you must reapply and retest',
    prerequisites: 'Age 18, 60 hours of real estate education (at least 30 in basic principles), an approved AREC application with a $50 application fee, and a state and federal background check',
    retake: 'Retake only the part you failed within six months; after six months without passing both parts, retake the whole exam',
    source: 'https://www.pearsonvue.com/us/en/ar/realestate.html',
  },
  officialSources: [
    { label: 'Pearson VUE: Arkansas Real Estate Commission exams', url: 'https://www.pearsonvue.com/us/en/ar/realestate.html' },
    { label: 'Arkansas Real Estate Commission', url: 'https://arec.arkansas.gov/' },
    { label: 'AREC: Arkansas Real Estate License Law (PDF)', url: 'https://arec.arkansas.gov/wp-content/uploads/AR-Real-Estate-License-Law-April-2026.pdf' },
    { label: 'AREC: Commission Rules (2024 compilation, PDF)', url: 'https://arec.arkansas.gov/wp-content/uploads/2024-Commission-Regulations-4.23.2024-ASA-REV.pdf' },
  ],
  faq: [
    { q: 'How many questions are on the Arkansas real estate salesperson exam?',
      a: 'There are 125 items. The national part has 85 items (80 scored and 5 unscored pretest items) and the Arkansas law part has 40 items (30 scored and 10 pretest items). Pretest items are not marked, so answer every question.' },
    { q: 'What score do you need to pass the Arkansas real estate exam?',
      a: 'You need a scaled score of 70 on the general part and 70 on the Arkansas law part. Each part is scored on its own, so you must pass both. A scaled score is not the same as the percentage of questions you got right.' },
    { q: 'How much does the Arkansas real estate exam cost?',
      a: 'The Pearson VUE exam fee is $75, paid by credit card, debit card or voucher when you reserve. If you schedule both salesperson parts together it is $75; if you schedule each part separately it is $75 per part. The $50 AREC application fee and the license and Recovery Fund fees after you pass are separate.' },
    { q: 'What do I need before I can take the Arkansas real estate exam?',
      a: 'You must be 18, complete 60 hours of real estate education (at least 30 hours in basic principles of real estate), and send AREC an application with the $50 fee and the background check forms. Once AREC approves it, you get an authorization to test and can reserve with Pearson VUE.' },
    { q: 'What happens if you fail one part of the Arkansas real estate exam?',
      a: 'You only retake the part you failed, as long as you pass it within six months. If you have not passed both parts within six months, you must take the whole exam again.' },
    { q: 'How long do I have to get my license after passing?',
      a: 'You must send AREC your license fee and Recovery Fund fee within 90 days of passing the exam. If you miss that deadline, the exam result is void and you must reapply and test again as a new applicant. AREC issues the license only after it receives and approves your state and federal background check.' },
    { q: 'Do I need more education after I get an Arkansas salesperson license?',
      a: 'Yes. New salespersons complete an 18 classroom hour post-license course within six months of being licensed, or the license goes inactive until it is done. After that, licensees complete 7 hours of continuing education each year, including one hour on personal safety.' },
    { q: 'Can I take only the Arkansas part if I am licensed in another state?',
      a: 'Possibly. If you passed another state\'s general or national exam, that state requires a passing grade at least as high as Arkansas\'s 70, and you are licensed there when you take the Arkansas exam, AREC may let you take only the Arkansas law part.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'real-property-and-land-use',    name: 'Arkansas Real Property Characteristics, Legal Descriptions, and Property Use', number: '1.0', weight: 10 },
    { slug: 'ownership-transfer-and-title',  name: 'Arkansas Forms of Ownership, Transfer, and Recording of Title', number: '2.0', weight: 8 },
    { slug: 'property-value-and-appraisal',  name: 'Arkansas Property Value and Appraisal', number: '3.0', weight: 10 },
    { slug: 'contracts-and-agency',          name: 'Arkansas Real Estate Contracts and Agency', number: '4.0', weight: 14.5 },
    { slug: 'real-estate-practice',          name: 'Arkansas Real Estate Practice', number: '5.0', weight: 9 },
    { slug: 'disclosures-and-environmental', name: 'Arkansas Property Disclosures and Environmental Issues', number: '6.0', weight: 8 },
    { slug: 'financing-and-settlement',      name: 'Arkansas Financing and Settlement', number: '7.0', weight: 6.5 },
    { slug: 'real-estate-math',              name: 'Arkansas Real Estate Math Calculations', number: '8.0', weight: 6.5 },
    { slug: 'ar-commission-and-licensing',   name: 'Arkansas Real Estate Commission, Licensing, and Other Statutory Requirements', number: '9.0', weight: 7.5 },
    { slug: 'ar-licensee-activities',        name: 'Arkansas Statutory Requirements Governing Licensee Activities', number: '10.0', weight: 12.5 },
    { slug: 'ar-agency-relationships',       name: 'Arkansas Agency Relationships and Disclosures', number: '11.0', weight: 7.5 },
  ],
};
