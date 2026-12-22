export const cert = {
  slug: 'cna',
  added: '2026-12-22',
  name: 'Certified Nursing Assistant (CNA)',
  seoName: 'CNA',
  seoTitle: 'CNA Practice Test {year}: Free Nurse Aide Exam Questions',
  seoDescription: 'Free CNA practice test for the state nurse aide written exam, built on the 2024 NNAAP content outline, with an explanation for every answer. No signup.',
  code: 'CNA',
  aliases: ['CNA practice test', 'nurse aide test', 'NNAAP', 'CNA state exam', 'nursing assistant test', 'CNA exam'],
  vendor: 'State Boards',
  category: 'Healthcare',
  tagline: 'Free practice for the nurse aide state competency exam, built on the 2024 NNAAP written outline',
  // Facts checked 2026-12-22:
  // Credentia Candidate Handbook, Georgia Nurse Aide NNAAP (dated December 22, 2026; linked from https://credentia.com/test-takers/ga/):
  //   p.6 two parts (written or oral, and skills), 70 written multiple-choice questions in English; oral = 60 multiple-choice + 10 reading comprehension (word recognition)
  //   p.28 2024 content outline effective October 2024, 70 items of which 10 are pretest (non-scored); exam now developed by Credentia Nurse Aide LLC
  //   p.29 domain weights (ADL 22, Basic Nursing Skills 35, Self Care/Independence 7, Emotional and Mental Health 8, Spiritual and Cultural 2,
  //        Communication 7, Client Rights 8, Legal and Ethical 5, Member of the Health Care Team 6)
  //   p.42-43 skills: 5 skills (hand hygiene always, 4 random, one a measurement), 30 minutes, must pass all 5; Critical Element Steps
  //   p.66 score reports are Pass or Fail only; p.18 written/oral can be taken online with a live remote proctor
  //   The handbook gives no time limit for the written exam, so `minutes` is left out.
  // Federal rules (eCFR, fetched 2026-12-22): 42 CFR 483.152 (75 clock hours, 16 supervised practical, 16 before resident contact),
  //   483.35(d) (4-month limit, registry verification, 24-month lapse), 483.95(g) (12 hours in-service a year).
  // Credentia Candidate Handbook help page (owner copy, 2026-12-22) lists NNAAP handbooks for AL, AK, CA, CO, DC, GA, IA, MD, NC, PA, RI, SC, TN, VA, WA plus DoDEA, Guam, N. Mariana Islands, US Virgin Islands.
  // NCSBN no longer develops or owns NNAAP content; questions go to Credentia: https://www.ncsbn.org/exams/nnaap-and-mace.page
  about: 'A Certified Nursing Assistant (CNA), also called a nurse aide, helps residents and patients with daily care under the supervision of a nurse. Federal OBRA rules require nurse aides in nursing homes to complete an approved training program and pass a state competency exam before they are listed on the state nurse aide registry. The exam has two parts: a written (or oral) multiple-choice test and a hands-on skills evaluation. Most states use the National Nurse Aide Assessment Program (NNAAP), now developed and delivered by Credentia; other states use Prometric or their own exam. This practice bank follows the 2024 NNAAP written content outline, effective October 2024, and its nine areas: Activities of Daily Living, Basic Nursing Skills, Self Care and Independence, Emotional and Mental Health Needs, Spiritual and Cultural Needs, Communication, Client Rights, Legal and Ethical Behavior, and Member of the Health Care Team. Questions use national nurse-aide knowledge that applies in every state and come with an explanation for every answer choice. QuizBuffet is an independent study site, not affiliated with Credentia, NCSBN, Prometric, or any state board, and these are original practice questions, not real exam questions. Check your own state\'s candidate handbook for fees, attempts, and rules.',
  details: 'State competency exam (NNAAP by Credentia in 14 states and DC; other states use Prometric, another vendor or their own) · Written: 70 multiple-choice questions, 10 of them unscored pretest items · Oral option available · Skills: 5 hands-on skills, including hand hygiene · Built on the 2024 NNAAP written content outline',
  exam: {
    questions: 70,
    passing: 'Pass or fail only (NNAAP reports no numeric score). You must pass both the written (or oral) exam and the skills evaluation, where all 5 skills must be satisfactory',
    delivery: 'NNAAP written or oral exam online with a live remote proctor or at a test center; skills evaluation in person with a Nurse Aide Evaluator. Format and vendor depend on your state',
    validity: 'Listed on your state nurse aide registry. Under federal rules you need new training or a new competency evaluation after 24 consecutive months without paid nursing-related work; renewal steps are set by each state',
    prerequisites: 'Usually completion of a state-approved nurse aide training program (federal minimum 75 clock hours, including 16 hours of supervised practical training); other eligibility routes vary by state',
    retake: 'Set by each state. In Georgia (NNAAP), for example, you get three attempts at each part, and failing a part three times means retraining',
    source: 'https://credentia.com/test-takers/ga/',
  },
  faq: [
    { q: 'How many questions are on the CNA written exam?',
      a: 'On the NNAAP, which Credentia gives in 14 states and DC, the written exam has 70 multiple-choice questions, and 10 of them are unscored pretest items, so 60 count toward your result. The oral version has 60 multiple-choice questions plus 10 reading comprehension (word recognition) questions. States that use Prometric or their own exam can differ, so check your state\'s candidate handbook.' },
    { q: 'What is on the CNA skills test?',
      a: 'On the NNAAP skills evaluation you perform 5 skills in front of a Nurse Aide Evaluator. Hand hygiene is always one of them, and the other 4 are picked at random from the skills list, with one of them a measurement such as blood pressure, pulse, respirations, urine output, or weight. You have 30 minutes and must pass all 5 skills. Some steps are Critical Element Steps, and missing one fails that skill.' },
    { q: 'What score do you need to pass the CNA exam?',
      a: 'NNAAP score reports show Pass or Fail only, with no numeric score, and you must pass both the written (or oral) exam and the skills evaluation to be listed on the registry. If you fail, the score report shows which part, or which skills, to retake.' },
    { q: 'What topics are on the CNA written test?',
      a: 'The 2024 NNAAP outline covers physical care skills (Activities of Daily Living 22%, Basic Nursing Skills 35%, Self Care and Independence 7%), psychosocial care skills (Emotional and Mental Health Needs 8%, Spiritual and Cultural Needs 2%), and the role of the nurse aide (Communication 7%, Client Rights 8%, Legal and Ethical Behavior 5%, Member of the Health Care Team 6%).' },
    { q: 'Can you take the CNA exam online?',
      a: 'In NNAAP states that offer it, the written or oral exam can be taken online with a live proctor watching through your webcam, on a desktop or laptop in a private room. The skills evaluation is always in person, because you must perform the skills on a person playing the client.' },
    { q: 'How long is CNA training?',
      a: 'Federal rules require at least 75 clock hours of training, including at least 16 hours of supervised practical training and at least 16 hours of training before you have any direct contact with residents. Many states require more hours, so check your state\'s program rules.' },
    { q: 'Do you have to renew a CNA certification?',
      a: 'Yes, in practice. Under federal rules, if you go 24 consecutive months without doing paid nursing or nursing-related work, you must complete a new training and competency evaluation or a new competency evaluation. Each state sets its own renewal steps, and nursing homes must also give you at least 12 hours of in-service education a year.' },
    { q: 'Is this CNA practice test free?',
      a: 'Yes. Every question is free, with no account or email, and each one explains why the best answer is right and why the others are not. The bank follows the 2024 NNAAP written outline and sticks to national nurse-aide knowledge, so it fits students in every state.' },
  ],
  guide: {
    whyItMatters: 'Federal OBRA rules let a nursing home use someone as a nurse aide for no more than 4 months unless that person has passed a state-approved training and competency evaluation, and the facility must check the state nurse aide registry before you start. Passing the state exam is what puts you on that registry.',
    whoShouldTake: 'This practice bank is for nurse aide students in any US state who are preparing for the written (or oral) part of their state competency exam, and for instructors who want ready-made review questions. It fits NNAAP states most closely, and the nurse-aide knowledge it tests is the same in Prometric and state-run exams.',
    examStructure: 'On the NNAAP, the written exam has 70 multiple-choice questions (10 unscored), and an oral version is available for candidates who have trouble reading English. The skills evaluation has 5 skills in 30 minutes, always including hand hygiene and one measurement. Results are reported as Pass or Fail, and you must pass both parts.',
    studyPlan: 'A practical four-step plan for the CNA exam:',
    studyPlanSteps: [
      'Download your state\'s candidate handbook and read the content outline and skills list.',
      'Start with Basic Nursing Skills and Activities of Daily Living, which together make up more than half of the written exam.',
      'Learn normal adult vital sign ranges and the steps every skill shares: identify yourself and the resident, privacy, hand hygiene, safety, and the call light within reach.',
      'Review Client Rights, Communication, and Legal and Ethical Behavior: these questions ask what the aide should do, and the answer stays within the aide\'s role.',
    ],
    career: 'Passing both parts lists you on your state nurse aide registry, which lets you work as a nurse aide in nursing homes, hospitals, home health, and assisted living. Many CNAs later train as LPNs or RNs. Keep your listing active by working in paid nursing-related jobs and completing your yearly in-service hours.',
    pitfalls: 'Three common mistakes: (1) Picking actions outside the aide\'s role, such as giving medication or changing an oxygen setting; the right answer is usually to observe and report to the nurse. (2) Forgetting the person: residents have the right to refuse care, to privacy, and to make choices. (3) Skipping safety steps that run through every skill, such as locking wheels, using a gait belt, and leaving the bed low with the call light in reach.',
  },
  officialSources: [
    { label: 'Credentia: Georgia Nurse Aide (NNAAP) candidate handbook and skills list', url: 'https://credentia.com/test-takers/ga/' },
    { label: 'NCSBN: NNAAP and MACE', url: 'https://www.ncsbn.org/exams/nnaap-and-mace.page' },
    { label: 'eCFR 42 CFR 483.152: nurse aide training program requirements', url: 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-483/subpart-D/section-483.152' },
    { label: 'eCFR 42 CFR 483.35: nursing services and nurse aide competency', url: 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-483/subpart-B/section-483.35' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Shop CNA Exam Study Guides on Amazon', url: 'https://www.amazon.com/s?k=cna+exam+study+guide&tag=0003aa-20' },
  ],
  domains: [
    { slug: 'activities-of-daily-living',        name: 'Activities of Daily Living',        number: '1.0', weight: 22 },
    { slug: 'basic-nursing-skills',              name: 'Basic Nursing Skills',              number: '2.0', weight: 35 },
    { slug: 'self-care-and-independence',        name: 'Self Care and Independence',        number: '3.0', weight: 7 },
    { slug: 'emotional-and-mental-health-needs', name: 'Emotional and Mental Health Needs', number: '4.0', weight: 8 },
    { slug: 'spiritual-and-cultural-needs',      name: 'Spiritual and Cultural Needs',      number: '5.0', weight: 2 },
    { slug: 'communication',                     name: 'Communication',                     number: '6.0', weight: 7 },
    { slug: 'client-rights',                     name: 'Client Rights',                     number: '7.0', weight: 8 },
    { slug: 'legal-and-ethical-behavior',        name: 'Legal and Ethical Behavior',        number: '8.0', weight: 5 },
    { slug: 'member-of-the-health-care-team',    name: 'Member of the Health Care Team',    number: '9.0', weight: 6 },
  ],
};
