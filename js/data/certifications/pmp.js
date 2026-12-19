export const cert = {
  slug: 'pmp',
  name: 'Project Management Professional (PMP)',
  code: 'PMP',
  added: '2026-12-08',
  vendor: 'PMI',
  category: 'Project Management',
  tagline: 'The flagship project management certification',
  about: 'The PMI Project Management Professional (PMP) validates that you can lead projects across predictive, agile, and hybrid approaches. The exam follows the July 2026 PMI Exam Content Outline: People (developing a common vision, managing conflict, leading the team, engaging stakeholders and managing their expectations, knowledge transfer, and communication), Process (integrated planning, scope, value-based delivery, resources, procurement, finance, quality, schedule, project status, and closure), and Business Environment (governance, compliance, change control, impediments and issues, risk, continuous improvement, organizational change, and changes in the external business environment). About 40 percent of questions use predictive approaches and the rest agile or hybrid, with AI and sustainability woven into the scenarios.',
  details: '180 questions (170 scored) · 240 minutes · Scenario-based multiple-choice, multiple-response, case, and graphic questions · People 33%, Process 41%, Business Environment 26%',
  exam: { questions: '180 (170 scored, 10 pretest)', minutes: 240, cost: '$675 for non-members; lower for PMI members (see PMI for the current member fee)', delivery: 'Pearson VUE test center or online proctored (OnVUE); two 10-minute breaks', validity: '3 years; renew with 60 professional development units (PDUs)', prerequisites: 'Secondary diploma with 60 months leading projects, associate-level with 48, bachelor\'s with 36, or a GAC-accredited degree with 24, all within the past 10 years, plus 35 hours of project management training (waived for active CAPM holders)', retake: 'Up to 3 attempts within your 1-year eligibility period; after 3 attempts, wait 1 year before reapplying', source: 'https://www.pmi.org/certifications/project-management-pmp' },
  faq: [
    { q: 'How many questions are on the PMP exam?',
      a: 'The PMP exam has 180 questions, of which 170 are scored and 10 are unscored pretest questions. You get 240 minutes, with two optional 10-minute breaks.' },
    { q: 'What changed in the July 2026 PMP exam?',
      a: 'The domains are now People (33%), Process (41%), and Business Environment (26%), up from 8% for Business Environment. AI and sustainability appear inside project scenarios, and new case and graphic-based questions ask you to read dashboards, charts, and project artifacts.' },
    { q: 'What do you need to qualify for the PMP?',
      a: 'You need 36 months of experience leading projects with a bachelor\'s degree, 48 months with an associate-level qualification, 60 months with a secondary diploma, or 24 months with a GAC-accredited degree, all within the past 10 years. You also need 35 hours of project management training, which an active CAPM waives.' },
    { q: 'Is the PMP exam about agile or waterfall?',
      a: 'Both. About 40 percent of questions use predictive (waterfall) approaches and about 60 percent use agile or hybrid approaches, spread across all three domains.' },
    { q: 'Is the PMP exam based on the PMBOK Guide?',
      a: 'No single book. PMI writes the exam from its Exam Content Outline, and the questions test how you would apply project management practice to realistic scenarios rather than recall of any one text.' },
    { q: 'Can I take the PMP exam online?',
      a: 'Yes. You can test online with an OnVUE proctor or in person at a Pearson VUE test center.' },
    { q: 'How many times can you retake the PMP exam?',
      a: 'You can take the exam up to three times within your one-year eligibility period. After three attempts, you must wait one year from your last exam before you reapply.' },
    { q: 'Does the PMP certification expire?',
      a: 'Yes. You renew every three years by earning 60 professional development units (PDUs) and paying the renewal fee.' },
  ],
  affiliates: [
    { provider: 'udemy',   label: 'Video Course',     url: '' },
    { provider: 'amazon',  label: 'Shop PMP Study Guides on Amazon', url: 'https://www.amazon.com/s?k=pmp+exam+prep+2026&tag=0003aa-20' },
    { provider: 'comptia', label: 'PMI Official Training',  url: '' },
  ],
  udemyCourseUrl: 'https://www.udemy.com/course/complete-pmp/?couponCode=KEEPLEARNING',
  domains: [
    { slug: 'people',               name: 'People',               number: '1.0', weight: 33 },
    { slug: 'process',              name: 'Process',              number: '2.0', weight: 41 },
    { slug: 'business-environment', name: 'Business Environment', number: '3.0', weight: 26 },
  ],
  // How to book it (build-seo.mjs, /pmp/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "PMP",
    "checked": "2026-12-19",
    "runBy": "The Project Management Institute (PMI). Pearson VUE delivers the exam.",
    "register": "Apply online at PMI and pay the certification fee. PMI emails you a PMI Eligibility ID, which you use to schedule with Pearson VUE.",
    "registerUrl": "https://www.pmi.org/certifications/project-management-pmp",
    "account": "A PMI.org account (your myPMI dashboard), used to apply, follow an audit, and reschedule or cancel.",
    "cost": "PMI says the fee depends on your membership status and region, and the member rate applies only if you join before you pay. Check the PMP page for the current amount.",
    "delivery": "Online proctored or at a Pearson VUE test center.",
    "id": "One valid, unexpired government-issued ID in English (Roman) characters or with an official English translation, with a clear photo and your signature. The name must match your scheduling notification exactly.",
    "reschedule": "Log in to PMI.org and use Reschedule Exam or Cancel Exam. Within 30 days of the appointment a change costs US$70 plus taxes. Within 48 hours you cannot change it, and a no-show loses the whole exam fee.",
    "retake": "Up to 3 attempts within your 1-year eligibility period; the second and third cost a retake fee. After 3 failed attempts you wait 1 year from your last exam before you can apply again.",
    "steps": [
      "Create a PMI.org account and complete the online PMP application with your education and experience.",
      "If your application is picked for audit, send the requested documents within 90 days.",
      "Pay the certification fee. PMI emails your PMI Eligibility ID.",
      "Schedule an online or test center appointment with Pearson VUE using that ID (it can take up to 24 hours to show up there).",
      "On exam day, check in 30 minutes early with an ID that matches your scheduling notification."
    ],
    "sources": [
      {
        "name": "PMI: PMP certification",
        "url": "https://www.pmi.org/certifications/project-management-pmp"
      },
      {
        "name": "PMI Certification Handbook (PDF)",
        "url": "https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/generic-certification-handbook.pdf"
      },
      {
        "name": "Pearson VUE: PMI",
        "url": "https://home.pearsonvue.com/pmi"
      }
    ]
  },
};
