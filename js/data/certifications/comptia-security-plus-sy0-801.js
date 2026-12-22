export const cert = {
  slug: 'comptia-security-plus-sy0-801',
  name: 'CompTIA Security+ (SY0-801)',
  code: 'SY0-801',
  vendor: 'CompTIA',
  tagline: 'The current Security+ exam: security concepts, threats, architecture, operations and oversight',
  // Dated value: the English SY0-701 exam retires June 11, 2027 (CompTIA, checked 2026-12-19, data/versus.json note).
  about: { on: '2027-06-11', now: 'Security+ SY0-801 certifies security administrators who can support incident response, assess and improve the security posture of an environment, manage and monitor cloud, mobile and hybrid systems, work within governance, risk and compliance rules, and apply mitigations against threats, vulnerabilities and attacks, including risks from artificial intelligence. The older SY0-701 exam stays available in English until it retires on June 11, 2027.', then: 'Security+ SY0-801 certifies security administrators who can support incident response, assess and improve the security posture of an environment, manage and monitor cloud, mobile and hybrid systems, work within governance, risk and compliance rules, and apply mitigations against threats, vulnerabilities and attacks, including risks from artificial intelligence.' },
  details: 'Maximum 90 questions · 90 minutes · Multiple-choice and performance-based · Passing score 750 on a 100-900 scale · Recommended 2 years of hands-on experience as a security administrator',
  // Checked 2026-12-22 on comptia.org/en-us/certifications/security/v8/ (SY0-801, launched November 17, 2026, English only):
  // 90 questions max, 90 minutes, 750 on 100-900, two years recommended. Cost, delivery, validity and retake are not
  // stated on that page, so they are left out until checked on an official page.
  exam: { questions: 90, minutes: 90, passing: '750 (scale of 100-900)', prerequisites: 'None required; two years of hands-on experience as a security administrator recommended', source: 'https://www.comptia.org/en-us/certifications/security/v8/' },
  faq: [
    { q: 'How many questions are on the Security+ SY0-801 exam?',
      a: 'You get a maximum of 90 questions in 90 minutes. The exam mixes multiple-choice questions with performance-based questions that ask you to work through a task or scenario.' },
    { q: 'What score do you need to pass Security+ SY0-801?',
      a: 'You need 750 on a scale of 100 to 900. The result is pass or fail, so answer every question even when you are unsure.' },
    { q: 'What are the SY0-801 exam domains?',
      a: 'There are five: General Security Concepts, Threats, Vulnerabilities, and Attacks, Security Architecture, Security Operations, and Security Program Management and Oversight. Security Operations is the largest share of the exam and Security Program Management and Oversight the smallest.' },
    { q: 'What is new in SY0-801 compared with SY0-701?',
      a: 'The objectives add threats and vulnerabilities tied to artificial intelligence (prompt injection, poisoning, hallucinations, jailbreaking), AI in security automation, and newer attack paths such as quishing, RCS messaging and large language models. The second domain is now called Threats, Vulnerabilities, and Attacks.' },
    { q: 'Do you need experience before taking Security+ SY0-801?',
      a: 'It is not required. CompTIA writes the exam for security administrators with about two years of hands-on experience, so practice applying concepts to scenarios, not only memorizing terms.' },
    { q: 'Are these real SY0-801 exam questions?',
      a: 'No. These are original practice questions written to match the published SY0-801 objectives. Real exam content shared online ("brain dumps") breaks the CompTIA Candidate Agreement and can get your certification revoked.' },
  ],
  affiliates: [
    { provider: 'udemy',   label: 'Video Course',     url: '' },
    { provider: 'amazon',  label: 'Shop CompTIA Security+ SY0-801 Study Guides on Amazon', url: 'https://www.amazon.com/s?k=comptia+security%2B+sy0-801&tag=0003aa-20' },
    { provider: 'comptia', label: 'CertMaster Learn',  url: '' },
  ],
  domains: [
    { slug: 'general-security-concepts',                  name: 'General Security Concepts',                  number: '1.0', weight: 16 },
    { slug: 'threats-vulnerabilities-and-attacks',        name: 'Threats, Vulnerabilities, and Attacks',      number: '2.0', weight: 24 },
    { slug: 'security-architecture',                      name: 'Security Architecture',                      number: '3.0', weight: 19 },
    { slug: 'security-operations',                        name: 'Security Operations',                        number: '4.0', weight: 27 },
    { slug: 'security-program-management-and-oversight',  name: 'Security Program Management and Oversight',  number: '5.0', weight: 14, seoTitle: 'SY0-801 Security Program Management and Oversight Quiz {year}' },
  ],
};
