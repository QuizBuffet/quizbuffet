export const cert = {
  slug: 'new-york-cdl',
  added: '2026-12-22',
  name: 'New York CDL',
  seoName: 'New York CDL Permit Test',
  seoTitle: 'New York CDL Permit Test {year}: Free Practice Test',
  seoH1: 'New York CDL Permit Test: Free Practice Test for the Commercial Learner Permit',
  seoDescription: 'Free New York CDL practice test for the commercial learner permit knowledge tests, from the official NY Commercial Driver\'s Manual (CDL-10), with answer explanations. No account. Not affiliated with NYS DMV.',
  seoIntro: 'Free practice for the New York State commercial learner permit (CLP) knowledge tests, built from the official New York State Commercial Driver\'s Manual (CDL-10) and checked against current dmv.ny.gov CDL pages. Questions are split into 12 manual topics, from New York licensing rules and disqualifications to driving safely, cargo, passengers, air brakes, combination vehicles, doubles and triples, tank vehicles, hazardous materials, school buses, and the skills test, with an explanation for every answer. Instant feedback, no account.',
  code: 'NY CDL',
  group: 'cdl',
  aliases: ['NY CDL', 'New York CDL test', 'NY CDL permit test', 'New York CDL permit test', 'CDL-10', 'NYS CDL', 'New York commercial driver license'],
  vendor: 'New York State Department of Motor Vehicles',
  category: 'Transportation',
  country: 'US',
  bankWeights: true,
  tagline: 'Practice for the New York CDL permit knowledge tests, based on the state\'s free Commercial Driver\'s Manual',
  // Facts checked 2026-12-22 on dmv.ny.gov:
  // Commercial Driver's Manual CDL-10 (12/26): https://dmv.ny.gov/driver-license/commercial-drivers/new-york-state-commercial-drivers-manual
  //   Section 1: 1.3.3 age 18, under 21 intrastate only, no HazMat, no school bus; 1.3.8 CLP needs a NYS license, apply in person,
  //   80% on each knowledge test; 1.3.10 14-day wait from the CLP to the skills test, 50 or fewer points deducted, no minimum wait
  //   to retake (one test a day, fee paid again); 1.4.1 multiple choice with three choices, 80% to pass, unlimited retakes at the
  //   office's discretion, which sections to study for each test; 1.6 disqualifications (.04 BAC, serious violations).
  //   Section 9: HazMat endorsement needs age 21; CDL valid 8 years, HazMat endorsement 5 years.
  // Get a CDL: https://dmv.ny.gov/driver-license/commercial-drivers/get-a-commercial-driver-license-cdl
  //   ($10 application fee covers written tests taken at the same time, $5 for a later test, $40 road test fee,
  //   tests in English, Spanish, Chinese, Russian; HazMat test English only; permit tests only at DMV offices)
  // ELDT: https://dmv.ny.gov/driver-license/commercial-drivers/entry-level-driver-training
  // Endorsements: https://dmv.ny.gov/driver-license/commercial-drivers/cdl-endorsements (S test 20 questions, 16 to pass)
  // The manual does not state how many questions the general knowledge test has, so exam.questions is left out.
  about: 'The New York CDL permit tests are the knowledge tests you pass at a DMV office to get a commercial learner permit (CLP), the first step toward a New York commercial driver license (CDL) in Class A, B, or C. Every applicant takes the General (Core) Knowledge test, and you add the Air Brakes, Combination Vehicles, Doubles/Triples, Tank Vehicles, Hazardous Materials, Passenger, and School Bus tests that match the vehicle and endorsements you need. All questions are multiple choice, and you need 80% on each test. This practice bank is written from the New York State Commercial Driver\'s Manual (CDL-10), checked against current dmv.ny.gov pages, and split into 12 topics that follow the manual: New York licensing, tests, and disqualifications; inspection, vehicle control, seeing, and space; distractions, conditions, crossings, and emergencies; transporting cargo; transporting passengers; air brakes; combination vehicles; doubles and triples; tank vehicles; hazardous materials; school buses; and the pre-trip inspection, basic control, and road test. Each practice question comes with an explanation for every answer choice. The weights shown are our own share of questions per topic, because the DMV does not publish a weighting. QuizBuffet is an independent study site. It is not affiliated with, endorsed by, or connected to the New York State Department of Motor Vehicles, and these are original practice questions, not real test questions. Always confirm current rules, fees, and procedures at dmv.ny.gov.',
  details: 'Commercial learner permit (CLP) knowledge tests · Multiple choice · 80% to pass each test · Based on the New York State Commercial Driver\'s Manual (CDL-10) · Classes A, B, and C plus endorsements · Minimum age 18 (21 for interstate, HazMat, and school bus)',
  exam: { passing: '80% on each knowledge test',
    cost: '$10 application fee covers every written test taken at that visit ($5 for a test taken later); $40 road test fee',
    delivery: 'In person at a DMV office only; written tests in English, Spanish, Chinese, or Russian (the HazMat test in English only)',
    prerequisites: 'A valid New York State driver license (Class D, E, or non-CDL C); age 18 (under 21: New York only, no HazMat, no school bus); proof of residence; self-certification of your type of driving and a USDOT medical certificate if it requires one',
    retake: 'No limit on knowledge test retakes, at the DMV office\'s discretion; the skills test can be retaken on the next available date, one test a day, after paying the fee again',
    source: 'https://dmv.ny.gov/driver-license/commercial-drivers/get-a-commercial-driver-license-cdl' },
  faq: [
    { q: 'What score do you need to pass the New York CDL permit test?',
      a: 'You need 80% on each commercial knowledge test. The questions are multiple choice, and the manual says each one has three choices. The School Bus endorsement test, for example, has 20 questions and you must answer 16 correctly.' },
    { q: 'Which CDL knowledge tests do you take in New York?',
      a: 'Everyone takes the General (Core) Knowledge test, which covers Sections 1, 2, 3, 11, 12, and 13 of the manual. Then you add the tests your vehicle needs: Air Brakes (Section 5) if it has air or air-over-hydraulic brakes, Combination Vehicles (Sections 5 and 6) for Class A, and the endorsement tests for doubles and triples, tank vehicles, hazardous materials, passengers, and school buses.' },
    { q: 'How much does the New York CDL permit test cost?',
      a: 'The DMV charges a $10 application fee, which covers all the written tests you take at that visit. A required test you take later costs $5. The road (skills) test fee is $40, and you must pay it before you can schedule the road test.' },
    { q: 'How old do you have to be to get a CDL in New York?',
      a: 'You must be at least 18 for Class A, B, or C. If you are under 21, you may drive a commercial vehicle only within New York State, and you cannot carry hazardous materials or drive a school bus. The HazMat endorsement requires age 21.' },
    { q: 'How long do you have to wait after getting your CLP to take the CDL road test?',
      a: 'At least 14 days from the date your commercial learner permit was issued. You must also finish Entry-Level Driver Training from a provider on the FMCSA Training Provider Registry before the skills test if you are getting a Class A or B CDL, or a P or S endorsement, for the first time.' },
    { q: 'What languages is the New York CDL test given in?',
      a: 'The written tests for Class A, B, and C and the endorsements are given in English, Spanish, Chinese, and Russian. The Hazardous Materials endorsement test is given in English only. The manual itself is also published in those four languages.' },
    { q: 'What can you do with a New York commercial learner permit?',
      a: 'You may drive a vehicle that matches your permit\'s class and endorsements only with a CDL holder of the same or higher class, with the right endorsements, beside you at all times, and with your New York license. You may not carry any load that needs hazardous materials placards. A CLP with a P or S endorsement carries a no-passengers restriction.' },
    { q: 'Is there a free New York CDL practice test?',
      a: 'Yes. Every practice question on QuizBuffet is free, with instant feedback and an explanation for each answer, no account or email required. The New York State Commercial Driver\'s Manual (CDL-10) is also free on dmv.ny.gov, and every topic in this bank comes from it.' },
  ],
  guide: {
    title: 'The New York CDL Permit Test Guide',
    subtitle: 'What to know about the commercial learner permit knowledge tests before you go to the DMV',
    whyItMatters: 'In New York you cannot practice in a commercial vehicle on public roads without a commercial learner permit, and the permit requires passing the General Knowledge test plus every test for your vehicle type and endorsements. Passing also starts the 14 days you must hold the permit before the skills test.',
    whoShouldTake: 'This practice bank is for New Yorkers applying for a Class A, B, or C commercial learner permit, adding an endorsement such as Passenger, School Bus, Tank, Doubles/Triples, or Hazardous Materials, or upgrading to a higher class, plus the trainers and employers who help them study. It follows the New York manual, so it includes the state\'s own licensing, Article 19-A, and school bus rules.',
    examStructure: 'Each knowledge test is multiple choice and needs 80% to pass. Everyone takes the General Knowledge test from Sections 1, 2, 3, 11, 12, and 13 of the manual; the Air Brakes, Combination Vehicles, Doubles/Triples, Tank Vehicles, Hazardous Materials, Passenger, and School Bus tests come from their own sections. The tests are taken in person at a DMV office, in English, Spanish, Chinese, or Russian, with the HazMat test in English only.',
    studyPlan: 'A practical four-step plan for the CDL permit tests:',
    studyPlanSteps: [
      'Read Section 1 of the New York State Commercial Driver\'s Manual (CDL-10) first, then the sections the manual lists for each test you need.',
      'Work through the practice quizzes one topic at a time, starting with the General Knowledge topics (licensing, driving safely, cargo, and the skills test sections).',
      'Add the topics for your vehicle and endorsements: Air Brakes for most trucks and buses, Combination Vehicles for Class A, and the Passenger, School Bus, Tank, Doubles/Triples, or HazMat topics as needed.',
      'Memorize the numbers: air pressure and leakage limits, following distance seconds, 80% passing, the .04 BAC limit, disqualification periods, and the 14-day wait before the skills test.',
    ],
    career: 'Passing the knowledge tests earns you a commercial learner permit. After at least 14 days, and after any required Entry-Level Driver Training, you take the skills test (pre-trip inspection, basic vehicle control, and on-road driving) in a vehicle that matches the class you want, with 50 or fewer points deducted to pass. Then the DMV amends your license to a CDL.',
    pitfalls: 'Three common mistakes: (1) Skipping the Air Brakes test. The manual says you must take it if your vehicle has air brakes, including air-over-hydraulic brakes, and a skills test in a vehicle without full air brakes puts an L or Z restriction on your license. (2) Studying only the General Knowledge sections when your vehicle needs endorsement tests, each of which needs its own 80%. (3) Forgetting New York\'s own rules, such as the under-21 limits, Article 19-A for bus drivers, and the CLP rule that you may not carry placarded hazardous materials even with a qualified supervisor.',
  },
  officialSources: [
    { label: 'New York State Commercial Driver\'s Manual CDL-10 (NYS DMV)', url: 'https://dmv.ny.gov/driver-license/commercial-drivers/new-york-state-commercial-drivers-manual' },
    { label: 'Get a Commercial Driver License (NYS DMV)', url: 'https://dmv.ny.gov/driver-license/commercial-drivers/get-a-commercial-driver-license-cdl' },
    { label: 'Entry-Level Driver Training (NYS DMV)', url: 'https://dmv.ny.gov/driver-license/commercial-drivers/entry-level-driver-training' },
    { label: 'CDL endorsements (NYS DMV)', url: 'https://dmv.ny.gov/driver-license/commercial-drivers/cdl-endorsements' },
    { label: 'CDL restrictions (NYS DMV)', url: 'https://dmv.ny.gov/driver-license/commercial-drivers/cdl-restrictions' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Shop CDL Test Study Guides on Amazon', url: 'https://www.amazon.com/s?k=cdl+test+study+guide&tag=0003aa-20' },
  ],
  domains: [
    { slug: 'licensing-tests-and-disqualifications',  name: 'New York CDL Licensing, Tests, and Disqualifications', number: '1.0',  weight: 9 },
    { slug: 'inspection-control-seeing-and-space',    name: 'Inspection, Vehicle Control, Seeing, and Space',       number: '2.0',  weight: 14 },
    { slug: 'hazards-conditions-and-emergencies',     name: 'Distractions, Conditions, Crossings, and Emergencies', number: '3.0',  weight: 14 },
    { slug: 'transporting-cargo-safely',              name: 'Transporting Cargo Safely',                            number: '4.0',  weight: 7 },
    { slug: 'transporting-passengers',                name: 'Transporting Passengers',                              number: '5.0',  weight: 7 },
    { slug: 'air-brakes',                             name: 'Air Brakes',                                           number: '6.0',  weight: 10 },
    { slug: 'combination-vehicles',                   name: 'Combination Vehicles',                                 number: '7.0',  weight: 7 },
    { slug: 'doubles-and-triples',                    name: 'Doubles and Triples',                                  number: '8.0',  weight: 5 },
    { slug: 'tank-vehicles',                          name: 'Tank Vehicles',                                        number: '9.0',  weight: 5 },
    { slug: 'hazardous-materials',                    name: 'Hazardous Materials',                                  number: '10.0', weight: 10 },
    { slug: 'school-buses',                           name: 'School Buses',                                         number: '11.0', weight: 7 },
    { slug: 'pre-trip-inspection-and-skills-tests',   name: 'Pre-Trip Inspection, Basic Control, and Road Test',    number: '12.0', weight: 5 },
  ],
};
