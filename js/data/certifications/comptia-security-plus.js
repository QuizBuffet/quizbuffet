export const cert = {
  slug: 'comptia-security-plus',
  name: 'CompTIA Security+',
  code: 'SY0-701',
  // Exam version badge (js/components/examBadge/examBadgeHtml.js). Dated value: CompTIA, checked 2026-12-19
  // (data/versus.json note): SY0-801 launched November 17, 2026; SY0-701 retires in English June 11, 2027.
  // old: the badge's marker, so the audit and the scheduled rebuild catch a page still showing it.
  versionNext: { on: '2027-06-11', old: ['data-next="2027-06-11"'], now: { kind: 'retire', code: 'SY0-801', date: '2027-06-11', slug: 'comptia-security-plus-sy0-801' }, then: null },
  aliases: ['Sec+', 'Security Plus'],
  seoDescription: 'Free CompTIA Security+ practice test online: 1,900 SY0-701 questions across all five domains with explanations. No account, no paywall.',
  vendor: 'CompTIA',
  tagline: 'Core security skills for IT professionals defending enterprise environments',
  about: 'Security+ certifies professionals who can assess enterprise security posture, monitor hybrid environments, operate within governance and compliance frameworks, and identify and respond to security incidents.',
  details: 'Maximum 90 questions · 90 minutes · Multiple-choice and performance-based · Recommended 2 years IT administration with security focus',
  exam: { questions: 90, minutes: 90, passing: '750 of 900', cost: '$439 (USD list price)', delivery: 'Pearson VUE, online or test center', validity: '3 years', prerequisites: 'None required; Network+ and 2 years of security-focused IT experience recommended', retake: 'No wait for first retake; 14-day wait after each subsequent attempt', source: 'https://www.comptia.org/en-us/certifications/security/' },
  faq: [
    { q: 'How hard is the Security+ SY0-701 exam?',
      a: 'It is a fair entry-level security exam, but it is broad. You face up to 90 multiple-choice and performance-based questions covering threats, cryptography, identity, and incident response. The performance-based questions trip people up most, so practice applying concepts, not just memorizing terms.' },
    { q: 'How many questions are on the Security+ exam?',
      a: 'You get a maximum of 90 questions in 90 minutes, mixing multiple-choice with hands-on performance-based items. QuizBuffet drills each exam domain so the format feels familiar before test day.' },
    { q: 'What score do you need to pass Security+?',
      a: 'You need 750 on a scale of 100 to 900. It is pass or fail, and there is no penalty for guessing, so answer every question.' },
    { q: 'Do you need experience before taking Security+?',
      a: 'It is not required, but CompTIA recommends Network+ and about two years of IT administration with a security focus. Plenty of people pass with less by leaning on structured study and practice questions.' },
    { q: 'Is Security+ worth it?',
      a: 'Yes, especially early in a security career. It meets the US DoD 8140 baseline for many roles and is one of the most requested certifications on entry-level security job postings.' },
    { q: 'How long is Security+ certification valid?',
      a: 'Security+ is valid for three years. You renew it by earning continuing education units or by passing a higher-level CompTIA exam.' },
    { q: 'What jobs can you get with Security+?',
      a: 'It maps to roles like security analyst, SOC analyst, systems administrator, security administrator, and junior penetration tester. It is most useful as the credential that gets you past the first hiring filter.' },
    { q: 'How long should you study for Security+?',
      a: 'Most candidates need about six to eight weeks of consistent study. Working the domains in weight order and reviewing every missed question is the fastest path to a passing score.' },
    { q: 'Is this Security+ practice test free?',
      a: 'Yes. Every Security+ practice question on QuizBuffet is free, with instant feedback and an explanation for each answer, no account or email required.' },
    // Dated value: SY0-701 retires in English June 11, 2027 (CompTIA, checked 2026-12-19, data/versus.json note).
    { q: 'Is SY0-701 still the current Security+ exam?',
      a: { on: '2027-06-11', now: 'No. CompTIA launched Security+ SY0-801 on November 17, 2026, and the English SY0-701 exam retires on June 11, 2027. These questions cover SY0-701; if you test after that date, use our Security+ SY0-801 practice test.', then: 'No. CompTIA launched Security+ SY0-801 on November 17, 2026, and the English SY0-701 exam retired on June 11, 2027. These questions cover SY0-701; for the current exam, use our Security+ SY0-801 practice test.' } },
    { q: 'Are these real SY0-701 exam questions?',
      a: 'No, and be wary of any site that claims otherwise. These are original, exam-style questions written to match the SY0-701 objectives and difficulty, not leaked or memorized real exam content ("exam dumps"), which violates CompTIA\'s candidate agreement and can get your certification revoked.' },
    { q: 'How much does the Security+ exam cost?',
      a: "The SY0-701 voucher lists at $439 USD on CompTIA's site (checked December 2026), bought through the CompTIA store or an authorized partner. Retakes cost the same, and bundles with CertMaster study material are priced separately. Check CompTIA's store for the current rate in your country." },
  ],
  udemyCourseUrl: 'https://www.udemy.com/course/securityplus/',
  affiliates: [
    { provider: 'udemy',   label: 'Video Course',     url: '' },
    { provider: 'amazon',  label: 'Shop CompTIA Security+ SY0-701 Study Guides on Amazon', url: 'https://www.amazon.com/s?k=comptia+security%2B+sy0-701&tag=0003aa-20' },
    { provider: 'comptia', label: 'CertMaster Learn',  url: '' },
  ],
  domains: [
    { slug: 'general-security-concepts',                  name: 'General Security Concepts',                  number: '1.0', weight: 12 },
    { slug: 'threats-vulnerabilities-and-mitigations',    name: 'Threats, Vulnerabilities, and Mitigations',  number: '2.0', weight: 22 },
    { slug: 'security-architecture',                      name: 'Security Architecture',                      number: '3.0', weight: 18 },
    { slug: 'security-operations',                        name: 'Security Operations',                        number: '4.0', weight: 28 },
    { slug: 'security-program-management-and-oversight',  name: 'Security Program Management and Oversight',  number: '5.0', weight: 20 },
  ],
  // How to book it (build-seo.mjs, /comptia-security-plus/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "CompTIA Security+",
    "checked": "2026-12-19",
    "runBy": "CompTIA owns the exam. Pearson VUE delivers it.",
    "account": "A CompTIA Central account. You schedule, reschedule and cancel from there, and the booking finishes on the Pearson VUE site.",
    "delivery": "At a Pearson VUE test center or online with OnVUE (the booking steps are the same for both).",
    "id": "Two original, unexpired IDs, one primary and one secondary. The first and last name you register with must match both IDs exactly. A US military ID works at a test center but not for OnVUE.",
    "reschedule": "For a test center, reschedule or cancel at least one full business day (24 hours) before the appointment. For OnVUE, you can change it up to the start time. A later change or a missed appointment loses the exam fee.",
    "retake": "No wait between your first and second attempt. Before a third or later attempt you wait at least 14 calendar days. You pay the full price every time; CompTIA offers no free or discounted retakes.",
    "register": "Log in to CompTIA Central (or create an account), open Manage Exams, and book on the Pearson VUE site.",
    "registerUrl": "https://www.comptia.org/en-us/resources/schedule-exam/",
    "cost": "$439 for a Security+ (SY0-701) voucher, USD list price, one attempt. A voucher with Retake Assurance is $579. Vouchers are valid for 12 months after purchase.",
    "steps": [
      "Buy a Security+ voucher from CompTIA, or plan to pay by credit card while you schedule.",
      "Log in to CompTIA Central, or create an account.",
      "Open Manage Exams and choose exam SY0-701 on the Pearson VUE site.",
      "Choose a Pearson VUE test center or OnVUE, then a date and time.",
      "Pay with the voucher or a credit card and confirm.",
      "On exam day, bring two unexpired IDs that match your registered name exactly."
    ],
    "sources": [
      {
        "name": "CompTIA Security+ (SY0-701)",
        "url": "https://www.comptia.org/en-us/certifications/security/v7/"
      },
      {
        "name": "CompTIA: Schedule your exam",
        "url": "https://www.comptia.org/en-us/resources/schedule-exam/"
      },
      {
        "name": "CompTIA: Exam vouchers",
        "url": "https://www.comptia.org/en-us/certifications/exam-vouchers/"
      },
      {
        "name": "CompTIA: Candidate ID policy",
        "url": "https://www.comptia.org/en-us/resources/test-policies/candidate-id-policy/"
      },
      {
        "name": "CompTIA: Candidate testing policies",
        "url": "https://www.comptia.org/en-us/resources/test-policies/candidate-testing-policies/"
      },
      {
        "name": "CompTIA: Retake policy",
        "url": "https://www.comptia.org/en-us/resources/test-policies/comptia-certification-retake-policy/"
      },
      {
        "name": "Pearson VUE: CompTIA",
        "url": "https://www.pearsonvue.com/us/en/comptia.html"
      }
    ]
  },
};
