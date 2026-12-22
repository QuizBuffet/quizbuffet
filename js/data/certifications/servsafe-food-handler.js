// Sources (checked 2026-12-22):
// ServSafe Food Handler Program Handbook (NRAEF, v.1609, 2020; www.servsafe.com/foodhandler, Instructor Tools):
//   five course topic areas (Basic Food Safety; Personal Hygiene; Cross-Contamination & Allergens; Time and Temperature
//   Control; Cleaning and Sanitation), no official prerequisite, no time limit ("most examinees should finish within
//   40 minutes"), online scores right after the assessment, print scores within four business days, retest allowed,
//   certificates expire three years after the pass date (local rules can require more often).
// https://servsafe.com/ss/foodhandler/FHOverview.aspx: 40-question, non-proctored test, no time limit, at least 75%
//   to pass (some jurisdictions vary; California print guide 70%), three attempts per course purchase, English and
//   Spanish, print assessment given by an instructor.
// https://www.servsafe.com/ServSafe-Food-Handler: no official prerequisite; online assessment needs no proctor;
//   classroom/print assessment must be given by an instructor.
// https://knowledgecenter.servsafe.com/kb/guide/en/what-are-the-passing-scores-for-servsafe-exams-pMDPFCkc4X/Steps/4013711:
//   Food Handler Assessment 75%; scores, time limits and question counts may vary by jurisdiction.
// https://knowledgecenter.servsafe.com/kb/guide/en/how-long-are-servsafe-certificates-valid-for-HbTjgMIWfT/Steps/4013702:
//   Food Handler certificate valid 3 years (may vary by state).
// Price: no official ServSafe page fetched today states it (the product page did not render), so cost is left out.
// No booking field: the assessment is bought and taken online on your own schedule or given by an instructor; there
//   is no registration or test-center booking to describe, and the fee is not on an official page we could read.
// Food safety content follows the FDA Food Code 2022 (https://www.fda.gov/food/fda-food-code/food-code-2022).
// Domain weights are the bank's own share; ServSafe publishes no Food Handler blueprint weights (bankWeights).
export const cert = {
  slug: 'servsafe-food-handler',
  lang: 'en',
  country: 'US',
  name: 'ServSafe Food Handler',
  code: 'ServSafe FH',
  vendor: 'National Restaurant Association',
  category: 'Food Service',
  bankWeights: true,
  aliases: ['food handler card', 'food handlers test', 'ServSafe food handler test', 'food handler test', 'ServSafe food handlers'],
  tagline: 'Entry-level food safety certificate for restaurant and food service workers',
  about: 'The ServSafe Food Handler Assessment is the 40-question test that ends the ServSafe Food Handler course from the National Restaurant Association. It checks the basic food safety that front-line workers use every shift: how food makes people sick, personal hygiene and handwashing, cross-contamination and the nine major food allergens, time and temperature control, and cleaning and sanitizing. Many states, counties and employers ask food workers to hold a food handler certificate, and the rules differ by place. QuizBuffet is an independent practice test. It is not affiliated with, endorsed by, or sponsored by the National Restaurant Association or ServSafe. Our questions are original and written in plain, short sentences, with every temperature and time checked against the FDA Food Code 2022.',
  details: '40 questions · 75% to pass (30 of 40; some jurisdictions differ) · No time limit · Online without a proctor, or on paper with an instructor · English and Spanish · Certificate valid 3 years',
  exam: {
    questions: 40,
    passing: 'At least 75% (30 of 40); some jurisdictions set a different score, for example 70% on the California print version',
    delivery: 'Online on your own with no proctor, or on paper given by an instructor; English and Spanish',
    validity: '3 years from the date you pass (your state, county or employer may require renewal sooner)',
    prerequisites: 'None',
    retake: 'Three attempts to pass with each course purchase; after that you buy another course to try again',
    source: 'https://servsafe.com/ss/foodhandler/FHOverview.aspx',
  },
  officialSources: [
    { label: 'ServSafe: Food Handler program overview', url: 'https://servsafe.com/ss/foodhandler/FHOverview.aspx' },
    { label: 'ServSafe: Food Handler', url: 'https://www.servsafe.com/ServSafe-Food-Handler' },
    { label: 'ServSafe Knowledge Center: passing scores for ServSafe exams', url: 'https://knowledgecenter.servsafe.com/kb/guide/en/what-are-the-passing-scores-for-servsafe-exams-pMDPFCkc4X/Steps/4013711' },
    { label: 'ServSafe Knowledge Center: how long ServSafe certificates are valid', url: 'https://knowledgecenter.servsafe.com/kb/guide/en/how-long-are-servsafe-certificates-valid-for-HbTjgMIWfT/Steps/4013702' },
    { label: 'FDA: Food Code 2022', url: 'https://www.fda.gov/food/fda-food-code/food-code-2022' },
  ],
  faq: [
    { q: 'How many questions are on the ServSafe Food Handler test?',
      a: 'The ServSafe Food Handler Assessment has 40 questions. ServSafe notes that the number of questions and other rules can vary by jurisdiction, so check the version your state or county uses.' },
    { q: 'What score do you need to pass the ServSafe Food Handler test?',
      a: 'You need at least 75%, which is 30 of 40 questions. Some jurisdictions set a different passing score; for example, the California print version needs 70%.' },
    { q: 'Is the ServSafe Food Handler test timed?',
      a: 'No. There is no time limit. The ServSafe instructor handbook says most people finish within 40 minutes.' },
    { q: 'Can I take the ServSafe Food Handler test online?',
      a: 'Yes. The online assessment does not need a proctor, so you can take it on your own. The paper (print) version must be given by an instructor. Both come in English and Spanish.' },
    { q: 'How long is a ServSafe Food Handler certificate good for?',
      a: 'ServSafe says the Food Handler certificate is valid for 3 years from the day you pass. Your state, county or employer may ask you to renew sooner, so follow their rules.' },
    { q: 'What happens if I fail the ServSafe Food Handler test?',
      a: 'You can try again. Each course purchase gives you three attempts to pass the assessment. After three tries, you buy another course to take it again.' },
    { q: 'What topics are on the ServSafe Food Handler test?',
      a: 'The course covers basic food safety, personal hygiene, cross-contamination and allergens, time and temperature control, and cleaning and sanitation. This practice test has one section for each of those five areas.' },
    { q: 'Is the ServSafe Food Handler the same as ServSafe Manager?',
      a: 'No. Food Handler is the entry-level certificate for front-line workers. ServSafe Food Protection Manager is a separate, higher-level exam for managers and people in charge, with its own rules and passing score.' },
  ],
  domains: [
    { slug: 'basic-food-safety', name: 'Basic Food Safety', number: '1.0', weight: 20 },
    { slug: 'personal-hygiene', name: 'Personal Hygiene', number: '2.0', weight: 20 },
    { slug: 'cross-contamination-and-allergens', name: 'Cross-Contamination and Allergens', number: '3.0', weight: 20 },
    { slug: 'time-and-temperature-control', name: 'Time and Temperature Control', number: '4.0', weight: 20 },
    { slug: 'cleaning-and-sanitation', name: 'Cleaning and Sanitation', number: '5.0', weight: 20 },
  ],
};
