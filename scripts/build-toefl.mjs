// Generates the TOEFL section's two static pages, called from build-seo.mjs with its helpers:
//   toefl/index.html                 landing page with real, crawlable content and a FAQ
//   toefl/practice-test/index.html   short intro plus the #toefl-app mount for js/toefl/
// Both go through buildStaticPageHtml, so they carry buildConsentGtagBlock() verbatim, the
// send_page_view:false config, and the data-coming-soon static mode (#seo-static never hidden).
// eagerJs:false keeps classList.add('js') out of the head (CLAUDE.md #seo-static rule); the test
// page's initToeflTest adds it after its first real write to #toefl-app.
import fs from 'node:fs';
import path from 'node:path';

const TM = 'TOEFL and TOEFL iBT are registered trademarks of ETS. This practice test is not affiliated with or endorsed by ETS.';

const SECTIONS = [
  ['Reading', '50', '30 minutes', 'Complete the Words (30 gaps in 3 short passages), Read in Daily Life (10 questions on emails, notices, and posts), Read an Academic Passage (10 questions on 2 passages)'],
  ['Listening', '47', '29 minutes', 'Listen and Choose a Response (17), Listen to a Conversation (10), Listen to an Announcement (8), Listen to an Academic Talk (12)'],
  ['Writing', '12', '23 minutes', 'Build a Sentence (10), Write an Email (7 minutes), Write for an Academic Discussion (10 minutes)'],
  ['Speaking', '11', '8 minutes', 'Listen and Repeat (7 sentences), Take an Interview (4 questions, 45 seconds each)'],
];

const FAQ = [
  ['What changed in the TOEFL iBT in January 2026?',
    'The test was shortened and rebuilt around new task types, such as Complete the Words, Build a Sentence, Write an Email, Listen and Repeat, and a recorded interview. Reading and Listening now adapt to how you do, and scores are reported on a 1 to 6 band scale.'],
  ['How long is this practice test?',
    'About 90 minutes of timed work: Reading 30 minutes, Listening 29, Writing 23, and Speaking 8. You can take all four sections in order with a break between each, or open one section on its own.'],
  ['Is this practice test harder than the real TOEFL?',
    'On purpose, yes. The formats and lengths match the real test, but the passages, vocabulary, and wrong answers are written at the top of the real range, so test day should feel easier than practice.'],
  ['Does this practice test give me a TOEFL score?',
    'It shows how many Reading, Listening, and Build a Sentence items you got right, with a percentage for each. It does not show a 1 to 6 band score, because ETS has not published how right answers convert to that scale and a made-up number would mislead you.'],
  ['How does the listening audio work?',
    'Your browser reads each script aloud with its built-in voice, so nothing needs to download. Each recording plays once, as on the real test. If your browser has no speech voice, the script is shown as text instead, and in the review you can replay any recording.'],
  ['Are my speaking recordings uploaded anywhere?',
    'No. Recordings stay in your browser for that visit so you can play them back next to the model answers. They are never uploaded, and a refresh clears them.'],
  ['Is this an official ETS practice test?',
    'No. Every passage, recording script, question, and model answer was written for QuizBuffet. ' + TM],
];

