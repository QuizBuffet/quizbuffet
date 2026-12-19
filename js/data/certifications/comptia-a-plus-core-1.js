export const cert = {
  slug: 'comptia-a-plus-core-1',
  name: 'CompTIA A+ Core 1',
  code: '220-1201',
  aliases: ['A+', 'A Plus'],
  vendor: 'CompTIA',
  tagline: 'Hardware, networking, and troubleshooting for IT support technicians',
  about: 'A+ Core 1 (220-1201) is the first of two exams required for the CompTIA A+ certification. It covers mobile devices, networking, hardware, virtualization, cloud computing, and hardware troubleshooting.',
  details: 'Maximum 90 questions · 90 minutes · Multiple-choice and performance-based · Recommended 12 months hands-on experience · Passing score 675/900',
  exam: { questions: 90, minutes: 90, passing: '675 of 900', cost: '$274 (must also pass Core 2)', delivery: 'Pearson VUE, online or test center', validity: '3 years', prerequisites: 'None required; 12 months hands-on IT support experience recommended', retake: 'No wait for first retake; 14-day wait after each subsequent attempt', source: 'https://www.comptia.org/en-us/certifications/a/' },
  faq: [
    { q: 'How many questions are on the A+ Core 1 exam?',
      a: 'Up to 90 questions, multiple-choice and performance-based, in 90 minutes.' },
    { q: 'What is the passing score for A+ Core 1?',
      a: 'You need 675 out of 900.' },
    { q: 'How much does CompTIA A+ cost?',
      a: 'Each exam (Core 1 and Core 2) costs $274 as of 2026, so budget around $548 total since you need to pass both to earn the certification.' },
    { q: 'Do I need both Core 1 and Core 2 to get A+?',
      a: 'Yes. Passing only one exam does not earn any certification on its own; you need to pass both 220-1201 (Core 1) and 220-1202 (Core 2) within CompTIA\'s eligibility window.' },
    { q: 'Is A+ Core 1 or Core 2 harder?',
      a: 'Most candidates find Core 1 more hands-on and hardware-heavy (mobile devices, networking, hardware, virtualization and cloud, troubleshooting), while Core 2 leans more into operating systems, security, and procedures. Neither is universally harder; it depends on your background.' },
    { q: 'Is CompTIA A+ worth it for beginners?',
      a: 'Yes, it is the standard entry credential for help desk and desktop support roles and does not require any prior certification or work experience, just the recommended 12 months of hands-on exposure.' },
    { q: 'Is this A+ Core 1 practice test free?',
      a: 'Yes. Every A+ Core 1 practice question on QuizBuffet is free, with instant feedback and an explanation for each answer, no signup required.' },
  ],
  udemyCourseUrl: 'https://www.udemy.com/course/comptia-a-core-1/?couponCode=KEEPLEARNING',
  affiliates: [
    { provider: 'udemy',   label: 'Video Course',     url: '' },
    { provider: 'amazon',  label: 'Shop CompTIA A+ 220-1201 Study Guides on Amazon', url: 'https://www.amazon.com/s?k=comptia+a%2B+220-1201&tag=0003aa-20' },
    { provider: 'comptia', label: 'CertMaster Learn',  url: '' },
  ],
  domains: [
    { slug: 'mobile-devices',                        name: 'Mobile Devices',                        weight: 15 },
    { slug: 'networking',                            name: 'Networking',                            weight: 20 },
    { slug: 'hardware',                              name: 'Hardware',                              weight: 25 },
    { slug: 'virtualization-and-cloud-computing',    name: 'Virtualization and Cloud Computing',    weight: 11 },
    { slug: 'hardware-and-network-troubleshooting',  name: 'Hardware and Network Troubleshooting',  weight: 29 },
  ],
  // How to book it (build-seo.mjs, /comptia-a-plus-core-1/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "CompTIA A+ Core 1",
    "checked": "2026-12-19",
    "runBy": "CompTIA owns the exam. Pearson VUE delivers it. A+ needs two exams: Core 1 (220-1201) and Core 2 (220-1202).",
    "account": "A CompTIA Central account. You schedule, reschedule and cancel from there, and the booking finishes on the Pearson VUE site.",
    "delivery": "At a Pearson VUE test center or online with OnVUE (the booking steps are the same for both).",
    "id": "Two original, unexpired IDs, one primary and one secondary. The first and last name you register with must match both IDs exactly. A US military ID works at a test center but not for OnVUE.",
    "reschedule": "For a test center, reschedule or cancel at least one full business day (24 hours) before the appointment. For OnVUE, you can change it up to the start time. A later change or a missed appointment loses the exam fee.",
    "retake": "No wait between your first and second attempt. Before a third or later attempt you wait at least 14 calendar days. You pay the full price every time; CompTIA offers no free or discounted retakes.",
    "register": "Log in to CompTIA Central (or create an account), open Manage Exams, and book on the Pearson VUE site.",
    "registerUrl": "https://www.comptia.org/en-us/resources/schedule-exam/",
    "cost": "$274 for an A+ voucher, USD list price, good for one attempt at either Core 1 or Core 2, so the full certification takes two. A voucher with Retake Assurance is $359. Vouchers are valid for 12 months after purchase.",
    "steps": [
      "Buy an A+ voucher from CompTIA (one for Core 1 and one for Core 2), or plan to pay by credit card while you schedule.",
      "Log in to CompTIA Central, or create an account.",
      "Open Manage Exams and choose exam 220-1201 on the Pearson VUE site.",
      "Choose a Pearson VUE test center or OnVUE, then a date and time.",
      "Pay with the voucher or a credit card and confirm.",
      "Book Core 2 (220-1202) the same way. You must pass both to earn A+."
    ],
    "sources": [
      {
        "name": "CompTIA A+",
        "url": "https://www.comptia.org/en-us/certifications/a/"
      },
      {
        "name": "CompTIA A+ Core 1 (220-1201)",
        "url": "https://www.comptia.org/en-us/certifications/a/core-1-v15/"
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
