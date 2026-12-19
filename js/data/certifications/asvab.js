export const cert = {
  slug: 'asvab',
  added: '2026-12-18',
  name: 'ASVAB (Armed Services Vocational Aptitude Battery)',
  code: 'ASVAB',
  vendor: 'U.S. Department of Defense',
  category: 'Military',
  tagline: 'Practice for every ASVAB subtest, from General Science to Assembling Objects',
  about: 'The Armed Services Vocational Aptitude Battery (ASVAB) is the aptitude test the U.S. military uses to decide whether you can enlist and which military jobs you qualify for. It is also offered to high school and post-secondary students through the free ASVAB Career Exploration Program. The computer version, the CAT-ASVAB, has 10 subtests: General Science, Arithmetic Reasoning, Word Knowledge, Paragraph Comprehension, Mathematics Knowledge, Electronics Information, Auto Information, Shop Information, Mechanical Comprehension, and Assembling Objects. Four of them (Arithmetic Reasoning, Mathematics Knowledge, Paragraph Comprehension, and Word Knowledge) make up the AFQT score, reported as a percentile from 1 to 99, which is used to decide enlistment eligibility. This practice bank has one quiz per subtest, weighted by the number of scored questions each subtest has on the CAT-ASVAB, with an explanation for every answer. QuizBuffet is an independent study site. It is not affiliated with, endorsed by, or connected to the Department of Defense or any military service, and these are original practice questions, not real ASVAB test questions. Always confirm current rules with a recruiter or at officialasvab.com.',
  details: 'CAT-ASVAB: 10 subtests, 135 scored questions · Computer adaptive at a MEPS, paper and pencil at some MET sites · AFQT reported as a percentile from 1 to 99 · No calculator allowed',
  exam: { questions: '135 scored questions on the CAT-ASVAB across 10 subtests (15 each, except 10 each for Paragraph Comprehension, Auto Information, and Shop Information); unscored tryout questions may be added',
    passing: 'No single pass mark; your AFQT percentile (1 to 99), from the AR, MK, PC, and WK subtests, is used to decide enlistment eligibility',
    delivery: 'Computer adaptive CAT-ASVAB at a Military Entrance Processing Station (about 2 hours on average), or paper and pencil at some Military Entrance Test sites (3 to 4 hours including instructions); no calculator',
    validity: 'Scores may be used for enlistment for up to 2 years from the date of testing',
    retake: 'Wait one calendar month after the initial test, another month before a second retest, then six months between any later retests; the same policy applies to student and enlistment tests',
    source: 'https://www.officialasvab.com/applicants/faqs/' },
  faq: [
    { q: 'How many questions are on the ASVAB?',
      a: 'The CAT-ASVAB, the computer version given at a MEPS, has 135 scored questions across 10 subtests. Most subtests have 15 scored questions, while Paragraph Comprehension, Auto Information, and Shop Information have 10 each. Some test takers also see unscored tryout questions, which make the session longer.' },
    { q: 'How long does the ASVAB take?',
      a: 'On average, the computer adaptive CAT-ASVAB takes about 2 hours. The paper and pencil version, given at only a handful of Military Entrance Test sites, takes 3 to 4 hours including administrative tasks and instructions. Each subtest has its own time limit.' },
    { q: 'What is a passing score on the ASVAB?',
      a: 'There is no single passing score. Your AFQT score, reported as a percentile from 1 to 99, is used to decide whether you can enlist in the Army, Navy, Air Force, or Marine Corps, and your scores across all subtests help decide which military jobs you qualify for. Ask a recruiter for the current minimum score of the service you want to join.' },
    { q: 'Which ASVAB subtests count toward the AFQT?',
      a: 'Four subtests make up the AFQT: Arithmetic Reasoning (AR), Mathematics Knowledge (MK), Paragraph Comprehension (PC), and Word Knowledge (WK). If enlisting is your main goal, those four deserve most of your study time. The other subtests still matter for job qualification.' },
    { q: 'Can you use a calculator on the ASVAB?',
      a: 'No. You cannot use a calculator on the ASVAB, because the test measures your ability to do math without one. Practice your arithmetic and algebra by hand, using scratch paper, before test day.' },
    { q: 'How soon can you retake the ASVAB?',
      a: 'You must wait one calendar month after your initial test to retake it, and another calendar month before a second retest. After that, you must wait six calendar months between retests. The policy is the same whether your first test was a student test or an enlistment test.' },
    { q: 'How long are ASVAB scores good for?',
      a: 'Your scores may be used for enlistment for up to two years from the date of testing. Scores from the student version taken in high school are also valid for enlistment for up to two years, but scores earned in 10th grade cannot be used for enlistment.' },
    { q: 'Where do you take the ASVAB?',
      a: 'If you are enlisting, you take the ASVAB at a Military Entrance Processing Station (MEPS) by computer, or at a satellite Military Entrance Test (MET) site if you do not live near a MEPS. Many high schools also give the ASVAB through the ASVAB Career Exploration Program, which is free of charge to participating schools. A recruiter can schedule your enlistment test.' },
  ],
  officialSources: [
    { label: 'Official ASVAB FAQs', url: 'https://www.officialasvab.com/applicants/faqs/' },
    { label: 'The CAT-ASVAB', url: 'https://www.officialasvab.com/applicants/cat-asvab/' },
    { label: 'Understanding ASVAB Scores', url: 'https://www.officialasvab.com/applicants/scores/' },
    { label: 'ASVAB Retest Policy', url: 'https://www.officialasvab.com/recruiters/asvab-retest-policy/' },
    { label: 'Official ASVAB Sample Questions', url: 'https://www.officialasvab.com/applicants/sample-questions/' },
  ],
  domains: [
    { slug: 'general-science',          name: 'General Science',          number: '1.0',  weight: 11 },
    { slug: 'arithmetic-reasoning',     name: 'Arithmetic Reasoning',     number: '2.0',  weight: 11 },
    { slug: 'word-knowledge',           name: 'Word Knowledge',           number: '3.0',  weight: 11 },
    { slug: 'paragraph-comprehension',  name: 'Paragraph Comprehension',  number: '4.0',  weight: 8 },
    { slug: 'mathematics-knowledge',    name: 'Mathematics Knowledge',    number: '5.0',  weight: 11 },
    { slug: 'electronics-information',  name: 'Electronics Information',  number: '6.0',  weight: 11 },
    { slug: 'auto-information',         name: 'Auto Information',         number: '7.0',  weight: 8 },
    { slug: 'shop-information',         name: 'Shop Information',         number: '8.0',  weight: 8 },
    { slug: 'mechanical-comprehension', name: 'Mechanical Comprehension', number: '9.0',  weight: 11 },
    { slug: 'assembling-objects',       name: 'Assembling Objects',       number: '10.0', weight: 10 },
  ],
  // How to book it (build-seo.mjs, /asvab/how-to-book/). Every fact checked on the vendor's own pages listed in sources; recheck by the date in checked plus 6 months.
  booking: {
    "name": "ASVAB",
    "checked": "2026-12-19",
    "runBy": "The US Department of Defense ASVAB program. For enlistment you test through a military recruiter, at a Military Entrance Processing Station (MEPS) or a Military Entrance Test (MET) site.",
    "register": "You do not book it yourself. Find a recruiter with a service's official locator, and the recruiter sets up your test time.",
    "registerUrl": "https://www.officialasvab.com/applicants/locations/",
    "delivery": "On computer (CAT-ASVAB) at every MEPS, and on paper at most MET sites. A recruiter can also arrange the PiCAT, an unproctored online version, which you then confirm with a short proctored test.",
    "id": "Bring valid identification, or you will not be admitted to the testing room.",
    "reschedule": "Arrive on time: if you are late you are turned away and must reschedule.",
    "retake": "Wait one calendar month after your first test and again before a second retest, then six months between any later retests.",
    "steps": [
      "Find a recruiter for the service you want with its official locator and your ZIP code.",
      "The recruiter screens you and, once you qualify, schedules your ASVAB at a MEPS or MET site.",
      "Arrive on time with valid identification. Calculators are not allowed."
    ],
    "sources": [
      {
        "name": "Official ASVAB: Where to take it",
        "url": "https://www.officialasvab.com/applicants/locations/"
      },
      {
        "name": "Official ASVAB: Fact sheet",
        "url": "https://www.officialasvab.com/applicants/fact-sheet/"
      },
      {
        "name": "Official ASVAB: FAQ",
        "url": "https://www.officialasvab.com/applicants/faq/"
      },
      {
        "name": "Official ASVAB: What to expect",
        "url": "https://www.officialasvab.com/applicants/what-to-expect/"
      },
      {
        "name": "Official ASVAB: Retest policy",
        "url": "https://www.officialasvab.com/recruiters/asvab-retest-policy/"
      }
    ]
  },
};
