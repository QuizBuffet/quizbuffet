export const cert = {
  slug: 'ceh',
  name: 'Certified Ethical Hacker (CEH)',
  code: 'CEH',
  vendor: 'EC-Council',
  tagline: 'EC-Council\'s ethical hacking certification: penetration testing, vulnerability assessment, and offensive security',
  about: 'Certified Ethical Hacker (CEH) from EC-Council validates offensive security skills for penetration testers, SOC analysts, and security engineers. The current blueprint (v5.0) covers nine domains: Information Security and Ethical Hacking Overview (6%), methodologies, frameworks, controls, laws; Reconnaissance Techniques (17%): footprinting, network scanning, enumeration; System Hacking Phases and Attack Techniques (15%), vulnerability analysis, system hacking, malware threats; Network and Perimeter Hacking (24%): sniffing, social engineering, denial-of-service, session hijacking, evading IDS/firewalls/honeypots; Web Application Hacking (14%): web servers, web applications, SQL injection; Wireless Network Hacking (5%); Mobile Platform, IoT, and OT Hacking (10%); Cloud Computing (5%): container, serverless, cloud security; and Cryptography (5%). CEH is ANSI/ISO 17024 accredited and DoD 8570/8140 baseline approved for several cybersecurity roles. Often compared with OSCP (more hands-on offensive) and CompTIA PenTest+ (vendor-neutral).',
  details: 'EC-Council CEH v13 (Blueprint v5.0) · 125 multiple-choice questions · 4 hours · Computer-based · ANSI/ISO 17024 accredited · DoD 8570/8140 approved · Companion CEH Practical (6-hour hands-on lab)',
  exam: { questions: 125, minutes: 240, passing: 'Variable cut score (~60-85%, set per exam form)', cost: '~$1,199-$1,999 (voucher/package dependent)', delivery: 'Pearson VUE, computer-based', validity: '3 years (EC-Council Continuing Education credits)', prerequisites: 'None required if trained via EC-Council; otherwise 2 years security experience + eligibility application', retake: 'Set by EC-Council; a first retake voucher is typically included, later attempts require repurchase', source: 'https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/' },
  faq: [
    { q: 'How many questions are on the CEH exam?',
      a: '125 multiple-choice questions in 4 hours.' },
    { q: 'What is the passing score for CEH?',
      a: 'EC-Council uses a variable cut score per exam form (typically in the 60% to 85% range) rather than one fixed percentage, since question difficulty is weighted and balanced across different exam versions.' },
    { q: 'How much does CEH cost?',
      a: 'CEH pricing varies significantly by package. An exam voucher alone typically runs around $1,199 to $1,999 through EC-Council or an authorized training partner, often bundled with official courseware. Check EC-Council\'s official site for current pricing.' },
    { q: 'Is CEH worth it without the practical exam?',
      a: 'The knowledge-based CEH (the one this practice test covers) is valuable on its own for DoD 8570/8140 compliance and as a resume credential, but many employers and the "CEH Master" designation specifically look for the companion CEH Practical, a 6-hour hands-on lab exam.' },
    { q: 'Is CEH harder than PenTest+?',
      a: 'CEH\'s knowledge exam leans more on breadth of tool and technique recall across a huge attack surface; CompTIA PenTest+ leans more on applied, scenario-based penetration testing methodology with performance-based questions. Many security professionals hold both.' },
    { q: 'How long is CEH certification valid?',
      a: 'CEH is valid for 3 years and renews through EC-Council\'s Continuing Education (ECE) credit program.' },
    { q: 'Is this CEH practice test free?',
      a: 'Yes. Every CEH practice question on QuizBuffet is free, with instant feedback and an explanation for each answer, no signup required.' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Certified Ethical Hacker 2025-2026 Guide (Amazon)', url: 'https://www.amazon.com/CERTIFIED-ETHICAL-HACKER-2025-2026-GUIDE-ebook/dp/B0FG82B873?tag=0003aa-20' },
    { provider: 'amazon', label: 'Shop CEH v13 Study Guides on Amazon',                url: 'https://www.amazon.com/s?k=certified+ethical+hacker+v13&tag=0003aa-20' },
  ],
  officialSources: [
    { label: 'EC-Council CEH program',     url: 'https://www.eccouncil.org/programs/certified-ethical-hacker-ceh/' },
    { label: 'CEH Exam Blueprint v5.0',    url: 'https://www.eccouncil.org/wp-content/uploads/2024/CEH-Exam-Blueprint-v5.pdf' },
    { label: 'EC-Council Aspen portal',    url: 'https://aspen.eccouncil.org/' },
  ],
  domains: [
    { slug: 'information-security-overview',  name: 'Information Security and Ethical Hacking Overview', number: '1.0', weight: 4  },
    { slug: 'reconnaissance-techniques',      name: 'Reconnaissance Techniques',                          number: '2.0', weight: 18 },
    { slug: 'system-hacking',                 name: 'System Hacking Phases and Attack Techniques',        number: '3.0', weight: 14 },
    { slug: 'network-and-perimeter-hacking',  name: 'Network and Perimeter Hacking',                      number: '4.0', weight: 22 },
    { slug: 'web-application-hacking',        name: 'Web Application Hacking',                            number: '5.0', weight: 19 },
    { slug: 'wireless-network-hacking',       name: 'Wireless Network Hacking',                           number: '6.0', weight: 5  },
    { slug: 'mobile-iot-and-ot-hacking',      name: 'Mobile Platform, IoT, and OT Hacking',               number: '7.0', weight: 9  },
    { slug: 'cloud-computing',                name: 'Cloud Computing',                                    number: '8.0', weight: 4  },
    { slug: 'cryptography',                   name: 'Cryptography',                                       number: '9.0', weight: 5  },
  ],
  // How to book it (build-seo.mjs, /ceh/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "CEH",
    "checked": "2026-12-19",
    "runBy": "EC-Council. The CEH exam (312-50) is available at the ECC Exam Center and at Pearson VUE test centers.",
    "register": "Take official EC-Council training, or send the eligibility application with a $100 fee and wait for approval. Then buy a CEH exam voucher and schedule with it.",
    "registerUrl": "https://cert.eccouncil.org/application-process-eligibility.html",
    "account": "ASPEN, EC-Council's student portal. To book at a Pearson VUE test center you also need a Pearson VUE account and an eligibility number from EC-Council.",
    "cost": "A non-refundable $100 eligibility application fee if you skip official training (the training fee includes it). EC-Council says the voucher price varies by region and training partner. Moving a voucher to remote proctoring may cost a $100 upgrade.",
    "delivery": "An EC-Council authorized testing center, EC-Council remote proctoring (book at least 3 days ahead), or a Pearson VUE test center.",
    "id": "Bring proof of identity.",
    "retake": "No wait before your second attempt. Before the third, fourth and fifth attempts you wait 14 days. At most 5 attempts in 12 months.",
    "steps": [
      "Take official EC-Council training, or send the eligibility application with the $100 fee.",
      "Wait for approval (usually 5 to 10 business days). Approval is valid for 90 days.",
      "Buy a CEH exam voucher. You then have 12 months to schedule and take the exam.",
      "Schedule at the ECC Exam Center (test center or remote proctoring) or at a Pearson VUE test center with your eligibility number.",
      "On exam day, bring proof of identity."
    ],
    "sources": [
      {
        "name": "EC-Council: Eligibility application process",
        "url": "https://cert.eccouncil.org/application-process-eligibility.html"
      },
      {
        "name": "EC-Council: Certified Ethical Hacker exam",
        "url": "https://cert.eccouncil.org/certified-ethical-hacker.html"
      },
      {
        "name": "EC-Council: Test centers",
        "url": "https://cert.eccouncil.org/test-centers.html"
      },
      {
        "name": "EC-Council: Certification FAQ",
        "url": "https://cert.eccouncil.org/faq.html"
      },
      {
        "name": "EC-Council: Exam retake policy",
        "url": "https://cert.eccouncil.org/ec-council-exam-retake-policy.html"
      },
      {
        "name": "Pearson VUE: EC-Council",
        "url": "https://www.pearsonvue.com/us/en/eccouncil.html"
      }
    ]
  },
};
