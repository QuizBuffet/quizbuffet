export const cert = {
  slug: 'aws-developer-associate',
  name: 'AWS Certified Developer Associate',
  seoName: 'AWS Certified Developer Associate',
  seoTitle: 'AWS Developer Associate Practice Exam: 500+ Free Questions',
  seoH1: 'AWS Certified Developer Associate Practice Exam and Practice Tests (DVA-C02)',
  code: 'DVA-C02',
  seoDescription: 'Free AWS Certified Developer Associate practice exam online: 500 DVA-C02 questions with explanations across all four domains. No signup.',
  vendor: 'AWS',
  tagline: 'Develop, deploy, and debug cloud-based applications on AWS',
  about: 'AWS Certified Developer Associate (DVA-C02) validates the ability to develop, test, deploy, and debug AWS cloud-based applications. It covers application development with Lambda, API Gateway, SDKs, DynamoDB and other data stores, security (IAM, KMS, Cognito, secrets), CI/CD with CodeBuild/CodePipeline/CodeDeploy and SAM/CloudFormation, plus troubleshooting and optimization with CloudWatch and X-Ray.',
  details: '65 questions (50 scored + 15 unscored) · 130 minutes · Multiple-choice and multiple-response · Pass score 720/1000',
  exam: { questions: '65 (50 scored + 15 unscored)', minutes: 130, passing: '720 of 1000', cost: '$150', delivery: 'Pearson VUE, online or test center', validity: '3 years', prerequisites: 'None required; ~1 year hands-on AWS development experience recommended', retake: '14-day wait after each failed attempt; no attempt limit', source: 'https://aws.amazon.com/certification/certified-developer-associate/' },
  faq: [
    { q: 'How hard is the AWS Certified Developer Associate exam?',
      a: 'It is a moderate associate-level exam. The questions are scenario-based and expect you to know how core services like Lambda, DynamoDB, API Gateway, and the CI/CD tools behave in practice, not just their definitions. With steady study and plenty of practice questions, most developers pass on the first try.' },
    { q: 'How many questions are on the DVA-C02 exam?',
      a: 'The exam has 65 questions (50 scored and 15 unscored) in multiple-choice and multiple-response formats, and you get 130 minutes. QuizBuffet gives you a large bank of practice questions organized by the same exam domains.' },
    { q: 'What score do you need to pass the AWS Developer Associate?',
      a: 'You need 720 on a scaled score of 100 to 1000. The exam is pass or fail, so you do not need a perfect score, just a solid grasp across every domain.' },
    { q: 'Do you need coding experience for the AWS Developer Associate?',
      a: 'Yes, you should be comfortable with at least one high-level language and have hands-on time building and deploying applications on AWS. AWS recommends roughly one year of experience using its services before you sit the exam.' },
    { q: 'Is the AWS Certified Developer Associate worth it?',
      a: 'For developers working with AWS, yes. It is one of the most requested cloud credentials on job postings and signals to hiring managers that you can build, deploy, and debug real applications on AWS rather than just talk about them.' },
    { q: 'How long is the AWS Developer Associate certification valid?',
      a: 'AWS associate certifications are valid for three years. You renew by recertifying before it expires, which also keeps your knowledge current with service changes.' },
    { q: 'What is the difference between the AWS Developer and Solutions Architect Associate?',
      a: 'The Developer exam focuses on building, deploying, and debugging applications with services like Lambda, DynamoDB, and CI/CD pipelines. The Solutions Architect exam focuses on designing resilient, cost-effective architectures. Both are associate level, so pick the one that matches your day-to-day role.' },
    { q: 'How long should you study for the AWS Developer exam?',
      a: 'Most candidates with some AWS experience need about four to eight weeks of focused study. Working through practice questions by domain is the fastest way to find the gaps before test day.' },
    { q: 'How much does the AWS Developer Associate exam cost?',
      a: '$150 USD, the standard AWS associate-tier price, paid through Pearson VUE when you schedule. If you already hold an AWS certification, your account carries a 50% discount voucher for the next exam.' },
  ],
  udemyCourseUrl: 'https://www.udemy.com/course/aws-certified-developer-associate-practice-tests-dva-c01/',
  affiliates: [
    { provider: 'udemy',   label: 'Video Course',     url: '' },
    { provider: 'amazon',  label: 'Shop AWS Developer DVA-C02 Study Guides on Amazon', url: 'https://www.amazon.com/s?k=aws+certified+developer+dva-c02&tag=0003aa-20' },
    { provider: 'comptia', label: 'AWS Skill Builder (free official training)',  url: '' },
  ],
  domains: [
    { slug: 'development-with-aws-services',     name: 'Development with AWS Services',     number: '1.0', weight: 32 },
    { slug: 'security',                          name: 'Security',                          number: '2.0', weight: 26 },
    { slug: 'deployment',                        name: 'Deployment',                        number: '3.0', weight: 24 },
    { slug: 'troubleshooting-and-optimization',  name: 'Troubleshooting and Optimization',  number: '4.0', weight: 18 },
  ],
  // How to book it (build-seo.mjs, /aws-developer-associate/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "AWS Developer Associate",
    "checked": "2026-12-19",
    "runBy": "Amazon Web Services (AWS). Exams are delivered through Pearson VUE.",
    "register": "Sign in to your AWS Certification Account, choose Schedule New Exam, then Schedule with Pearson.",
    "registerUrl": "https://aws.training/Certification",
    "account": "An AWS Certification Account, which is separate from an AWS account. You sign in to it with an AWS Builder ID.",
    "delivery": "At a Pearson VUE test center or online with a remote proctor (OnVUE).",
    "id": "At a test center, two IDs: two primary, or one primary and one secondary. Online, one primary government-issued ID. The date of birth on your primary ID must match your AWS Certification Account.",
    "reschedule": "Reschedule or cancel up to 24 hours before the appointment with no extra fee. Each appointment can be rescheduled twice at most.",
    "retake": "After a failed attempt you wait 14 calendar days. There is no limit on attempts, but each one costs the full fee.",
    "cost": "150 USD. Foreign exchange rates and taxes can apply.",
    "steps": [
      "Create an AWS Builder ID and sign in to your AWS Certification Account.",
      "Choose Schedule New Exam.",
      "Find AWS Certified Developer Associate and choose Schedule with Pearson.",
      "Pick a test center or online proctoring, a date and a time, then pay.",
      "Check that the name and date of birth on your ID match your account."
    ],
    "sources": [
      {
        "name": "AWS: Certified Developer Associate",
        "url": "https://aws.amazon.com/certification/certified-developer-associate/"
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