export function buildToeflPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean }) {
  const crumbs = (...parts) => `<nav class="cs-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> ${parts.map(p => `<span aria-hidden="true">›</span> ${p}`).join(' ')}</nav>`;

  // Landing page
  const url = `${SITE}/toefl/`;
  const title = 'Free TOEFL iBT Practice Test, 2026 Format: All 4 Sections';
  const desc = 'Free full-length TOEFL iBT practice test in the 2026 format: Reading, Listening, Writing, and Speaking, 120 items, with explanations that teach. No signup.';
  const table = `
      <table class="cert-exam-table toefl-sections">
        <thead><tr><th scope="col">Section</th><th scope="col">Items</th><th scope="col">Time</th></tr></thead>
        <tbody>${SECTIONS.map(([s, n, t, tasks]) => `
          <tr><th scope="row">${s}</th><td>${n}</td><td>${t}</td></tr>
          <tr><td colspan="3" class="toefl-muted">${htmlEscape(tasks)}</td></tr>`).join('')}
        </tbody>
      </table>`;
  const faqHtml = FAQ.map(([q, a]) => `
      <h3>${htmlEscape(q)}</h3>
      <p>${htmlEscape(a)}</p>`).join('');
  const body = `
    <section class="cs-about">
      <p><a class="toefl-btn toefl-btn-main" href="/toefl/practice-test/" style="display:inline-block;text-decoration:none">Start the practice test</a></p>
      <h2>What the 2026 TOEFL iBT looks like</h2>
      <p>Since January 21, 2026, the TOEFL iBT has four sections taken in this order: Reading, Listening, Writing, and Speaking. Most tasks are short and practical, such as filling in the missing letters of words in a paragraph, answering questions about an email or a notice, choosing the best reply to something you hear, putting word groups in order to build a sentence, writing a short email, and repeating sentences out loud.</p>
      <p>This practice test follows that structure at full length: 120 items in about 90 minutes.</p>
      ${table}
    </section>
    <section class="cs-about">
      <h2>How this practice test works</h2>
      <p>Each section runs on its own countdown, and time running out ends the section, just like the real test. Listening scripts are read aloud by your browser's built-in voice and play once. In Speaking you answer out loud and your browser records you, so you can play your answer back next to a model answer. Your progress and everything you type are saved in your browser, so a refresh does not lose your place.</p>
      <p>When a section ends you get a full review: the answer you chose, the right answer, an explanation for every option, and the listening scripts. Writing and Speaking come with model answers, a note on why each model works, and a checklist to grade your own response.</p>
      <p>The content is written at the top of the real test's range on purpose. If you can handle this, the real test should feel easier.</p>
      <p>ETS's published blueprint gives only the total time for each section. The 7 minutes for the email, 10 minutes for the academic discussion, and 45 seconds for each interview answer follow current test prep guidance.</p>
    </section>
    <section class="cs-about cert-faq">
      <h2>TOEFL practice test FAQ</h2>${faqHtml}
    </section>
    <section class="cs-about">
      <p class="toefl-muted">${htmlEscape(TM)}</p>
      <p class="cs-back"><a href="/">Back to all practice tests</a></p>
    </section>`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': 'TOEFL iBT Practice Test', 'item': url } ] },
    { '@type': 'WebPage', 'name': title, 'description': desc, 'url': url, 'publisher': ORG,
      'isPartOf': { '@type': 'WebSite', 'name': 'QuizBuffet', 'url': `${SITE}/` } },
    { '@type': 'FAQPage', 'mainEntity': FAQ.map(([q, a]) => ({ '@type': 'Question', 'name': q, 'acceptedAnswer': { '@type': 'Answer', 'text': a } })) } ] };
  fs.mkdirSync(path.join(ROOT, 'toefl', 'practice-test'), { recursive: true });
  writeClean(path.join(ROOT, 'toefl', 'index.html'), buildStaticPageHtml({
    url, title, desc, jsonLd: ld, h1: 'Free TOEFL iBT Practice Test (2026 Format)',
    tagline: 'All four sections at full length, 120 items, with explanations that teach. No account, no paywall.',
    bodyHtml: body, breadcrumbHtml: crumbs('TOEFL'), eagerJs: false,
  }));

  // Practice test page: short static intro, then the app.
  const tUrl = `${SITE}/toefl/practice-test/`;
  const tTitle = 'TOEFL iBT Full-Length Practice Test, Timed, 2026 Format';
  const tDesc = 'Take a timed, full-length TOEFL iBT practice test in your browser: Reading, Listening, Writing, and Speaking, with a full review of every answer.';
  const tBody = `
    <section class="cs-about">
      <p>Four timed sections in the 2026 order. Your answers save in this browser as you go. <a href="/toefl/">How this practice test works</a></p>
      <p class="toefl-muted">${htmlEscape(TM)}</p>
    </section>
    <div id="toefl-app"><noscript><p class="toefl-note">The practice test needs JavaScript. Turn it on and reload this page.</p></noscript></div>`;
  const tLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': 'TOEFL iBT Practice Test', 'item': url },
      { '@type': 'ListItem', 'position': 3, 'name': 'Full-Length Practice Test', 'item': tUrl } ] },
    { '@type': 'WebPage', 'name': tTitle, 'description': tDesc, 'url': tUrl, 'publisher': ORG } ] };
  writeClean(path.join(ROOT, 'toefl', 'practice-test', 'index.html'), buildStaticPageHtml({
    url: tUrl, title: tTitle, desc: tDesc, jsonLd: tLd, h1: 'TOEFL iBT Practice Test',
    bodyHtml: tBody, breadcrumbHtml: crumbs('<a href="/toefl/">TOEFL</a>', 'Practice test'),
    afterScripts: '<script type="module" src="/js/toefl/initToeflTest.js"></script>', eagerJs: false,
  }));
}
