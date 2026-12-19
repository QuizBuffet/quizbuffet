export const cert = {
  slug: 'aws-cloud-practitioner',
  name: 'AWS Certified Cloud Practitioner',
  code: 'CLF-C02',
  aliases: ['AWS CP', 'CCP', 'Cloud Practitioner'],
  seoName: 'AWS Cloud Practitioner',
  vendor: 'AWS',
  tagline: 'Foundational AWS knowledge for technical and non-technical professionals',
  about: 'AWS Certified Cloud Practitioner (CLF-C02) validates foundational understanding of the AWS Cloud, value proposition and design principles, the shared responsibility model, security and compliance, core services across compute, storage, database, networking, AI/ML and analytics, plus pricing, billing, and support. Designed for individuals with up to 6 months of AWS exposure, it does not expect coding, architecture design, or troubleshooting skills.',
  details: '50 scored questions + 15 unscored · Multiple-choice and multiple-response · Pass score 700/1000',
  exam: { questions: '65 (50 scored + 15 unscored)', minutes: 90, passing: '700 of 1000', cost: '$100', delivery: 'Pearson VUE, online or test center', validity: '3 years', prerequisites: 'None required; up to 6 months AWS exposure recommended', retake: '14-day wait after each failed attempt; no attempt limit', source: 'https://aws.amazon.com/certification/certified-cloud-practitioner/' },
  faq: [
    { q: 'How many questions are on the Cloud Practitioner exam?',
      a: '65 questions total (50 scored, 15 unscored), multiple-choice and multiple-response, in 90 minutes.' },
    { q: 'What is the passing score for AWS Cloud Practitioner?',
      a: 'You need 700 out of 1000 on AWS\'s scaled score.' },
    { q: 'How much does AWS Cloud Practitioner cost?',
      a: 'It\'s AWS\'s foundational-tier exam, $100 USD. After you pass, AWS gives you a 50% discount voucher good on any other AWS exam for one year.' },
    { q: 'Do I need coding experience for Cloud Practitioner?',
      a: 'No. It is designed for both technical and non-technical roles (sales, project management, finance) and tests conceptual understanding of the AWS Cloud, not hands-on building or coding.' },
    { q: 'Is Cloud Practitioner a good first AWS certification?',
      a: 'Yes, it\'s AWS\'s recommended starting point if you have limited AWS exposure. Many candidates skip it and go straight to Solutions Architect Associate if they already have hands-on cloud experience.' },
    { q: 'How long is Cloud Practitioner certification valid?',
      a: '3 years, renewed by retaking the exam, passing a higher-level AWS exam, or completing AWS\'s official recertification path.' },
    { q: 'Is this Cloud Practitioner practice test free?',
      a: 'Yes. Every Cloud Practitioner practice question on QuizBuffet is free, with instant feedback and an explanation for each answer, no signup required.' },
  ],
  udemyCourseUrl: 'https://www.udemy.com/course/aws-certified-cloud-practitioner-clf-c02-complete-course/?couponCode=KEEPLEARNING',
  affiliates: [
    { provider: 'udemy',   label: 'Video Course',     url: '' },
    { provider: 'amazon',  label: 'Shop AWS Cloud Practitioner CLF-C02 Study Guides on Amazon', url: 'https://www.amazon.com/s?k=aws+certified+cloud+practitioner+clf-c02&tag=0003aa-20' },
    { provider: 'comptia', label: 'AWS Skill Builder (free official training)',  url: '' },
  ],
  domains: [
    { slug: 'cloud-concepts',                  name: 'Cloud Concepts',                  number: '1.0', weight: 24 },
    { slug: 'security-and-compliance',         name: 'Security and Compliance',         number: '2.0', weight: 30 },
    { slug: 'cloud-technology-and-services',   name: 'Cloud Technology and Services',   number: '3.0', weight: 34 },
    { slug: 'billing-pricing-and-support',     name: 'Billing, Pricing, and Support',   number: '4.0', weight: 12 },
  ],
  // How to book it (build-seo.mjs, /aws-cloud-practitioner/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "AWS Cloud Practitioner",
    "checked": "2026-12-19",
    "runBy": "Amazon Web Services (AWS). Exams are delivered through Pearson VUE.",
    "register": "Sign in to your AWS Certification Account, choose Schedule New Exam, then Schedule with Pearson.",
    "registerUrl": "https://aws.training/Certification",
    "account": "An AWS Certification Account, which is separate from an AWS account. You sign in to it with an AWS Builder ID.",
    "delivery": "At a Pearson VUE test center or online with a remote proctor (OnVUE).",
    "id": "At a test center, two IDs: two primary, or one primary and one secondary. Online, one primary government-issued ID. The date of birth on your primary ID must match your AWS Certification Account.",
    "reschedule": "Reschedule or cancel up to 24 hours before the appointment with no extra fee. Each appointment can be rescheduled twice at most.",
    "retake": "After a failed attempt you wait 14 calendar days. There is no limit on attempts, but each one costs the full fee.",
    "cost": "100 USD. Foreign exchange rates and taxes can apply.",
    "steps": [
      "Create an AWS Builder ID and sign in to your AWS Certification Account.",
      "Choose Schedule New Exam.",
      "Find AWS Certified Cloud Practitioner and choose Schedule with Pearson.",
      "Pick a test center or online proctoring, a date and a time, then pay.",
      "Check that the name and date of birth on your ID match your account."
    ],
    "sources": [
      {
        "name": "AWS: Certified Cloud Practitioner",
        "url": "https://aws.amazon.com/certification/certified-cloud-practitioner/"
      },
      {
        "name": "AWS Certification: Before testing",
        "url": "https://aws.amazon.com/certification/policies/before-testing/"
      },
      {
        "name": "AWS Certification: During testing",
        "url": "https://aws.amazon.com/certification/policies/during-testing/"
      },
      {
        "name": "AWS Certification: After testing",
        "url": "https://aws.amazon.com/certification/policies/after-testing/"
      },
      {
        "name": "AWS Certification FAQs",
        "url": "https://aws.amazon.com/certification/faqs/"
      }
    ]
  },
};
