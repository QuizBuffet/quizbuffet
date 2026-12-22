// Sources (fetched 2026-12-22):
// 40 CFR 82.152, 82.154, 82.156, 82.157, 82.158, 82.161, appendix D to subpart F (eCFR, up to date as of 2026-12-18)
// https://www.epa.gov/section608/section-608-technician-certification-requirements (credentials do not expire;
//   open-book core cannot count toward Universal)
// https://www.epa.gov/section608/test-topics (core, Type 1, Type 2, Type 3 topics)
// https://www.epa.gov/section608/certification-programs-section-608-technicians (approved programs, remote testing)
// https://www.epa.gov/section608/regulatory-updates-section-608-refrigerant-management-regulations (2016 and 2020 rules)
// Exam facts: appendix D (25 core + 25 per type, Universal 100, closed book and proctored for Type II, III and
//   Universal, 70 percent closed-book pass, 84 percent mail-in Type I, results and card within 30 days).
// Cost, time limit and retake rules are set by each certifying organization; EPA states none, so they are left out.
export const cert = {
  slug: 'epa-608',
  name: 'EPA 608 Refrigerant Handling Certification',
  code: 'EPA 608',
  vendor: 'EPA',
  category: 'HVAC',
  aliases: ['EPA 608 certification', '608 certification', 'Universal 608', 'Section 608', 'EPA Universal'],
  tagline: 'Federal certification required to service and dispose of refrigerant-containing equipment',
  about: 'EPA Section 608 Technician Certification is required under the Clean Air Act (40 CFR Part 82, Subpart F) for anyone who could release refrigerant while servicing, repairing or disposing of stationary refrigeration and air-conditioning equipment, and to buy refrigerant for that equipment. You pass an EPA-approved test given by an EPA-approved certifying organization. Every test has a 25-question Core section plus 25 questions for each type: Type I for small appliances, Type II for high-pressure appliances, and Type III for low-pressure appliances; passing all of them earns Universal certification. QuizBuffet questions follow EPA\'s published test topics and the current eCFR text: ozone depletion and the phaseouts, the venting prohibition, the sales restriction, evacuation levels, leak repair rules, recovery techniques, safety and shipping.',
  details: '25 questions per section (Core, Type I, Type II, Type III) · Universal = all four, 100 questions · 70% to pass each closed-book section · EPA-approved certifying organizations · Does not expire',
  exam: {
    questions: '25 per section: Core plus Type I, Type II or Type III; Universal is all four (100)',
    passing: '70 percent on each closed-book section (18 of 25); 84 percent on a mail-in Type I test',
    delivery: 'EPA-approved certifying organizations; closed-book and proctored for Type II, Type III and Universal, with some programs offering remote testing',
    validity: 'Does not expire',
    source: 'https://www.epa.gov/section608/section-608-technician-certification-requirements',
  },
  officialSources: [
    { label: 'EPA: Section 608 Technician Certification Requirements', url: 'https://www.epa.gov/section608/section-608-technician-certification-requirements' },
    { label: 'EPA: Section 608 Test Topics', url: 'https://www.epa.gov/section608/test-topics' },
    { label: 'EPA: Certification Programs for Section 608 Technicians', url: 'https://www.epa.gov/section608/certification-programs-section-608-technicians' },
    { label: 'eCFR: 40 CFR Part 82, Subpart F (Recycling and Emissions Reduction)', url: 'https://www.ecfr.gov/current/title-40/chapter-I/subchapter-C/part-82/subpart-F' },
  ],
  faq: [
    { q: 'How many questions are on the EPA 608 exam?',
      a: 'Each section has 25 questions. A Type I, Type II or Type III certification takes the 25-question Core section plus the 25 questions for that type. The Universal exam covers all four sections, 100 questions, and you can take it at once or combine passing scores from the separate type tests.' },
    { q: 'What is the passing score for EPA 608 certification?',
      a: 'You need 70 percent on each closed-book section, which is 18 of 25 questions. The one exception is a Type I test taken in the mail-in format, which needs 84 percent and cannot count toward Universal.' },
    { q: 'Is the EPA 608 test open book?',
      a: 'The Type II, Type III and Universal tests are closed-book and proctored, and so is Type I when it counts toward Universal. EPA states that a Core section taken open book cannot be used for Universal certification.' },
    { q: 'Does EPA 608 certification expire?',
      a: 'No. EPA states that Section 608 technician certification credentials do not expire. Keep a copy of your card at your place of business until three years after you stop working as a technician.' },
    { q: 'What is the difference between Type I, Type II, Type III and Universal?',
      a: 'Type I covers small appliances, factory-sealed with 5 pounds of refrigerant or less. Type II covers medium-, high- and very high-pressure appliances such as split systems and rooftop units. Type III covers low-pressure appliances such as R-123 chillers. Universal covers all of them.' },
    { q: 'Who gives the EPA 608 test and issues the card?',
      a: 'EPA does not give the test or issue cards. An EPA-approved certifying organization gives the test and must send your results and wallet card within 30 days. EPA publishes the list of approved programs, and some offer remote testing.' },
    { q: 'Do I need EPA 608 certification to buy refrigerant?',
      a: 'Yes, for stationary equipment. Since January 1, 2018, only Section 608 certified technicians, or employers who show they employ one, can buy ozone-depleting and HFC refrigerants for stationary use. Small cans of car air-conditioning refrigerant are the main exception.' },
    { q: 'Do I need EPA 608 certification to work on HFC systems like R-410A?',
      a: 'Yes. Since January 1, 2018, certification has been required to service stationary systems that use HFCs and other non-exempt substitute refrigerants, under the same Section 608 types.' },
  ],
  domains: [
    { slug: 'core',     name: 'Core',                               number: '1.0', weight: 25 },
    { slug: 'type-i',   name: 'Type I (Small Appliances)',          number: '2.0', weight: 25 },
    { slug: 'type-ii',  name: 'Type II (High-Pressure Appliances)',  number: '3.0', weight: 25 },
    { slug: 'type-iii', name: 'Type III (Low-Pressure Appliances)',  number: '4.0', weight: 25 },
  ],
};
