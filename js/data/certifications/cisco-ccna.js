export const cert = {
  slug: 'cisco-ccna',
  name: 'Cisco CCNA',
  code: '200-301',
  // Exam version badge (js/components/examBadge/examBadgeHtml.js). Dated value: Cisco CCNA page, checked
  // 2026-12-19: v2.0 released February 3, 2027 (exam number stays 200-301).
  versionNext: { on: '2027-02-03', old: ['data-next="2027-02-03"'], now: { kind: 'new', code: 'v2.0', date: '2027-02-03' }, then: null },
  vendor: 'Cisco',
  tagline: 'The industry-standard entry into network engineering careers',
  // Dated change (scripts/lib/resolveDated.mjs): Cisco CCNA page, checked 2026-12-19: v2.0 released February 3, 2027; last day for v1.1 February 2, 2027.
  about: { on: '2027-02-03', old: ['200-301 v1.1)'],
    now: 'CCNA (Cisco Certified Network Associate, exam 200-301 v1.1) certifies professionals who can install, configure, operate, and troubleshoot small- to medium-sized networks. It covers network fundamentals, network access, IP connectivity (routing, OSPF), IP services (NAT, NTP, DHCP, QoS), security fundamentals, and automation and programmability, including AI/ML in network operations and REST APIs. Cisco releases CCNA v2.0 on February 3, 2027; you can take v1.1 until February 2, 2027.',
    then: 'CCNA (Cisco Certified Network Associate, exam 200-301) certifies professionals who can install, configure, operate, and troubleshoot small- to medium-sized networks. It covers network fundamentals, network access, IP connectivity (routing, OSPF), IP services (NAT, NTP, DHCP, QoS), security fundamentals, and automation and programmability, including AI/ML in network operations and REST APIs. Cisco released CCNA v2.0 on February 3, 2027; the practice questions here were written against the v1.1 exam topics.' },
  details: '120 minutes · Multiple-choice and performance-based · Recommended prep: Implementing and Administering Cisco Solutions (CCNA) course',
  exam: { questions: '~100-120', minutes: 120, passing: 'Not published (varies by exam form)', cost: '$300', delivery: 'Pearson VUE, online or test center', validity: '3 years', prerequisites: 'None required', retake: '5-day wait after each failed attempt (calendar days); no published attempt limit', source: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/index.html' },
  faq: [
    { q: 'How many questions are on the CCNA exam?',
      a: 'Cisco does not publish a fixed count since question types and length vary by exam form, but most candidates report roughly 100 to 120 items (multiple-choice, drag-and-drop, and simulation) in the 120-minute window.' },
    { q: 'What is the passing score for CCNA?',
      a: 'Cisco does not publish one fixed passing score; it is set per exam form using a scaled scoring model, commonly discussed as being in the 800 to 850 range out of 1000. Your score report shows pass or fail plus a section-by-section breakdown.' },
    { q: 'How much does the CCNA exam cost?',
      a: 'The CCNA 200-301 exam costs $300 USD, though pricing can vary by country.' },
    { q: 'How hard is the CCNA exam?',
      a: 'It has a reputation as a tough associate-level exam because it packs networking fundamentals, IP connectivity, security, automation, and hands-on simulations into one 120-minute test. Most candidates study for two to four months, longer without prior networking experience.' },
    { on: '2027-02-03', then: null,
      now: { q: 'Is the CCNA exam changing in 2027?',
        a: 'Yes. Cisco releases CCNA v2.0 on February 3, 2027, and you can still register for and take v1.1 until February 2, 2027. Cisco lists the same $300 price for both versions, and the exam number stays 200-301.' } },
    { q: 'How long is CCNA certification valid?',
      a: 'CCNA certification is valid for 3 years, renewed through Cisco Continuing Education credits or by passing a qualifying exam.' },
    { q: 'Is this CCNA practice test free?',
      a: 'Yes. Every CCNA practice question on QuizBuffet is free, with instant feedback and an explanation for each answer, no signup required.' },
  ],
  udemyCourseUrl: 'https://www.udemy.com/course/ccna-complete/',
  affiliates: [
    { provider: 'udemy',   label: 'Video Course',     url: '' },
    { provider: 'amazon',  label: 'Shop CCNA 200-301 Study Guides on Amazon', url: 'https://www.amazon.com/s?k=ccna+200-301&tag=0003aa-20' },
    { provider: 'comptia', label: 'Cisco Modeling Labs (free hands-on practice)',  url: '' },
  ],
  domains: [
    { slug: 'network-fundamentals',         name: 'Network Fundamentals',         number: '1.0', weight: 20 },
    { slug: 'network-access',               name: 'Network Access',               number: '2.0', weight: 20 },
    { slug: 'ip-connectivity',              name: 'IP Connectivity',              number: '3.0', weight: 25 },
    { slug: 'ip-services',                  name: 'IP Services',                  number: '4.0', weight: 10 },
    { slug: 'security-fundamentals',        name: 'Security Fundamentals',        number: '5.0', weight: 15 },
    { slug: 'automation-and-programmability', name: 'Automation and Programmability', number: '6.0', weight: 10 },
  ],
  // How to book it (build-seo.mjs, /cisco-ccna/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "Cisco CCNA",
    "checked": "2026-12-19",
    "runBy": "Cisco owns the exam. Pearson VUE delivers it.",
    "register": "Create a Cisco account, then schedule in the Cisco Certification Tracking System, which hands you to Pearson VUE to book and pay. In the US you can book up to six weeks ahead and as late as the same day.",
    "registerUrl": "https://www.cisco.com/site/us/en/learn/training-certifications/exams/index.html",
    "account": "A Cisco account on cisco.com, used with the Cisco Certification Tracking System. You get a CSCO ID when you register for an exam.",
    "cost": "$300 USD for exam 200-301, or Cisco Learning Credits.",
    "delivery": "In person at a Pearson VUE test center, or online with a live proctor (OnVUE).",
    "id": "At a test center, two IDs that both carry your signature, one of them a government-issued photo ID. Online, a valid government-issued photo ID whose name exactly matches your booking.",
    "reschedule": "Reschedule or cancel in the Cisco Certification Tracking System.",
    "retake": "After a failed attempt, wait five calendar days, counted from the day after the attempt. After a pass, wait at least 180 days before taking the same exam number again.",
    "steps": [
      "Create your Cisco account on cisco.com.",
      "Log in to the Cisco Certification Tracking System and choose exam 200-301 CCNA.",
      { "on": "2027-02-03", "then": null,
        "now": "Pick your version: v1.1 can be taken until February 2, 2027; v2.0 is delivered from February 3, 2027." },
      "Pick a Pearson VUE test center or online proctoring, and a date.",
      "Pay $300 with Pearson VUE, or use Cisco Learning Credits.",
      "Bring the required ID on exam day."
    ],
    "sources": [
      {
        "name": "Cisco: CCNA",
        "url": "https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html"
      },
      {
        "name": "Cisco: Exams",
        "url": "https://www.cisco.com/site/us/en/learn/training-certifications/exams/index.html"
      },
      {
        "name": "Cisco: Exam policies",
        "url": "https://www.cisco.com/site/us/en/learn/training-certifications/exams/policies.html"
      },
      {
        "name": "Pearson VUE: Cisco",
        "url": "https://www.pearsonvue.com/us/en/cisco.html"
      },
      {
        "name": "Pearson VUE: Cisco online exams",
        "url": "https://www.pearsonvue.com/us/en/cisco/onvue.html"
      }
    ]
  },
};
