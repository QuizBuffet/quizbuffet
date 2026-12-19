export const cert = {
  slug: 'nclex-rn',
  added: '2026-12-18',
  name: 'NCLEX-RN (Registered Nurse)',
  seoName: 'NCLEX-RN',
  seoTitle: 'NCLEX-RN Practice Questions: Free, With Rationales',
  seoDescription: 'Free NCLEX-RN practice questions with rationales for the 8 Client Needs categories of the 2026 test plan. Next Gen clinical judgment. No signup.',
  code: 'NCLEX-RN',
  aliases: ['NCLEX', 'RN exam'],
  vendor: 'NCSBN',
  category: 'Healthcare',
  tagline: 'Free NCLEX-RN practice questions with rationales, built on the 2026 test plan and Next Gen NCLEX clinical judgment',
  about: 'The NCLEX-RN is the computerized adaptive exam that US and Canadian candidates pass to be licensed as a registered nurse. It tests whether you can make safe, entry-level nursing decisions, not whether you can recite facts. Questions are organized by the eight Client Needs categories of the 2026 RN Test Plan (effective April 1, 2026 through March 31, 2029): Management of Care, Safety and Infection Prevention and Control, Health Promotion and Maintenance, Psychosocial Integrity, Basic Care and Comfort, Pharmacological and Parenteral Therapies, Reduction of Risk Potential, and Physiological Adaptation. The real exam also measures clinical judgment through case studies that walk you from recognizing cues to evaluating outcomes, and it uses several item formats beyond standard multiple choice, such as select all that apply, bow-tie, matrix, drag and drop, and drop-down items. This practice bank uses four-option multiple choice questions, written in original wording, so you can build the knowledge and reasoning those formats depend on.',
  details: '85 to 150 items (computerized adaptive) · 5 hours including breaks · No fixed percent-correct passing score · Management of Care 18%, Safety and Infection Prevention and Control 13%, Health Promotion and Maintenance 9%, Psychosocial Integrity 9%, Basic Care and Comfort 9%, Pharmacological and Parenteral Therapies 16%, Reduction of Risk Potential 12%, Physiological Adaptation 14%',
  exam: {
    questions: '85 to 150 (adaptive; the exam ends when the pass or fail decision is clear, at the maximum length, or when time runs out)',
    minutes: 300,
    passing: 'No fixed percent-correct score. Pass or fail is decided by a 95% confidence interval rule, a maximum-length rule, or a run-out-of-time rule',
    // Dated change (scripts/lib/resolveDated.mjs): nclex.com/fees-payment.page, checked 2026-12-19.
    cost: { on: '2027-02-01', old: ['$200', '$360 CAD'],
      now: '$200 USD for US or Australian licensure ($360 CAD for Canadian licensure). For registrations made on or after February 1, 2027 the fee rises to $350 USD ($570 CAD). Your state or provincial board may charge its own licensing fees separately',
      then: '$350 USD for US or Australian licensure ($570 CAD for Canadian licensure). Your state or provincial board may charge its own licensing fees separately' },
    delivery: 'Pearson VUE test center, scheduled after your nursing regulatory body makes you eligible and you receive an Authorization to Test',
    validity: 'Authorization to Test averages 90 days and cannot be extended; a registration stays open for 365 days. Your license term is set by your state board, not by NCSBN',
    prerequisites: 'Eligibility is decided by the nursing regulatory body you apply to, usually after completing an approved nursing program',
    retake: 'Up to 8 attempts per year with at least 45 test-free days between attempts, unless your nursing regulatory body allows fewer; each retake needs a new registration and fee',
    source: 'https://www.nclex.com/'
  },
  faq: [
    { q: 'How many questions are on the NCLEX-RN and how long is it?',
      a: 'You will see between 85 and 150 items in up to 5 hours, including the introduction screens and breaks. The exam is adaptive, so it can stop as soon as the scoring system is confident about your result, once you reach the maximum length, or when time runs out. There are two optional breaks, offered after 2 hours and after 3.5 hours, and break time counts against your clock.' },
    { q: 'What is the passing score for the NCLEX-RN?',
      a: 'There is no fixed percentage that passes. Each item you answer updates an estimate of your ability, and the exam ends when that estimate is clearly above or below the passing standard (the 95% confidence interval rule), when you reach the maximum number of items, or when time runs out. Your answers are judged against the standard, not against a percent-correct target.' },
    { q: 'What is on the 2026 NCLEX-RN test plan?',
      a: 'The 2026 RN Test Plan (effective April 1, 2026 through March 31, 2029) uses eight Client Needs categories: Management of Care (about 18%), Pharmacological and Parenteral Therapies (16%), Physiological Adaptation (14%), Safety and Infection Prevention and Control (13%), Reduction of Risk Potential (12%), and Health Promotion and Maintenance, Psychosocial Integrity, and Basic Care and Comfort (9% each). The mix is built around safe, effective care rather than memorizing facts.' },
    { q: 'What is the Next Gen NCLEX and clinical judgment?',
      a: 'The current exam measures clinical judgment as well as knowledge. Case studies follow one client through six steps: recognize cues, analyze cues, prioritize hypotheses, generate solutions, take action, and evaluate outcomes. You will also meet formats such as select all that apply, bow-tie, matrix, drag and drop, and drop-down items, not just single-answer questions.' },
    { q: 'How much does the NCLEX-RN cost?',
      a: { on: '2027-02-01',
        now: 'The registration fee is $200 USD for US licensure. Registrations made on or after February 1, 2027 pay $350 in the US, and a retake counts as a new registration. Your state board of nursing may add its own application or licensing fee, and the exam fee is not refunded.',
        then: 'The registration fee is $350 USD for US licensure, and a retake counts as a new registration. Your state board of nursing may add its own application or licensing fee, and the exam fee is not refunded.' } },
    { q: 'How soon can you retake the NCLEX-RN?',
      a: 'You must wait at least 45 test-free days between attempts, and you can test up to 8 times a year. Some boards of nursing set stricter limits, so check your own board. Each retake means registering and paying the fee again.' },
    { q: 'What is the NCLEX-RN pass rate and when do you get your result?',
      a: 'NCSBN publishes pass rates by quarter and year on its website, and they differ for first-time and repeat test takers and by where candidates were educated, so read the current figures there. Your official result comes from your nursing regulatory body, not from the test center, and usually arrives within about 6 weeks. In some states you can pay a small fee for unofficial quick results two business days after the exam.' },
    { q: 'Are there free NCLEX-RN practice questions with rationales?',
      a: 'Yes. The practice questions here are free, need no signup, and give a rationale for every option so you see why the best answer is right and why the others are not. They are organized by the eight Client Needs categories so you can focus on your weakest area.' },
  ],
  officialSources: [
    { label: 'NCLEX.com: candidate information and registration', url: 'https://www.nclex.com/' },
    { label: 'NCSBN: NCLEX examinations and test plans', url: 'https://www.ncsbn.org/exams' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Shop NCLEX-RN Study Guides on Amazon', url: 'https://www.amazon.com/s?k=nclex+rn+prep+book&tag=0003aa-20' },
  ],
  domains: [
    { slug: 'management-of-care',                        name: 'Management of Care',                         number: '1.0', weight: 18 },
    { slug: 'safety-and-infection-prevention-and-control', name: 'Safety and Infection Prevention and Control', number: '2.0', weight: 13 },
    { slug: 'health-promotion-and-maintenance',          name: 'Health Promotion and Maintenance',           number: '3.0', weight: 9 },
    { slug: 'psychosocial-integrity',                    name: 'Psychosocial Integrity',                     number: '4.0', weight: 9 },
    { slug: 'basic-care-and-comfort',                    name: 'Basic Care and Comfort',                     number: '5.0', weight: 9 },
    { slug: 'pharmacological-and-parenteral-therapies',  name: 'Pharmacological and Parenteral Therapies',   number: '6.0', weight: 16 },
    { slug: 'reduction-of-risk-potential',               name: 'Reduction of Risk Potential',                number: '7.0', weight: 12 },
    { slug: 'physiological-adaptation',                  name: 'Physiological Adaptation',                   number: '8.0', weight: 14 },
  ],
  // How to book it (build-seo.mjs, /nclex-rn/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "NCLEX-RN",
    "checked": "2026-12-19",
    "runBy": "NCSBN owns the NCLEX. Pearson handles registration, payment, scheduling and testing. Your state board of nursing decides whether you are eligible.",
    "register": "First apply for licensure with the board of nursing in the state where you want your license. Then register with Pearson online or by phone.",
    "registerUrl": "https://www.nclex.com/register.page",
    "account": "You register with Pearson using your nursing program code, an email address and a form of payment.",
    "cost": { "on": "2027-02-01",
      "now": "$200 for US licensure; for registrations from February 1, 2027 the US fee rises to $350. Changing your board or exam type after registering costs $50. Registration fees are never refunded, and retakes cost the same fee.",
      "then": "$350 for US licensure. Changing your board or exam type after registering costs $50. Registration fees are never refunded, and retakes cost the same fee." },
    "delivery": "Test center only, at any Pearson Professional testing location, year-round, wherever you are applying for licensure.",
    "id": "One physical, unexpired, government-issued ID with a recent photo and your signature. Your first and last names must match your registration exactly.",
    "reschedule": "Online or by phone at least one full business day (24 hours) before the appointment. A missed deadline or a no-show loses the exam fee.",
    "retake": "You register again and pay again. The earliest new appointment is 45 days after your last attempt.",
    "steps": [
      "Apply for licensure with your state board of nursing.",
      "Register with Pearson online or by phone and pay the fee.",
      "Wait for your Authorization to Test (ATT) email, sent once the board makes you eligible.",
      "Schedule a test center appointment within your ATT dates (about 90 days on average; they cannot be extended).",
      "On exam day, bring an unexpired government photo ID whose name matches your registration."
    ],
    "sources": [
      {
        "name": "NCLEX: Register",
        "url": "https://www.nclex.com/register.page"
      },
      {
        "name": "NCLEX: Registration",
        "url": "https://www.nclex.com/registration.page"
      },
      {
        "name": "NCLEX: Fees and payment",
        "url": "https://www.nclex.com/fees-payment.page"
      },
      {
        "name": "NCLEX: Scheduling",
        "url": "https://www.nclex.com/scheduling.page"
      },
      {
        "name": "NCLEX: Acceptable ID",
        "url": "https://www.nclex.com/acceptable-id.page"
      },
      {
        "name": "NCLEX: FAQs",
        "url": "https://www.nclex.com/faqs.page"
      }
    ]
  },
};
