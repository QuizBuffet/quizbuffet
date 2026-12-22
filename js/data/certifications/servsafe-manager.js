// Sources (fetched 2026-12-22):
// https://www.servsafe.com/ServSafe-Manager (accredited by the ANSI National Accreditation Board (ANAB) under
//   Conference for Food Protection (CFP) standards; exam under a Registered ServSafe Proctor; ProctorU is the only
//   approved web-based proctoring)
// https://www.servsafe.com/ServSafe-Manager/FAQs/A-passing-score-is-75-or-higher-This-is-obtained (passing score 70%,
//   at least 56 of 80; 90 questions with 10 pilot questions)
// https://www.servsafe.com/ServSafe-Manager/FAQs/What-is-the-retest-policy-for-the-ServSafe-Food-Pr (two attempts within
//   30 days, then wait 60 days from the most recent attempt, no more than four attempts in 12 months, new exam purchase)
// ServSafe Examination Administration Handbook, revised January 2025
//   (https://www.servsafe.com/ServSafe/media/ServSafe/Documents/ServSafe-FPM-Exam-Admin-Handbook.pdf): two hours to
//   complete the exam, photo ID with signature at check-in, online exams in English, Spanish and Chinese, ServSafe
//   certificate expiration five years.
// ServSafe Exam Development FAQs (owner PDF, last updated April 2022): 2021 Job Task Analysis blueprint, seven content
//   areas and 80 scored questions (8, 12, 13, 15, 8, 12, 12); the domain list below follows it, weights = bank share.
// Price is not stated on any official page fetched, so it is left out. No booking page: servsafe.com did not state the
//   registration path, fees and reschedule rules in one place that could be fetched and checked.
// Food safety content follows the FDA Food Code 2022 (https://www.fda.gov/food/fda-food-code/food-code-2022).
export const cert = {
  slug: 'servsafe-manager',
  name: 'ServSafe Food Protection Manager',
  code: 'ServSafe Manager',
  vendor: 'National Restaurant Association',
  category: 'Food Service',
  country: 'US',
  aliases: ['ServSafe manager exam', 'food manager certification', 'CFPM', 'Certified Food Protection Manager', 'ServSafe Manager certification'],
  tagline: 'ANSI-accredited manager-level food safety certification',
  about: 'ServSafe Food Protection Manager certification, from the National Restaurant Association, shows that a manager or person in charge knows how to keep food safe: managing food safety practices, employee hygiene and health, receiving and storage, preparation and cooking, service and display, cleaning and sanitizing, and facilities and equipment. The exam is accredited by the ANSI National Accreditation Board (ANAB) under Conference for Food Protection standards, the kind of certification the FDA Food Code expects of the person in charge. This is an independent practice test, not affiliated with or endorsed by the National Restaurant Association or ServSafe. Every question is original, written as a manager-level scenario, and checked against the FDA Food Code 2022: cooking, holding, cooling and reheating temperatures, time as a public health control, handwashing, the nine major food allergens, the Big 6 pathogens and exclusion rules, sanitizer concentrations, HACCP and imminent health hazards. Your local health department may adopt a different Food Code edition, so check its rules too.',
  details: '90 questions (80 scored) · 2 hours · 70% to pass (56 of 80) · Proctored, online or paper · ServSafe certificate valid 5 years · ANAB accredited under CFP standards',
  exam: {
    questions: '90 (80 scored, plus 10 unscored pilot questions)',
    minutes: 120,
    passing: '70 percent (at least 56 of the 80 scored questions)',
    delivery: 'Online or paper, under a Registered ServSafe Proctor, or online with remote proctoring through ProctorU; online exams in English, Spanish and Chinese',
    validity: '5 years for the ServSafe certificate; your state or local regulatory authority may set its own renewal rule',
    retake: 'Up to two attempts within 30 days; after a second failed attempt, wait 60 days from the most recent attempt; no more than four attempts in 12 months; a new exam purchase each time',
    source: 'https://www.servsafe.com/ServSafe-Manager/FAQs/A-passing-score-is-75-or-higher-This-is-obtained',
  },
  officialSources: [
    { label: 'ServSafe: Food Protection Manager', url: 'https://www.servsafe.com/ServSafe-Manager' },
    { label: 'ServSafe: Passing score for the Food Protection Manager exam', url: 'https://www.servsafe.com/ServSafe-Manager/FAQs/A-passing-score-is-75-or-higher-This-is-obtained' },
    { label: 'ServSafe: Retest policy', url: 'https://www.servsafe.com/ServSafe-Manager/FAQs/What-is-the-retest-policy-for-the-ServSafe-Food-Pr' },
    { label: 'ServSafe Examination Administration Handbook (January 2025)', url: 'https://www.servsafe.com/ServSafe/media/ServSafe/Documents/ServSafe-FPM-Exam-Admin-Handbook.pdf' },
    { label: 'FDA: Food Code 2022', url: 'https://www.fda.gov/food/fda-food-code/food-code-2022' },
  ],
  faq: [
    { q: 'How many questions are on the ServSafe Manager exam?',
      a: 'The exam has 90 questions, but only 80 are scored. The other 10 are pilot questions used for research, and they do not count toward or against your score.' },
    { q: 'What score do you need to pass the ServSafe Manager exam?',
      a: 'ServSafe states that a passing score is 70 percent or higher, which means answering at least 56 of the 80 scored questions correctly.' },
    { q: 'How long do you have to take the ServSafe Manager exam?',
      a: 'The ServSafe exam administration handbook gives examinees two hours to complete the exam, unless an exam accommodation for extra time has been approved.' },
    { q: 'Can you take the ServSafe Manager exam online at home?',
      a: 'Yes, but it must be proctored. ServSafe says the exam has to be taken under a Registered ServSafe Proctor, and ProctorU is the only web-based remote proctoring it has approved. You cannot proctor the exam for yourself.' },
    { q: 'How long is ServSafe Manager certification valid?',
      a: 'The ServSafe exam administration handbook gives the certificate expiration as five years. Your state or local health department can set its own renewal rule, so check its requirements too.' },
    { q: 'What happens if you fail the ServSafe Manager exam?',
      a: 'You buy a new exam and can take it twice within 30 days. If you do not pass on the second attempt, you must wait 60 days from your most recent attempt, and no more than four attempts are allowed in 12 months.' },
    { q: 'What topics does the ServSafe Manager exam cover?',
      a: 'ServSafe lists seven content areas from its 2021 job task analysis: management of food safety practices, hygiene and health, safe receipt, storage, transportation and disposal of food, safe preparation and cooking, safe service and display, cleanliness and sanitation, and facilities and equipment.' },
    { q: 'Is the ServSafe Manager the same as a Certified Food Protection Manager?',
      a: 'ServSafe Food Protection Manager is one accredited certified food protection manager (CFPM) program. The FDA Food Code expects the person in charge to be a certified food protection manager who passed a test in an accredited program, and ServSafe is accredited by ANAB under Conference for Food Protection standards.' },
  ],
  domains: [
    { slug: 'management-of-food-safety-practices',          name: 'Management of Food Safety Practices',                        number: '1.0', weight: 10 },
    { slug: 'hygiene-and-health',                           name: 'Hygiene and Health',                                         number: '2.0', weight: 15 },
    { slug: 'safe-receipt-storage-transportation-disposal', name: 'Safe Receipt, Storage, Transportation and Disposal of Food', number: '3.0', weight: 16.25 },
    { slug: 'safe-preparation-and-cooking',                 name: 'Safe Preparation and Cooking of Food',                       number: '4.0', weight: 18.75 },
    { slug: 'safe-service-and-display',                     name: 'Safe Service and Display of Food',                           number: '5.0', weight: 10 },
    { slug: 'cleanliness-and-sanitation',                   name: 'Cleanliness and Sanitation',                                 number: '6.0', weight: 15 },
    { slug: 'facilities-and-equipment',                     name: 'Facilities and Equipment',                                   number: '7.0', weight: 15 },
  ],
};
