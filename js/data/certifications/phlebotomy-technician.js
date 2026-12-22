export const cert = {
  slug: 'phlebotomy-technician',
  added: '2026-12-22',
  name: 'Certified Phlebotomy Technician (CPT)',
  seoName: 'NHA CPT Phlebotomy',
  seoDescription: 'Free NHA CPT phlebotomy practice test: 800 questions on the 2025 test plan (order of draw, patient prep, special collections, processing) with explanations. No signup.',
  code: 'CPT',
  aliases: ['Phlebotomy exam', 'NHA CPT', 'Phlebotomy certification'],
  vendor: 'NHA',
  category: 'Healthcare',
  tagline: 'Free practice for the NHA phlebotomy exam, built on the 2025 CPT test plan',
  // Facts checked 2026-12-22 on NHA pages:
  //   https://www.nhanow.com/certifications/phlebotomy-technician : two-hour exam; at your school, a PSI testing center or live remote proctoring;
  //     eligibility paths (training in last 5 years or 1 year supervised work in last 3 / 2 in last 5), 30 venipunctures and 10 capillary sticks;
  //     renew every two years with 10 CE credits and a fee; links the 2025 test plan.
  //   https://info.nhanow.com/hubfs/Test%20Plans/nha-2025-cpt-test-plan.pdf : 100 scored items, 20 pretest, 2 hours, based on a 2024 job analysis;
  //     domains Safety and Compliance 26, Patient Preparation 20, Routine Blood Collections 28, Special Collections 12, Processing 14.
  //     This replaces the 2016-job-analysis plan (25/23/30/7/15).
  //   NHA Candidate Handbook (updated 12/14/2026, linked from the cert page): scaled score 200-500, pass 390; retake after 30 days, three attempts,
  //     then 1 year wait after each further failure; full fee per retake; certification valid 2 years, 10 CE credits; reinstatement within 1 year
  //     with 15 CE credits; score report within 48 hours at PSI or LRP; government-issued photo ID; English only.
  //   The exam fee is not printed on any NHA page fetched (the handbook points to the NHA store), so `cost` is left out.
  about: 'The Certified Phlebotomy Technician (CPT) credential from the National Healthcareer Association (NHA) shows that you can collect blood and other specimens safely and accurately. The exam follows the 2025 NHA CPT test plan, based on a 2024 job analysis, with five domains: Safety and Compliance, Patient Preparation, Routine Blood Collections, Special Collections, and Processing. To sit for it you need a high school diploma or equivalent, a phlebotomy training program or supervised work experience, and documented proof of at least 30 venipunctures and 10 capillary sticks on live people. This practice bank follows that test plan with original questions on order of draw, tube additives, site selection, complications, blood cultures, newborn screening, chain of custody, centrifuging and specimen handling, and every answer choice comes with an explanation. QuizBuffet is an independent study site, not affiliated with NHA, and these are not real exam questions.',
  details: '100 scored + 20 pretest multiple-choice questions · 2 hours · Scaled score 390 of 500 to pass · Valid 2 years with 10 CE credits · Built on the 2025 NHA CPT test plan',
  exam: {
    questions: '120 (100 scored, 20 unscored pretest)',
    minutes: 120,
    passing: 'Scaled score of 390 or higher (scale 200 to 500)',
    delivery: 'Computer-based, at your school if it is an NHA test site, at a PSI testing center, or online with live remote proctoring',
    validity: '2 years; renew with 10 continuing education credits and a fee',
    prerequisites: 'High school diploma or equivalent, a phlebotomy training program in the last 5 years or 1 year of supervised work in the last 3 (or 2 in the last 5), and at least 30 venipunctures and 10 capillary sticks on live individuals',
    retake: 'Wait 30 days between attempts; after a third failed attempt, wait 1 year before each further try; full fee each time',
    source: 'https://www.nhanow.com/certifications/phlebotomy-technician',
  },
  faq: [
    { q: 'How many questions are on the NHA CPT exam?',
      a: 'The exam has 120 multiple-choice questions: 100 scored items and 20 unscored pretest items, mixed in so you cannot tell which is which. You get 2 hours to finish.' },
    { q: 'What score do you need to pass the NHA phlebotomy exam?',
      a: 'NHA reports a scaled score from 200 to 500, and you need 390 or higher to pass. Scaled scores keep the pass mark the same no matter which exam form you get. Your score report also shows whether you were above, near or below the passing standard in each domain.' },
    { q: 'What topics are on the CPT exam?',
      a: 'The 2025 test plan has five domains: Safety and Compliance (26 items), Patient Preparation (20), Routine Blood Collections (28), Special Collections (12) and Processing (14). Core knowledge such as blood components, ABO and Rh groups, vascular anatomy, hemostasis and pre-analytical errors can show up in any domain.' },
    { q: 'Who can take the NHA CPT exam?',
      a: 'You need a high school diploma or equivalent (or expect one within 18 months for a provisional certification), plus either a phlebotomy training program completed in the last 5 years or supervised work experience (1 year in the last 3 years, or 2 years in the last 5). You must also document at least 30 venipunctures and 10 capillary or finger sticks on live individuals.' },
    { q: 'Can I take the NHA phlebotomy exam online?',
      a: 'Yes. You can test at your school if it is an NHA test site, at a PSI testing center, or online with live remote proctoring from home. Results from PSI or remote proctoring are posted to your NHA account within 48 hours.' },
    { q: 'What happens if I fail the CPT exam?',
      a: 'You can retake it after a 30-day wait and must pay the full exam price each time. You get three attempts with at least 30 days between them; after a third failure you wait one year before each further attempt. Use the domain feedback on your score report to focus your study.' },
    { q: 'How long is NHA phlebotomy certification good for?',
      a: 'The CPT is valid for 2 years. To renew, complete 10 continuing education credits and pay the recertification fee before it expires. If it lapses, you can reinstate within 1 year with 15 CE credits; after that you must retake the exam.' },
    { q: 'What order of draw is on the CPT exam?',
      a: 'Phlebotomy follows the CLSI order of draw: blood cultures first, then light blue citrate, then serum tubes (red, gold or red and gray), then green heparin, then lavender EDTA, and last gray fluoride or oxalate. Capillary collections use a different order, with EDTA microtubes before other additives and serum last.' },
  ],
  guide: {
    whyItMatters: 'Many employers ask for a national phlebotomy certification, and a few states license phlebotomists. The NHA CPT is accredited by the National Commission for Certifying Agencies (NCCA), so passing it gives you a credential employers can check through NHA\'s online verification tool.',
    whoShouldTake: 'This practice bank is for phlebotomy students and working phlebotomists preparing for the NHA CPT exam, and for instructors who want ready-made review questions mapped to the 2025 test plan tasks.',
    examStructure: 'You get 120 multiple-choice questions in 2 hours, of which 100 are scored. The pass mark is a scaled score of 390 on a 200 to 500 scale. Routine Blood Collections and Safety and Compliance together make up more than half of the scored items.',
    studyPlan: 'A practical four-step plan for the CPT exam:',
    studyPlanSteps: [
      'Download the free 2025 CPT test plan from NHA and read every task code.',
      'Learn the order of draw, tube additives, inversion counts and which tests go in each tube until you can recite them.',
      'Drill complications and patient safety: hematoma, syncope, nerve pain, petechiae, and when to stop the draw.',
      'Finish with special collections and processing: blood cultures, newborn screening cards, chain of custody, and which specimens go on ice, at body temperature or away from light.',
    ],
    career: 'Certified phlebotomists work in hospitals, clinics, reference laboratories, blood donation centers and mobile draw services. Keep your CPT active with 10 CE credits every two years; many phlebotomists later move into medical assisting, laboratory or nursing careers.',
    pitfalls: 'Three common mistakes: (1) Mixing up the venipuncture and capillary orders of draw. (2) Forgetting that patient identification uses two identifiers asked as open questions, never a room number. (3) Choosing an answer outside a phlebotomist\'s scope, such as explaining results to the patient.',
  },
  officialSources: [
    { label: 'NHA: Phlebotomy Technician certification (CPT)', url: 'https://www.nhanow.com/certifications/phlebotomy-technician' },
    { label: 'NHA 2025 CPT Test Plan (PDF)', url: 'https://info.nhanow.com/hubfs/Test%20Plans/nha-2025-cpt-test-plan.pdf' },
    { label: 'NHA Candidate Handbook (PDF)', url: 'https://www.nhanow.com/docs/default-source/test-plans/candidate_handbook.pdf?sfvrsn=523d64d7_43' },
  ],
  affiliates: [
    { provider: 'amazon', label: 'Shop Phlebotomy Exam Study Guides on Amazon', url: 'https://www.amazon.com/s?k=phlebotomy+exam+study+guide&tag=0003aa-20' },
  ],
  domains: [
    { slug: 'safety-and-compliance',     name: 'Safety and Compliance',     number: '1.0', weight: 26 },
    { slug: 'patient-preparation',       name: 'Patient Preparation',       number: '2.0', weight: 20 },
    { slug: 'routine-blood-collections', name: 'Routine Blood Collections', number: '3.0', weight: 28 },
    { slug: 'special-collections',       name: 'Special Collections',       number: '4.0', weight: 12 },
    { slug: 'processing',                name: 'Processing',                number: '5.0', weight: 14 },
  ],
};
