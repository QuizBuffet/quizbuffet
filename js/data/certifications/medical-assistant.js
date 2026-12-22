export const cert = {
  slug: 'medical-assistant',
  added: '2026-12-22',
  name: 'Certified Medical Assistant (CMA)',
  seoName: 'CMA (AAMA)',
  seoDescription: 'Free CMA (AAMA) practice test: 800 medical assistant exam questions on clinical, general and administrative topics, each with an explanation. No signup.',
  code: 'CMA',
  aliases: ['CMA AAMA', 'Medical Assistant exam'],
  vendor: 'AAMA',
  category: 'Healthcare',
  tagline: 'Free practice for the CMA (AAMA) medical assistant certification exam',
  // Facts checked 2026-12-22 on aama-ntl.org:
  //   https://www.aama-ntl.org/certification : 200 multiple-choice questions, four 40-minute segments, 160 minutes of test time,
  //     optional breaks totaling 20 minutes, scaled score 200 to 800, minimum passing score 405, pass/fail shown at once,
  //     six attempts within 12 months, no waiting period, new application and fee each attempt; new content outline used for
  //     exam dates on or after July 2027 (earlier dates use the previous outline)
  //   https://www.aama-ntl.org/certification/eligibility : four eligibility routes; fee $125 AAMA members and completing students
  //     or graduates within 12 months of a CAAHEP- or ABHES-accredited program, $250 nonmembers otherwise (nonrefundable)
  //   https://www.aama-ntl.org/certification/testing-options : PSI test center or PSI live remote proctoring
  //   https://www.aama-ntl.org/certification/recertification : recertify every 60 months, by 60 CEUs or by exam
  //   180 scored and 20 pretest items: Content Outline for the CMA (AAMA) Certification Exam, Rev 1/26 (owner copy)
  about: 'The CMA (AAMA) credential is awarded by the Certifying Board of the American Association of Medical Assistants to medical assistants who pass its certification exam. This practice bank follows the Content Outline for the CMA (AAMA) Certification Exam (Rev 1/26, used for exam dates from July 2027): Clinical Competency (patient intake and discharge, safety and infection control, procedures and examinations, pharmacology), General (legal and ethical issues, communication), and Administrative (billing, coding, and insurance, scheduling and health information management). The NHA Certified Clinical Medical Assistant (CCMA) and the AMT Registered Medical Assistant (RMA) exams cover similar ground, but this bank is built on the CMA (AAMA) outline. Questions are our own wording, not real exam items.',
  details: '200 multiple-choice questions (180 scored, 20 pretest) · 160 minutes in four 40-minute segments · Passing scaled score 405 · PSI test center or live remote proctoring · Recertify every 60 months',
  exam: {
    questions: '200 (180 scored, 20 unscored pretest)',
    minutes: 160,
    passing: 'Scaled score of 405 (scale of 200 to 800)',
    cost: '$125 for AAMA members and for students or recent graduates (within 12 months) of a CAAHEP- or ABHES-accredited program; $250 for other nonmembers',
    delivery: 'PSI test center or PSI live remote proctoring, in four 40-minute segments with optional breaks',
    validity: '60 months; recertify with 60 continuing education units or by passing the exam again',
    prerequisites: 'A student or graduate of a CAAHEP- or ABHES-accredited medical assisting program, a previous CMA (AAMA), a qualifying medical assisting educator, or the Alternative Pathway',
    retake: 'No waiting period; each attempt needs a new application and fee, up to six attempts within 12 months',
    source: 'https://www.aama-ntl.org/certification',
  },
  officialSources: [
    { label: 'AAMA: CMA (AAMA) Certification', url: 'https://www.aama-ntl.org/certification' },
    { label: 'AAMA: Eligibility and fees', url: 'https://www.aama-ntl.org/certification/eligibility' },
    { label: 'AAMA: Testing options (PSI)', url: 'https://www.aama-ntl.org/certification/testing-options' },
    { label: 'AAMA: Recertification', url: 'https://www.aama-ntl.org/certification/recertification' },
  ],
  faq: [
    { q: 'How many questions are on the CMA (AAMA) exam?',
      a: 'The exam has 200 multiple-choice questions. Under the content outline (Rev 1/26), 180 are scored and 20 are unscored pretest questions that you cannot tell apart from the rest.' },
    { q: 'How long is the CMA (AAMA) exam?',
      a: 'You get 160 minutes of test time, given as four 40-minute segments. Three optional breaks between segments add up to 20 minutes and do not count against your test time.' },
    { q: 'What score do you need to pass the CMA (AAMA) exam?',
      a: 'Scores are scaled from 200 to 800, and the minimum passing score is 405. You see an official pass or fail result as soon as you finish.' },
    { q: 'How much does the CMA (AAMA) exam cost?',
      a: 'The fee is $125 for AAMA members and for students or recent graduates of a CAAHEP- or ABHES-accredited program, and $250 for other nonmembers. Fees are nonrefundable.' },
    { q: 'What is on the CMA (AAMA) exam?',
      a: 'Three areas: Clinical Competency (about 59%: patient intake and discharge, safety and infection control, procedures and exams, pharmacology), General (about 21%: legal and ethical issues, communication) and Administrative (about 20%: billing, coding, insurance, scheduling and health information).' },
    { q: 'Can you take the CMA (AAMA) exam online?',
      a: 'Yes. You can test at a PSI test center or through PSI live remote proctoring on your own computer, in a private, quiet room that meets PSI requirements.' },
    { q: 'How often do you need to recertify the CMA (AAMA)?',
      a: 'Every 60 months. You recertify by earning 60 continuing education units or by passing the exam again.' },
    { q: 'What if you fail the CMA (AAMA) exam?',
      a: 'There is no waiting period. You submit a new application and fee, and you can take the exam up to six times within 12 months of your first attempt.' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Shop CMA (AAMA) Study Guides on Amazon', url: 'https://www.amazon.com/s?k=cma+aama+exam+study+guide&tag=0003aa-20' },
  ],
  domains: [
    { slug: 'clinical-workflow-patient-intake-and-discharge', name: 'Clinical Workflow: Patient Intake and Discharge', number: '1.0', weight: 15 },
    { slug: 'safety-and-infection-control',                   name: 'Safety and Infection Control',                   number: '2.0', weight: 12 },
    { slug: 'procedures-and-examinations',                    name: 'Procedures and Examinations',                    number: '3.0', weight: 20 },
    { slug: 'pharmacology',                                   name: 'Pharmacology',                                   number: '4.0', weight: 12 },
    { slug: 'legal-and-ethical-issues',                       name: 'Legal and Ethical Issues',                       number: '5.0', weight: 11 },
    { slug: 'communication',                                  name: 'Communication',                                  number: '6.0', weight: 10 },
    { slug: 'billing-coding-and-insurance',                   name: 'Billing, Coding, and Insurance',                 number: '7.0', weight: 11 },
    { slug: 'scheduling-and-health-information-management',   name: 'Schedule Appointments and Health Information Management', number: '8.0', weight: 9 },
  ],
};
