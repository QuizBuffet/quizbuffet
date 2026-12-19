export const cert = {
  slug: 'nmls-mlo',
  name: 'NMLS Mortgage Loan Originator (MLO)',
  seoName: 'NMLS SAFE MLO',
  seoH1: 'NMLS SAFE MLO Practice Test and Practice Exam: National Test Questions',
  code: 'SAFE MLO',
  seoDescription: 'Free NMLS SAFE MLO practice test online: 300 questions on federal law, ethics, origination, and the Uniform State Content. No signup.',
  vendor: 'NMLS',
  tagline: 'Federal SAFE Act licensing exam for mortgage loan originators',
  about: 'The SAFE MLO National Test with Uniform State Content is required by the federal SAFE Act for any individual originating residential mortgage loans. The test consists of 120 multiple-choice items (115 scored, 5 unscored) across five content areas: Federal Mortgage-Related Laws (24%), Uniform State Content (11%), General Mortgage Knowledge (20%), Mortgage Loan Origination Activities (27%), and Ethics (18%). Federal coverage is anchored on 12 CFR Parts 1024, 1002, 1026, 1003, 1022, 1016, 1014, and 1008, RESPA (Reg X), ECOA (Reg B), TILA (Reg Z), HMDA (Reg C), FCRA (Reg V), Privacy (Reg P), MAP advertising (Reg N), and SAFE Act compliance (Reg H).',
  details: 'NMLS-administered · 120 multiple-choice items (115 scored + 5 unscored) · 75% passing score · 20-hour pre-license education · 8-hour annual continuing education · CFPB / HUD oversight',
  exam: { questions: '120 (115 scored + 5 unscored)', minutes: 190, passing: '75%', cost: { on: '2027-03-01', old: ['$110'], now: '$110 (rises to $120 on March 1, 2027)', then: '$120' }, delivery: 'Prometric', validity: 'License renews annually with 8 hours continuing education', prerequisites: '20-hour NMLS-approved pre-license education', retake: '30-day wait after each of the first 3 attempts; 180 days after the 4th+', source: 'https://mortgage.nationwidelicensingsystem.org/Pages/default.aspx' },
  faq: [
    { q: 'What is on the SAFE MLO national test?',
      a: '120 multiple-choice items (115 scored, 5 unscored) in 190 minutes, covering Federal Mortgage-Related Laws, Uniform State Content, General Mortgage Knowledge, Mortgage Loan Origination Activities, and Ethics.' },
    { q: 'What is the passing score for the SAFE MLO exam?',
      a: 'You need 75%.' },
    { q: 'How much does the SAFE MLO exam cost?',
      // Dated change (scripts/lib/resolveDated.mjs): NMLS MLO Testing Handbook, Test Overview, checked 2026-12-19.
      a: { on: '2027-03-01',
        now: 'The SAFE MLO test fee is $110, paid in NMLS when you create your test enrollment window. NMLS says the fee becomes $120 on March 1, 2027.',
        then: 'The SAFE MLO test fee is $120, paid in NMLS when you create your test enrollment window.' } },
    { q: 'How many times can you take the SAFE test?',
      a: 'You can retake it, but NMLS enforces waiting periods: 30 days after each of your first 3 attempts, then 180 days after a 4th or any later failed attempt.' },
    { q: 'Is there a free NMLS practice test?',
      a: 'Yes, QuizBuffet’s SAFE MLO practice test is 300+ free questions organized by the same five content areas as the real exam, no signup required.' },
    { q: 'What is the UST (Uniform State Content)?',
      a: 'Uniform State Content is the portion of the national test covering state-level mortgage law and licensing requirements that apply across participating states, folded directly into the national SAFE test rather than given as a separate exam.' },
    { q: 'How hard is the SAFE MLO exam?',
      a: 'It has a reputation as a tough exam because of the dense federal regulation coverage (RESPA, TILA, ECOA, HMDA, and more) packed into 190 minutes. Most candidates spend several weeks studying and drilling practice questions by content area.' },
    { q: 'How long do I have to wait to retake the SAFE test?',
      a: '30 days after each of your first 3 failed attempts. After a 4th consecutive failure, the wait becomes 180 days before you can try again.' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Shop SAFE MLO Study Guides on Amazon', url: 'https://www.amazon.com/s?k=safe+mlo+exam+prep&tag=0003aa-20' },
    { provider: 'nmls',   label: 'NMLS Resource Center',                 url: 'https://mortgage.nationwidelicensingsystem.org/Pages/default.aspx' },
    { provider: 'cfpb',   label: 'CFPB Mortgage Rules and Guidance',     url: 'https://www.consumerfinance.gov/compliance/' },
  ],
  domains: [
    { slug: 'federal-mortgage-related-laws',     name: 'Federal Mortgage-Related Laws',          number: '1.0', weight: 24 },
    { slug: 'uniform-state-content',             name: 'Uniform State Content',                  number: '2.0', weight: 11 },
    { slug: 'general-mortgage-knowledge',        name: 'General Mortgage Knowledge',             number: '3.0', weight: 20 },
    { slug: 'mortgage-loan-origination-activities', name: 'Mortgage Loan Origination Activities', number: '4.0', weight: 27 },
    { slug: 'ethics',                            name: 'Ethics',                                 number: '5.0', weight: 18 },
  ],
  // How to book it (build-seo.mjs, /nmls-mlo/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "NMLS SAFE MLO",
    "checked": "2026-12-19",
    "runBy": "NMLS, owned and operated by the State Regulatory Registry (SRR). Prometric delivers the test.",
    "register": "In NMLS, create and pay for a SAFE MLO test enrollment window, accept the Candidate Agreement, then schedule with Prometric in NMLS, on Prometric's site, or by phone.",
    "registerUrl": "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_testoverview.html",
    "account": "An individual NMLS account, which gives you your NMLS ID.",
    "cost": { "on": "2027-03-01",
      "now": "$110, paid in NMLS when you create the enrollment window (not at the test center). NMLS says the fee becomes $120 on March 1, 2027.",
      "then": "$120, paid in NMLS when you create the enrollment window (not at the test center)." },
    "delivery": "Prometric test centers in the US, Puerto Rico and the US Virgin Islands. Online proctored testing is only for candidates approved for testing accommodations.",
    "id": "One current, unexpired government-issued ID with your photo and signature. The name must match your NMLS account.",
    "reschedule": "Cancel or reschedule with Prometric by 11:59 PM Eastern Time two calendar days before the appointment. A no-show closes your enrollment window and loses the fee.",
    "retake": "Wait 30 calendar days after a failed attempt. After every third failed attempt, wait 180 calendar days.",
    "steps": [
      "Create your individual NMLS account.",
      "Create and pay for a SAFE MLO test enrollment window. You then have 180 days to test.",
      "Accept the Candidate Agreement in NMLS.",
      "Schedule a Prometric appointment in NMLS, on Prometric's site, or by phone.",
      "Arrive 30 minutes early with a current government photo ID that matches your NMLS name."
    ],
    "sources": [
      {
        "name": "NMLS MLO Testing Handbook: Test enrollment",
        "url": "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_testoverview.html"
      },
      {
        "name": "NMLS MLO Testing Handbook: Scheduling",
        "url": "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_schedtest.html"
      },
      {
        "name": "NMLS MLO Testing Handbook: Changing an appointment",
        "url": "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_changeappt.html"
      },
      {
        "name": "NMLS MLO Testing Handbook: What to bring",
        "url": "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_whattobring.html"
      },
      {
        "name": "NMLS MLO Testing Handbook: Retakes",
        "url": "https://mortgage.nationwidelicensingsystem.org/knowledge/products/nmls/pubs/testingHbk/education/mlo_testing/mlo_test_guide/mlo_testing_hbk_retake.html"
      }
    ]
  },
};
