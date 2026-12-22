// Sources (read and checked 2026-12-22):
// Pearson VUE, Arizona Real Estate Candidate Handbook #090300 (February 2026): p.ii and p.4 reserve online or by phone at least 24 hours ahead, no walk-ins;
//   p.2 ADRE requirements (18 when applying, 90 hours prelicensing and school final within ten years, exam passed within one year before applying,
//   no license denied within one year or revoked within two years, Level 1 Fingerprint Clearance Card from DPS, legal presence);
//   p.3 six-hour Arizona Contract Writing Course before licensure, apply within one year of passing;
//   p.5 fees (Sales State $60, Sales General $70, combo discount of $75 when scheduled back to back, retake costs the same), change or cancel 48 hours ahead;
//   p.11 Sales General 80 scored + 5 pretest = 85 items in 150 minutes, Sales State 60 + 5 = 65 items in 90 minutes; p.12 pass with 75 percent;
//   p.13 wait 24 hours to reserve a retake; after a second failure a one-time 30-minute review of missed questions within 14 days.
// Pearson VUE, Arizona Real Estate Content Outlines #090301 (01/2026): national salesperson outline effective April 1, 2025;
//   Arizona salesperson state outline (11 sections, 60 items) effective January 1, 2026.
// ADRE, Obtaining an Arizona Real Estate License; ADRE Informational Alert on the Fingerprint Clearance Card.
// A.R.S. Title 32, Chapter 20 and Title 33 (azleg.gov) and A.A.C. R4-28 (rules) for state facts in the bank.
// Domain weights are this bank's share of questions, proportional to the outline item counts (national 80, state 60).
export const cert = {
  slug: 'arizona-real-estate-license',
  name: 'Arizona Real Estate Salesperson Exam',
  seoName: 'Arizona Real Estate',
  code: 'ADRE',
  group: 'real-estate',
  lang: 'en',
  country: 'US',
  vendor: 'ADRE / Pearson VUE',
  category: 'Real Estate',
  added: '2026-12-22',
  aliases: ['Arizona real estate exam', 'AZ real estate license exam', 'ADRE exam'],
  tagline: 'National and Arizona state practice for the ADRE salesperson exam',
  about: 'The Arizona real estate salesperson exam is given by Pearson VUE for the Arizona Department of Real Estate (ADRE). It has two portions: a general (national) portion of 85 items (80 scored) on property characteristics, ownership and title, value and appraisal, contracts and agency, practice, disclosures and environmental issues, financing and settlement, and math, and an Arizona state portion of 65 items (60 scored) on ADRE and the Recovery Fund, consumer protection, advertising, agency, licensee duties and disclosures, competency, reasonable skill and care, contracts, escrow and title, ownership and encumbrances, and foreclosure. Before you test you complete 90 hours of prelicensing education at an ADRE-approved school and pass its final exam. QuizBuffet is an independent practice site and is not affiliated with ADRE or Pearson VUE; questions follow the current Pearson VUE content outlines, A.R.S. Title 32, Chapter 20, Title 33, and the Commissioner\'s Rules (A.A.C. R4-28).',
  details: 'General portion 85 items (80 scored) in 150 minutes · State portion 65 items (60 scored) in 90 minutes · Pass with 75% · $70 general and $60 state exam fees · 90 hours of prelicensing education · Pearson VUE test centers in Arizona',
  exam: {
    questions: '150 (general 85 and state 65, including 10 unscored pretest items)',
    minutes: 240,
    passing: '75% correct',
    cost: '$70 general portion and $60 state portion, paid to Pearson VUE when you reserve; the handbook lists a $75 combo discount when both are scheduled back to back',
    delivery: 'Pearson VUE test centers in Arizona; reserve online or by phone at least 24 hours ahead, no walk-ins',
    validity: 'Apply for your license within one year of passing the exam',
    prerequisites: '90 hours of ADRE-approved prelicensing education and the school final exam, plus a Level 1 Arizona Fingerprint Clearance Card for licensing',
    retake: 'Wait 24 hours after a failed exam before reserving a retake, at the same fee; after a second failure you may book a one-time 30-minute review of missed questions within 14 days',
    source: 'https://www.pearsonvue.com/us/en/az/realestate.html',
  },
  officialSources: [
    { label: 'Pearson VUE: Arizona Department of Real Estate exams', url: 'https://www.pearsonvue.com/us/en/az/realestate.html' },
    { label: 'Arizona Department of Real Estate (ADRE)', url: 'https://azre.gov/' },
    { label: 'Arizona Revised Statutes, Title 32, Chapter 20 (Real Estate)', url: 'https://www.azleg.gov/arsDetail/?title=32' },
    { label: 'Arizona Department of Public Safety: Fingerprint Clearance Card', url: 'https://www.azdps.gov/' },
  ],
  faq: [
    { q: 'How many questions are on the Arizona real estate salesperson exam?',
      a: 'There are 150 items in two portions. The general (national) portion has 85 items, 80 scored and 5 unscored pretest items, and the Arizona state portion has 65 items, 60 scored and 5 pretest items. Pretest items are not marked, so answer every question.' },
    { q: 'What score do you need to pass the Arizona real estate exam?',
      a: 'You need to answer 75% of the scored questions correctly. Your score report shows the percentage you got right in each content area as a study guide.' },
    { q: 'How long is the Arizona real estate exam?',
      a: 'You get 150 minutes for the general portion and 90 minutes for the state portion, 240 minutes in all. Plan to arrive at the test center 30 minutes early.' },
    { q: 'How much does the Arizona real estate exam cost?',
      a: 'The Pearson VUE fee is $70 for the general portion and $60 for the state portion, paid by credit card, debit card or voucher when you reserve. The handbook lists a combo discount when you schedule both back to back, and each retake costs the same as the first attempt.' },
    { q: 'What do I need before I can take the Arizona real estate exam?',
      a: 'You must complete 90 hours of real estate prelicensing education at an ADRE-approved school and pass the school final exam. To apply for the license you also need to be at least 18, hold a Level 1 Arizona Fingerprint Clearance Card from the Department of Public Safety, show proof of legal presence, and finish the six-hour Contract Writing Course.' },
    { q: 'What happens if you fail the Arizona real estate exam?',
      a: 'Wait 24 hours, then reserve a retake with Pearson VUE and pay the fee again. After a second failed attempt you can schedule a one-time 30-minute review of the questions you missed, within 14 days and before your next attempt.' },
    { q: 'How long do I have to apply for my license after passing?',
      a: 'You must apply to ADRE within one year of passing the exam, and your prelicensing education must be less than ten years old when you apply. Passing the exam does not guarantee a license; ADRE reviews the whole application.' },
    { q: 'Is the Arizona real estate exam hard?',
      a: 'Many candidates find the state portion hardest because it tests Arizona statutes and the Commissioner\'s Rules on agency, disclosure, advertising, the Recovery Fund, contracts and foreclosure. Practice both portions until you score well above 75% on each.' },
  ],
  affiliates: [],
  domains: [
    { slug: 'property-characteristics', name: 'Arizona Real Property Characteristics, Legal Descriptions, and Property Use', number: '1.0', weight: 8.12 },
    { slug: 'ownership-and-title', name: 'Arizona Forms of Ownership, Transfer, and Recording of Title', number: '2.0', weight: 6.6 },
    { slug: 'value-and-appraisal', name: 'Arizona Property Value and Appraisal', number: '3.0', weight: 8.12 },
    { slug: 'contracts-and-agency', name: 'Arizona Real Estate Contracts and Agency', number: '4.0', weight: 11.68 },
    { slug: 'real-estate-practice', name: 'Arizona Real Estate Practice', number: '5.0', weight: 7.11 },
    { slug: 'disclosures-and-environmental', name: 'Arizona Property Disclosures and Environmental Issues', number: '6.0', weight: 6.6 },
    { slug: 'financing-and-settlement', name: 'Arizona Financing and Settlement', number: '7.0', weight: 5.08 },
    { slug: 'real-estate-math', name: 'Arizona Real Estate Math Calculations', number: '8.0', weight: 5.08 },
    { slug: 'az-regulatory-framework', name: 'Arizona Real Estate Regulatory Framework', number: '9.0', weight: 3.55 },
    { slug: 'az-consumer-protection', name: 'Arizona Consumer Protection Laws', number: '10.0', weight: 3.55 },
    { slug: 'az-advertising', name: 'Arizona Advertising Rules', number: '11.0', weight: 3.55 },
    { slug: 'az-agency', name: 'Arizona Agency', number: '12.0', weight: 4.06 },
    { slug: 'az-licensee-duties', name: 'Arizona Licensee Duties and Obligations', number: '13.0', weight: 4.06 },
    { slug: 'az-competencies', name: 'Arizona Licensee Competencies and Duties', number: '14.0', weight: 4.06 },
    { slug: 'az-skill-and-care', name: 'Arizona Reasonable Skill and Care', number: '15.0', weight: 4.06 },
    { slug: 'az-contracts', name: 'Arizona Contracts', number: '16.0', weight: 5.59 },
    { slug: 'az-business-services', name: 'Arizona Escrow, Title Insurance, and Lending', number: '17.0', weight: 3.55 },
    { slug: 'az-ownership-foreclosure', name: 'Arizona Ownership, Encumbrances, and Foreclosure', number: '18.0', weight: 5.58 },
  ],
};
