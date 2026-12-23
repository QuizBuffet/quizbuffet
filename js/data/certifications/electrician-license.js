// Sources (read and checked 2026-12-22):
// PSI, Texas Department of Licensing and Regulation Electrician Candidate Information Bulletin (current version,
//   https://test-takers.psiexams.com/api/content/bulletin/1682): "Effective September 1, 2026, the examinations will be
//   referenced to the 2026 NEC"; open book, any soft-bound NEC (loose-leaf, spiral or ring-bound and the NEC Handbook not allowed),
//   only publisher-made permanent tabs; Journeyman Electrician exam in two portions, NEC Knowledge 59 items (3 non-scored)
//   in 130 minutes and Calculations 26 items (2 non-scored) in 110 minutes, 70% on each portion, $80 for both portions,
//   retake fee $80; unlimited testing through the eligibility period; all conductors copper unless noted.
// TDLR, https://www.tdlr.texas.gov/electricians/elecexam.htm (70% to pass, PSI test centers, open book 2026 NEC) and
//   https://www.tdlr.texas.gov/electricians/apply/individuals/journeyman-electrician.htm (8,000 hours under a Texas master
//   electrician, may apply at 7,000 hours, $30 application fee, license valid one year).
// TDLR rule adoption, https://www.tdlr.texas.gov/news/rulemaking/2026/09/01/commission-adopts-rules-12/ (2026 NEC adopted
//   as the state electrical code effective September 1, 2026, with a limited exception for GFCI on certain outdoor outlets).
// The older PSI Texas bulletin (revised 10/1/2011, NEC 2011) supplied by the owner was superseded by the bulletin above.
// NCBEEC Examination Information Handbook, July 2025 (PSI): Limited, Intermediate and Unlimited contractor exams 100 questions,
//   6 hours, 70% to pass, open book with the 2020 NEC (plus NFPA 72 2013 for some classes) and closed-book law and business
//   questions; one attempt per Board approval; 3 months before retesting in the same classification.
// Domain structure and weights follow the Texas journeyman outline (both portions combined, control devices merged into
//   motors and renewable energy into special occupancies); weights are this bank's share of questions.
// No NEC text is quoted (NFPA copyright); questions are written in our own words to the 2026 NEC.
export const cert = {
  slug: 'electrician-license',
  name: 'Electrician License (Apprentice / Journeyman / Master)',
  seoName: 'Journeyman Electrician',
  seoTitle: 'Journeyman Electrician Practice Test: Free NEC Questions',
  seoDescription: 'Free journeyman electrician practice test on the NEC: 704 questions on services, feeders, branch circuits, wiring methods, motors and load calculations, with explanations.',
  code: 'NEC Journeyman',
  lang: 'en',
  country: 'US',
  vendor: 'State licensing boards (Texas TDLR / PSI model)',
  category: 'Trades',
  aliases: ['Journeyman electrician exam', 'Texas journeyman electrician', 'NEC practice test'],
  tagline: 'Journeyman-level NEC practice for state electrician license exams',
  about: 'Electricians are licensed by states (and in some places by cities), so the exam you take depends on where you work. This practice test is modeled on the Texas Journeyman Electrician exam, which PSI gives for the Texas Department of Licensing and Regulation (TDLR). Since September 1, 2026, Texas exams have been referenced to the 2026 National Electrical Code (NEC), so every question here is written to the 2026 NEC. The bank follows the Texas outline: definitions, theory and plan reading; services and separately derived systems; feeders; branch circuits and conductors; wiring methods; equipment and devices; motors, generators and controls; and special occupancies, equipment and renewable energy, with load calculations, voltage drop, box fill and motor sizing worked in the calculation questions. The same NEC topics make up most of other state exams, such as the North Carolina electrical contractor exams. Questions are in our own words and never quote the NEC, so keep your own code book open while you practice. QuizBuffet is independent and is not affiliated with TDLR, PSI, NFPA or any state electrical board.',
  details: 'Modeled on the Texas journeyman exam · 2026 NEC · 85 items in two portions · 70% on each portion · $80 PSI fee · Open book',
  exam: {
    questions: '85 items in two portions: NEC Knowledge 59 items (56 scored) and Calculations 26 items (24 scored)',
    minutes: 240,
    passing: '70% correct on each portion',
    cost: '$80 for both portions, paid to PSI; the retake fee is also $80',
    delivery: 'PSI test centers in Texas; open book with your own soft-bound NEC, 2026 edition, and a silent non-programmable calculator',
    validity: 'The Texas journeyman license is valid for one year and is renewed annually',
    prerequisites: '8,000 hours of on-the-job training under a Texas master electrician (you may apply at 7,000 hours) and TDLR approval to test',
    retake: 'You may test as many times as needed during your eligibility period, paying the $80 retake fee for one or both portions',
    source: 'https://test-takers.psiexams.com/api/content/bulletin/1682',
  },
  faq: [
    { q: 'How many questions are on the Texas journeyman electrician exam?',
      a: 'It has two separate portions. The NEC Knowledge portion has 59 items (3 of them unscored) in 130 minutes, and the Calculations portion has 26 items (2 unscored) in 110 minutes. You must score at least 70% on each portion.' },
    { q: 'Which NEC edition is the Texas electrician exam based on?',
      a: 'Since September 1, 2026, Texas electrician exams are referenced to the 2026 NEC, the edition TDLR adopted as the state electrical code on that date. Bring a soft-bound NEC; spiral or ring-bound copies and the NEC Handbook are not allowed, and only permanent tabs made by the publisher are accepted.' },
    { q: 'Is the journeyman electrician exam open book?',
      a: 'Yes. In Texas you may use your own NEC during both portions, and you may highlight and add notes before test day, but you may not mark the book during the exam. North Carolina contractor exams are also open book for the NEC, with separate closed-book questions on state law and business.' },
    { q: 'How much does the Texas journeyman electrician exam cost?',
      a: 'The PSI fee is $80 for both portions, and the retake fee is $80 whether you fail one portion or both. TDLR also charges a $30 application fee.' },
    { q: 'How many hours do you need to become a journeyman electrician in Texas?',
      a: 'TDLR requires 8,000 hours of on-the-job training under the supervision of a Texas master electrician. You may apply once you have 7,000 hours, but the full 8,000 must be done before the license is issued.' },
    { q: 'Is the electrician license exam the same in every state?',
      a: 'No. Each state, and sometimes each city, sets its own license levels, NEC edition and exam. For example, North Carolina licenses electrical contractors (Limited, Intermediate and Unlimited) with a 100-question, 6-hour exam that needs 70% to pass, and its July 2025 handbook lists the 2020 NEC. Check your own board before you study.' },
    { q: 'What happens if you fail the electrician exam?',
      a: 'In Texas you can retest as many times as needed during your eligibility period by paying the retake fee. In North Carolina you must wait 3 months after a failed exam and get a new approval from the Board before testing again in the same classification.' },
    { q: 'Does this practice test quote the NEC?',
      a: 'No. The NEC is copyrighted by NFPA, so every question explains the rule in plain words and asks you to apply it. Practice with your own code book beside you, just as you will on the real open-book exam.' },
  ],
  officialSources: [
    { label: 'PSI: Texas Electrician Candidate Information Bulletin (PDF)', url: 'https://test-takers.psiexams.com/api/content/bulletin/1682' },
    { label: 'TDLR: Electricians Examinations', url: 'https://www.tdlr.texas.gov/electricians/elecexam.htm' },
    { label: 'TDLR: Journeyman Electrician License', url: 'https://www.tdlr.texas.gov/electricians/apply/individuals/journeyman-electrician.htm' },
    { label: 'TDLR: 2026 National Electrical Code adopted', url: 'https://www.tdlr.texas.gov/news/rulemaking/2026/09/01/commission-adopts-rules-12/' },
    { label: 'North Carolina Board of Examiners of Electrical Contractors', url: 'https://www.ncbeec.org/' },
  ],
  domains: [
    { slug: 'definitions-theory-plans', name: 'Definitions, Electrical Theory and Plan Reading', number: '1.0', weight: 7 },
    { slug: 'services-and-separately-derived-systems', name: 'Services, Service Equipment and Separately Derived Systems', number: '2.0', weight: 12 },
    { slug: 'electrical-feeders', name: 'Electrical Feeders', number: '3.0', weight: 7 },
    { slug: 'branch-circuits-and-conductors', name: 'Branch Circuits and Conductors', number: '4.0', weight: 18 },
    { slug: 'wiring-methods-and-materials', name: 'Electrical Wiring Methods and Materials', number: '5.0', weight: 15 },
    { slug: 'equipment-and-devices', name: 'Electrical Equipment and Devices', number: '6.0', weight: 15 },
    { slug: 'motors-generators-controls', name: 'Motors, Generators and Control Devices', number: '7.0', weight: 11 },
    { slug: 'special-occupancies-and-renewables', name: 'Special Occupancies, Equipment and Renewable Energy', number: '8.0', weight: 15 },
  ],
  affiliates: [],
  added: '2026-12-22',
};
