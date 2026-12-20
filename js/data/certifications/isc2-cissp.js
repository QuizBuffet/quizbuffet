export const cert = {
  slug: 'isc2-cissp',
  name: 'Certified Information Systems Security Professional',
  seoName: 'CISSP (ISC2)',
  seoH1: 'CISSP Practice Test and Practice Exam: ISC2 Certified Information Systems Security Professional',
  code: 'CISSP',
  // Exam version badge (js/components/examBadge/examBadgeHtml.js). Dated value: ISC2 CISSP exam outline page,
  // checked 2026-12-19 (data/versus.json note): a new exam outline takes effect April 15, 2027.
  versionNext: { on: '2027-04-15', old: ['data-next="2027-04-15"'], now: { kind: 'outline', date: '2027-04-15' }, then: null },
  aliases: ['CISSP'],
  seoDescription: 'Free CISSP practice test online: 800 ISC2 exam-style questions across all eight domains with explanations. No account, no paywall.',
  vendor: 'ISC2',
  tagline: 'The gold-standard senior cybersecurity certification',
  about: 'CISSP (Certified Information Systems Security Professional) validates deep technical and managerial knowledge across eight domains: security and risk management (governance, risk, BCP, ethics), asset security (classification, handling, data lifecycle), security architecture and engineering (security models, cryptography, site/facility design), communication and network security (OSI, secure protocols, segmentation), identity and access management (AAA, federation, RBAC/ABAC), security assessment and testing (vulnerability, pen testing, audits), security operations (logging, incident management, DR/BC), and software development security (SDLC, SAST/DAST, secure coding).',
  details: '125-150 adaptive items · 3 hours · Multiple-choice and advanced innovative items · Pass score 700/1000',
  exam: { questions: '100-150 (CAT)', minutes: 180, passing: '700 of 1000', cost: '$749', delivery: 'Pearson VUE, test center only', validity: '3 years (CPE credits + annual maintenance fee)', prerequisites: '5 years full-time experience in 2+ of 8 domains (4 years with a qualifying degree/credential)', retake: '30-day wait after 1st failure; 60 days after 2nd; 90 days after 3rd+; max 4 attempts per 12 months', source: 'https://www.isc2.org/certifications/cissp' },
  faq: [
    { q: 'How hard is the CISSP?',
      a: 'It has a reputation as one of the toughest cybersecurity exams, less because any single question is obscure and more because it demands broad, managerial-level fluency across all eight domains at once, from risk governance to cryptography to secure software development. Most candidates study for two to four months.' },
    { q: 'How many questions are on the CISSP exam?',
      a: 'The English CAT (computerized adaptive testing) exam runs 100 to 150 questions in up to 3 hours; the exact count depends on how the adaptive algorithm scores your answers as you go.' },
    { q: 'What is the CISSP passing score?',
      a: 'You need 700 out of 1000 on the scaled score. CAT scoring means the exam can end as soon as it is statistically confident you are above or below that line.' },
    { q: 'How much does the CISSP cost?',
      a: 'The exam fee is $749 USD through Pearson VUE, plus the ISC2 annual maintenance fee once you are certified.' },
    { q: 'Do you need 5 years of experience for CISSP?',
      a: 'Yes, ISC2 requires 5 years of cumulative, full-time work experience in 2 or more of the 8 CISSP domains (4 years if you hold a qualifying 4-year degree or an approved credential). Without enough experience yet, you can still pass the exam and hold the Associate of ISC2 designation until you qualify.' },
    { q: 'CISSP vs Security+, what is the difference?',
      a: 'Security+ is an entry-level exam covering foundational security concepts. CISSP is a senior-level credential covering the same ground in far more depth plus governance, risk management, and secure architecture, and it requires years of real experience to fully certify. Most people take Security+ years before attempting CISSP.' },
    { q: 'How long is CISSP valid?',
      a: 'CISSP certification is valid for 3 years, maintained by earning continuing professional education (CPE) credits and paying the annual maintenance fee.' },
    { q: 'Is a free CISSP practice test enough to prepare?',
      a: 'Practice questions are one part of a broader study plan, useful for finding weak domains and getting comfortable with how CISSP phrases scenario-based questions, but most candidates pair them with the official ISC2 study guide or a structured course given the breadth of the exam.' },
  ],
  udemyCourseUrl: 'https://www.udemy.com/course/isc2-cissp-full-course-practice-exam/',
  extraUdemyCourses: [
    { label: 'CISSP Domains 3-4 (Architecture & Network Security)', url: 'https://www.udemy.com/course/cissp-domain-3-4/' },
    { label: 'CISSP Domains 5-6 (IAM & Security Assessment)',       url: 'https://www.udemy.com/course/cissp-domain-5-6/' },
    { label: 'CISSP Domains 7-8 (Security Ops & Software Dev)',     url: 'https://www.udemy.com/course/cissp-domain-7-8/' },
    { label: 'CISSP Practice Exam 1 (full-length)',                  url: 'https://www.udemy.com/course/cissp-certification-practice-exam-1/' },
  ],
  affiliates: [
    { provider: 'udemy',   label: 'Video Course',     url: '' },
    { provider: 'amazon',  label: 'Shop CISSP Study Guides on Amazon', url: 'https://www.amazon.com/s?k=cissp+official+study+guide&tag=0003aa-20' },
    { provider: 'comptia', label: 'ISC2 Official Training (CBK)',  url: '' },
  ],
  domains: [
    { slug: 'security-and-risk-management',         name: 'Security and Risk Management',         number: '1.0', weight: 16 },
    { slug: 'asset-security',                        name: 'Asset Security',                        number: '2.0', weight: 10 },
    { slug: 'security-architecture-and-engineering', name: 'Security Architecture and Engineering', number: '3.0', weight: 13 },
    { slug: 'communication-and-network-security',    name: 'Communication and Network Security',    number: '4.0', weight: 13 },
    { slug: 'identity-and-access-management',        name: 'Identity and Access Management (IAM)',  number: '5.0', weight: 13 },
    { slug: 'security-assessment-and-testing',       name: 'Security Assessment and Testing',       number: '6.0', weight: 12 },
    { slug: 'security-operations',                   name: 'Security Operations',                   number: '7.0', weight: 13 },
    { slug: 'software-development-security',         name: 'Software Development Security',         number: '8.0', weight: 10 },
  ],
  // How to book it (build-seo.mjs, /isc2-cissp/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "CISSP",
    "checked": "2026-12-19",
    "runBy": "ISC2 owns the exam. It is delivered at Pearson VUE test centers.",
    "register": "Buy the exam in your ISC2 account, open Courses and Exams, click Schedule, then finish booking on the Pearson site.",
    "registerUrl": "https://www.isc2.org/register-for-exam",
    "account": "An ISC2 account (create one if you do not have one).",
    "cost": "U.S. $749 (standard registration in the Americas). Pearson charges U.S. $50 to reschedule and U.S. $100 to cancel.",
    "delivery": "At a Pearson VUE test center. ISC2 offers all its exams at Pearson testing centers worldwide.",
    "id": "Two valid, unexpired IDs. The first and last name on your ID must exactly match the name you registered with.",
    "reschedule": "Through Courses and Exams in your ISC2 account, finished on the Pearson site. No changes within 24 hours of the appointment.",
    "retake": "Wait 30 test-free days after your first attempt, 60 after your second and 90 after your third or later attempt. Up to 4 attempts in 12 months.",
    "steps": [
      "Create or sign in to your ISC2 account and buy the CISSP exam.",
      "In your account, open Courses and Exams and click Schedule next to the exam.",
      "Enter your name exactly as it appears on your ID.",
      "Book a Pearson test center date and time on the Pearson site.",
      "Schedule and take the exam within 365 days of purchase."
    ],
    "sources": [
      {
        "name": "ISC2: Register for an exam",
        "url": "https://www.isc2.org/register-for-exam"
      },
      {
        "name": "ISC2: Exam pricing",
        "url": "https://www.isc2.org/register-for-exam/isc2-exam-pricing"
      },
      {
        "name": "ISC2: Schedule your exam",
        "url": "https://www.isc2.org/exams/schedule-exam"
      },
      {
        "name": "ISC2: Exam day",
        "url": "https://www.isc2.org/exams/exam-day"
      },
      {
        "name": "ISC2: After your exam",
        "url": "https://www.isc2.org/exams/after-your-exam"
      },
      {
        "name": "ISC2: CISSP",
        "url": "https://www.isc2.org/certifications/cissp"
      }
    ]
  },
};
