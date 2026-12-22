// Source: 2026 Notary Public Handbook; recheck each January when the SOS publishes the new edition
// (https://www.sos.ca.gov/notary/handbook). Every bank question follows the 2026 handbook.
// Facts checked 2026-12-22:
//   Handbook 2026: Government Code 8201 (age 18, legal resident, approved course, written exam, background check),
//     8201(a)(3) and (b) (six-hour course, three-hour refresher only before the commission expires), 8204 (four-year term),
//     8212 and 8213 ($15,000 surety bond, oath and bond filed with the county clerk within 30 days), Q&A (results valid one
//     year; take the exam at least six months before expiration; retake with a $20 check), 8211 (maximum fees), SB 696 timeline.
//   SOS Take the Exam: https://www.sos.ca.gov/notary/checklist/take-exam ($40 exam and application processing fee, $20 after
//     a failed exam, check or money order to the Secretary of State, no cash; score of 70 or more; results about 15 business
//     days; not more than once in the same calendar month; fail notice with a retake voucher).
//   SOS Fingerprints: https://www.sos.ca.gov/notary/checklist/fingerprints (fingerprint processing fee plus rolling fee, amounts
//     not stated; Live Scan within one year of the exam date). SOS Oath and Bond: https://www.sos.ca.gov/notary/checklist/bond
//   CPS HR Consulting: https://cpshr.us/services/california-notary-exam-2/notary-exam-information/ (45 items, 40 scored and 5
//     unscored, one hour, multiple choice, closed book, proctored, scaled score of at least 70 out of 0 to 100, not a percentage,
//     allow 2 to 3 hours), what-to-bring/ (photo ID types, application with 2x2 photo and proof of completion, one check,
//     No. 2 pencils), ca-notary-exam-faq/ (results 15 to 20 business days), notary/info (online registration only, not by phone).
//   SOS Notary Newsletter November 2026 (https://notary.cdn.sos.ca.gov/forms/notary-newsletter-november-2026.pdf):
//     AB 1597 raises maximum fees on January 1, 2027 (acknowledgment per signature, oath, jurat and certified POA copy $15 to $20;
//     deposition $30 to $35; deposition oath and certificate $7 to $12; voting materials, veterans and immigration forms unchanged).
//     AB 1977, effective January 1, 2027: an electronic signature must include an image of the notary's handwritten signature and be
//     kept under the notary's direct and exclusive control, protected by secure multifactor authentication (Gov. Code 8205, 8207).
//   The bank never states the fee amounts that change on January 1, 2027.
export const cert = {
  slug: 'california-notary-exam',
  added: '2026-12-22',
  name: 'California Notary Public Exam',
  seoName: 'California Notary Exam',
  seoDescription: 'Free California notary exam practice test: 800 questions from the 2026 Secretary of State Notary Public Handbook, with an explanation for every answer. No signup.',
  code: 'CA Notary',
  group: 'notary',
  groupLead: true,
  aliases: ['California notary test', 'CA notary exam', 'notary public exam California', 'California notary public test', 'CA notary test'],
  vendor: 'California Secretary of State',
  category: 'Law',
  country: 'US',
  bankWeights: true,
  tagline: 'Practice for the California notary public exam with questions built from the Secretary of State\'s 2026 Notary Public Handbook',
  about: 'The California Notary Public Exam is the written test you must pass to be appointed a notary public by the California Secretary of State. It is a closed-book, proctored, multiple-choice exam given in person by CPS HR Consulting: 45 items (40 scored and 5 unscored) in one hour, and you need a scaled score of at least 70. By law every question is based on the laws in the Notary Public Handbook that the Secretary of State publishes each year. Before the exam you complete an approved six-hour course (or a three-hour refresher if you renew before your commission expires), and after you pass you are fingerprinted through Live Scan for a background check. A commission lasts four years, and it takes effect only after you file your oath of office and a $15,000 surety bond with the county clerk within 30 days. This practice bank follows the 2026 handbook in seven topics: qualifications, the application, and the commission; the seal and the sequential journal; satisfactory evidence of identity; acknowledgments, jurats, and certificate wording; special acts such as proof by a subscribing witness, signature by mark, certified copies of powers of attorney, tangible copy certification, and electronic notarization; fees, foreign language advertising, and immigration rules; and conflicts of interest, misconduct, and penalties. Every question has an explanation for each answer. The weights shown are our own share of questions per topic, because the Secretary of State does not publish a weighting. The handbook is republished every January with that year\'s new laws, so check the current edition at sos.ca.gov. QuizBuffet is an independent study site, not affiliated with the California Secretary of State or CPS HR Consulting, and these are original practice questions, not real exam questions.',
  details: 'California Secretary of State · Exam by CPS HR Consulting · 45 items (40 scored) · 60 minutes · Scaled score of 70 to pass · Closed book · Six-hour approved course first · Four-year commission · $15,000 surety bond',
  exam: { questions: '45 (40 scored, 5 unscored)', minutes: 60,
    passing: 'Scaled score of at least 70 (scores run 0 to 100 and are not percentages)',
    cost: '$40 exam and application processing fee ($20 if you failed your last exam), by check or money order to the Secretary of State; no cash',
    delivery: 'CPS HR Consulting, in person at test sites across California; closed book, proctored, multiple choice',
    validity: 'Exam results are valid for one year; a commission lasts four years',
    prerequisites: 'Age 18 or older, California legal resident, an approved six-hour course (three-hour refresher if renewing before expiration), and a Live Scan background check after passing',
    retake: 'You may retake after a failed exam, but not more than once in the same calendar month; the retake fee is $20 with your fail letter',
    source: 'https://www.sos.ca.gov/notary/checklist/take-exam' },
  faq: [
    { q: 'How many questions are on the California notary exam?',
      a: 'The exam has 45 multiple-choice items, 40 scored and 5 unscored, and you have one hour. It is closed book and proctored by CPS HR Consulting, and you need a scaled score of at least 70 to pass. Scores run from 0 to 100 and are not percentages.' },
    { q: 'How much does it cost to become a notary in California?',
      a: 'The exam and application processing fee is $40, paid by check or money order to the Secretary of State at the exam site ($20 if you are retaking after a failed exam). You also pay for the approved course, the Live Scan fingerprint processing and rolling fees, a $15,000 surety bond, your seal and journal, and the county filing; the Secretary of State does not list those amounts.' },
    { q: 'What do I need to qualify to be a California notary public?',
      a: 'You must be at least 18, a legal resident of California, complete a six-hour course approved by the Secretary of State, pass the written exam, and pass a background check. You must disclose every conviction on your application, including dismissed ones. Fingerprinting instructions are mailed to you after you pass.' },
    { q: 'How long does a California notary commission last?',
      a: 'Four years from the date on your commission. Within 30 calendar days of the start of the term you must file your oath of office and a $15,000 surety bond with the county clerk where your principal place of business is, or the commission does not take effect. To renew, you take a three-hour refresher course and the exam again before your current commission expires; the handbook suggests testing at least six months early.' },
    { q: 'Can I retake the California notary exam if I fail?',
      a: 'Yes. You get a fail notice with a retake voucher, and you may test again, but not more than once in the same calendar month. The retake fee is $20 with your printed fail letter. Results arrive about 15 to 20 business days after the exam, and a passing result is valid for one year.' },
    { q: 'How much can a California notary charge?',
      // Dated change (scripts/lib/resolveDated.mjs): AB 1597, SOS Notary Newsletter November 2026, checked 2026-12-22.
      a: { on: '2027-01-01', old: ['$15 per signature'],
        now: 'Under the 2026 handbook the maximum is $15 per signature for an acknowledgment, $15 for an oath or a jurat, and $15 to certify a copy of a power of attorney. AB 1597 raises these to $20 on January 1, 2027. Notarizing vote by mail ballot envelopes or a veteran\'s benefit application is always free, and you may charge less or nothing.',
        then: 'Since January 1, 2027 (AB 1597) the maximum is $20 per signature for an acknowledgment, $20 for an oath or a jurat, and $20 to certify a copy of a power of attorney. Notarizing vote by mail ballot envelopes or a veteran\'s benefit application is free, and you may charge less or nothing.' } },
    { q: 'Can California notaries do remote online notarization?',
      // Dated change: AB 1977 electronic signature rules from January 1, 2027 (SOS Notary Newsletter November 2026, checked 2026-12-22).
      a: { on: '2027-01-01',
        now: 'Not yet. California law still requires the signer to appear physically before the notary; a video image is not a personal appearance. The Online Notarization Act (SB 696) allows remote online notarization only once the Secretary of State finishes its technology project, or by January 1, 2030, whichever comes first. Electronic notarization with the signer physically present is allowed today if every paper requirement is met, including the seal. From January 1, 2027 (AB 1977), your electronic signature must include an image of your handwritten signature and be kept under your direct and exclusive control, protected by secure multifactor authentication.',
        then: 'Not yet. California law still requires the signer to appear physically before the notary; a video image is not a personal appearance. The Online Notarization Act (SB 696) allows remote online notarization only once the Secretary of State finishes its technology project, or by January 1, 2030, whichever comes first. Electronic notarization with the signer physically present is allowed if every paper requirement is met, including the seal, and since January 1, 2027 (AB 1977) your electronic signature must include an image of your handwritten signature and be kept under your direct and exclusive control, protected by secure multifactor authentication.' } },
    { q: 'Is there a free California notary practice test?',
      a: 'Yes. Every question on QuizBuffet is free with an explanation for each answer and no account. The questions follow the Secretary of State\'s 2026 Notary Public Handbook, which is also free at sos.ca.gov/notary along with the Notary Public Sample Workbook.' },
  ],
  officialSources: [
    { label: 'Notary Public Handbook (California Secretary of State)', url: 'https://www.sos.ca.gov/notary/handbook' },
    { label: 'Become a Notary Public (California Secretary of State)', url: 'https://www.sos.ca.gov/notary/qualifications' },
    { label: 'Take the Exam (California Secretary of State)', url: 'https://www.sos.ca.gov/notary/checklist/take-exam' },
    { label: 'Notary Exam Information (CPS HR Consulting)', url: 'https://cpshr.us/services/california-notary-exam-2/notary-exam-information/' },
    { label: 'Notary Newsletter November 2026: 2027 law changes (California Secretary of State)', url: 'https://notary.cdn.sos.ca.gov/forms/notary-newsletter-november-2026.pdf' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Shop California Notary Exam Study Guides on Amazon', url: 'https://www.amazon.com/s?k=california+notary+exam+study+guide&tag=0003aa-20' },
  ],
  domains: [
    { slug: 'qualifications-and-commission',     name: 'Qualifications, Application, and Commission',        number: '1.0', weight: 14.4 },
    { slug: 'seal-and-journal',                  name: 'The Notary Seal and the Sequential Journal',         number: '2.0', weight: 15 },
    { slug: 'satisfactory-evidence-of-identity', name: 'Satisfactory Evidence of Identity',                  number: '3.0', weight: 13.1 },
    { slug: 'acknowledgments-and-jurats',        name: 'Acknowledgments, Jurats, and Notarial Certificates', number: '4.0', weight: 15.6 },
    { slug: 'special-notarial-acts',             name: 'Special Notarial Acts and Electronic Records',       number: '5.0', weight: 15 },
    { slug: 'fees-advertising-immigration',      name: 'Fees, Advertising, and Immigration Rules',           number: '6.0', weight: 11.9 },
    { slug: 'conflicts-misconduct-penalties',    name: 'Conflicts, Misconduct, and Penalties',               number: '7.0', weight: 15 },
  ],
  // How to book it (build-seo.mjs, /california-notary-exam/how-to-book/). Every fact checked on the pages listed in sources;
  // recheck by the date in checked plus 6 months. Not stated officially, so left out: reschedule and cancellation rules.
  booking: {
    name: 'California notary exam',
    checked: '2026-12-22',
    runBy: 'The California Secretary of State appoints notaries; CPS HR Consulting gives the written exam.',
    register: 'Register online with CPS HR Consulting (notary.cpshr.us) after checking the test schedule for a location, date, and time. CPS HR does not take exam registration by phone.',
    registerUrl: 'https://www.cpshr.us/exam-registration/notary/info/',
    cost: '$40 exam and application processing fee ($20 if you failed your last exam, with your printed fail letter), paid at the exam site by one check, money order, or cashier\'s check made payable to the Secretary of State. Cash and temporary checks are not accepted, and fees are nonrefundable.',
    delivery: 'In person at CPS HR Consulting test sites throughout California. The exam is closed book and proctored; allow about 2 to 3 hours for check-in, instructions, and testing.',
    id: 'A government-issued photo ID that is current or was issued within the last five years: a driver\'s license or state DMV ID card, a Canadian or Mexican driver\'s license, a U.S. or foreign passport or passport card, or a U.S. military ID. The name must match the full legal name in Section 1D of your application.',
    retake: 'You may retake after a failed exam, but not more than once in the same calendar month; a second test in one month is invalid and its fee is forfeited.',
    steps: [
      'Complete an approved six-hour notary course (a three-hour refresher if you are renewing before your commission expires) and keep the proof of completion certificate.',
      'Register online with CPS HR Consulting for a test date and location.',
      'Bring your photo ID, the completed notary public application with a 2x2 color passport photo and the proof of completion attached, your registration confirmation, the fee, and No. 2 pencils.',
      'Wait for your results, which CPS HR sends about 15 to 20 business days after the exam.',
      'After passing, have your fingerprints taken through Live Scan within one year of the exam date.',
      'When your commission arrives, file your oath of office and $15,000 bond with the county clerk within 30 calendar days.',
    ],
    sources: [
      { name: 'California Secretary of State: Take the Exam', url: 'https://www.sos.ca.gov/notary/checklist/take-exam' },
      { name: 'California Secretary of State: Fingerprints', url: 'https://www.sos.ca.gov/notary/checklist/fingerprints' },
      { name: 'California Secretary of State: Oath and Bond', url: 'https://www.sos.ca.gov/notary/checklist/bond' },
      { name: 'CPS HR Consulting: Notary exam registration', url: 'https://www.cpshr.us/exam-registration/notary/info/' },
      { name: 'CPS HR Consulting: Notary exam information', url: 'https://cpshr.us/services/california-notary-exam-2/notary-exam-information/' },
      { name: 'CPS HR Consulting: What to bring', url: 'https://cpshr.us/services/california-notary-exam-2/what-to-bring/' },
    ],
  },
};
