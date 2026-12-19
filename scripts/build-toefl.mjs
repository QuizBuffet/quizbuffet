// Generates the TOEFL section's two static pages, called from build-seo.mjs with its helpers:
//   toefl/index.html                 landing page with real, crawlable content and a FAQ
//   toefl/practice-test/index.html   short intro plus the #toefl-app mount for js/toefl/
// Both go through buildStaticPageHtml, so they carry buildConsentGtagBlock() verbatim, the
// send_page_view:false config, and the data-coming-soon static mode (#seo-static never hidden).
// eagerJs:false keeps classList.add('js') out of the head (CLAUDE.md #seo-static rule); the test
// page's initToeflTest adds it after its first real write to #toefl-app.
// Each page has its own share card (icons/og/toefl.svg and toefl-practice-test.svg), rendered to PNG
// by build-seo's writeOgImage like every other card.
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
    'The test was shortened and rebuilt around new task types, such as Complete the Words, Build a Sentence, Write an Email, Listen and Repeat, and a recorded interview. Reading and Listening now adapt in two stages: after a first set of questions, you get an easier or a harder second set. Scores are reported in bands from 1 to 6, in half-band steps, for each section and overall. For two years, score reports also show a comparable total on the old 0 to 120 scale.'],
  ['How long is this practice test?',
    'About 90 minutes of timed work: Reading 30 minutes, Listening 29, Writing 23, and Speaking 8. These are the longest times ETS lists: on the real test Reading runs 27 to 30 minutes and Listening 25 or 29, depending on the second set you get. You can take all four sections in order or open one on its own. The real test has no scheduled breaks, so for the closest practice, skip the pauses between sections.'],
  ['Is this practice test harder than the real TOEFL?',
    'It is set at the upper end of real test difficulty, not above it. The formats and lengths match the real test, and the passages, questions, and wrong answers are written to be as demanding as the harder ones you can meet on test day, so the real test should not feel harder than practice.'],
  ['Does this practice test give me a TOEFL score?',
    'It shows how many Reading, Listening, and Build a Sentence items you got right, with a percentage for each. It does not show a 1 to 6 band score, because ETS has not published how right answers convert to that scale and a made-up number would mislead you. On the real test, some Reading and Listening questions are unscored trial questions, and each email, discussion post, repeated sentence, and interview answer is rated from 0 to 5.'],
  ['How does the listening audio work?',
    'Your browser reads each script aloud with its built-in voice, so nothing needs to download. Each recording plays once, as on the real test. If your browser has no speech voice, the script is shown as text instead, and in the review you can replay any recording.'],
  ['Are my speaking recordings uploaded anywhere?',
    'No. Recordings stay in your browser for that visit so you can play them back next to the model answers. They are never uploaded, and a refresh clears them.'],
  ['Is this an official ETS practice test?',
    'No. Every passage, recording script, question, and model answer was written for QuizBuffet. ' + TM],
];

// Section facts as ETS states them on its Test Content and Structure page (fetched 2026-12-19):
// items and "Approx. Base Time" per section, about two hours with directions, no scheduled breaks.
const ETS_SOURCE = 'https://www.ets.org/toefl/test-takers/ibt/about/content.html';
const ETS_CHECKED = 'December 19, 2026';
const COVERS = {
  Reading: 'Fill in the missing letters of words in short academic paragraphs, then answer questions about everyday texts (emails, notices, posts, a group chat) and two academic passages.',
  Listening: 'Pick the best reply to a short spoken line, then answer questions about conversations, campus announcements, and academic talks. Each recording plays once.',
  Writing: 'Put word groups in order to build a correct sentence, write a short email, and write a post for an online class discussion.',
  Speaking: 'Repeat sentences exactly as you hear them, then answer four interview questions out loud.',
};

// Sample items for the practice test page, drawn from the test's own data (data/toefl/test-1).
function readJson(ROOT, section) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'toefl', 'test-1', `${section}.json`), 'utf8'));
}

// Fixed order of the word groups for display: alphabetical, so the right order is never shown.
function shownChunks(chunks) {
  return [...chunks].sort((a, b) => a.localeCompare(b, 'en'));
}

function toeflSamples(ROOT) {
  const R = readJson(ROOT, 'reading'), L = readJson(ROOT, 'listening'), W = readJson(ROOT, 'writing'), S = readJson(ROOT, 'speaking');
  const task = (d, id) => d.tasks.find(x => x.id === id);
  const cw = task(R, 'r1');
  const chat = task(R, 'r6');
  const iv = task(S, 's2');
  return [
    { kind: 'gaps', label: 'Reading: Complete the Words', task: cw },
    { kind: 'mcq', label: 'Reading: Read in Daily Life', context: chat.body, q: chat.questions[0] },
    { kind: 'mcq', label: 'Listening: Listen and Choose a Response', heard: task(L, 'l1').audio.map(a => a.text).join(' '), q: task(L, 'l1') },
    { kind: 'mcq', label: 'Listening: Listen and Choose a Response', heard: task(L, 'l5').audio.map(a => a.text).join(' '), q: task(L, 'l5') },
    { kind: 'build', label: 'Writing: Build a Sentence', task: task(W, 'w1') },
    { kind: 'build', label: 'Writing: Build a Sentence', task: task(W, 'w4') },
    { kind: 'speak', label: 'Speaking: Take an Interview', q: iv.questions[0] },
  ];
}

function sampleHtml(item, n, esc) {
  const head = `<p class="seo-cq-dom">${esc(item.label)}</p>`;
  const ans = inner => `<details class="seo-cq-ans"><summary>Show answer</summary>${inner}</details>`;
  if (item.kind === 'gaps') {
    const parts = String(item.task.text).split(/\{([^}]*)\}/);
    const shown = parts.map((p, i) => (i % 2 ? `<span class="toefl-blank">${'_ '.repeat(p.length).trim()}</span>` : esc(p))).join('');
    const full = parts.map((p, i) => (i % 2 ? `<strong>${esc(p)}</strong>` : esc(p))).join('');
    return `<div class="seo-cq">${head}
        <p class="seo-cq-text"><strong>${n}.</strong> Fill in the missing letters (one blank per letter).</p>
        <p>${shown}</p>
        ${ans(`<p>${full}</p><p>${esc(item.task.note)}</p>`)}
      </div>`;
  }
  if (item.kind === 'mcq') {
    const q = item.q;
    const right = q.options.find(o => o.id === q.correct);
    const ctx = item.context ? `<p class="toefl-sample-ctx">${esc(item.context).replace(/\n/g, '<br>')}</p>` : '';
    const heard = item.heard ? `<p><em>You hear:</em> &ldquo;${esc(item.heard)}&rdquo;</p>` : '';
    const stem = q.text ? esc(q.text) : 'Choose the best response.';
    return `<div class="seo-cq">${head}
        ${ctx}${heard}<p class="seo-cq-text"><strong>${n}.</strong> ${stem}</p>
        <ul class="seo-cq-choices">${q.options.map(o => `<li>${o.id.toUpperCase()}. ${esc(o.text)}</li>`).join('')}</ul>
        ${ans(`<p><strong>Answer: ${q.correct.toUpperCase()}. ${esc(right.text)}</strong></p><p>${esc(q.explanations[q.correct])}</p>`)}
      </div>`;
  }
  if (item.kind === 'build') {
    const t = item.task;
    const sentence = `${t.lead ? `${t.lead} ` : ''}${t.chunks.join(' ')}${t.end}`;
    const answer = sentence.charAt(0).toUpperCase() + sentence.slice(1);
    return `<div class="seo-cq">${head}
        <p class="seo-cq-text"><strong>${n}.</strong> Someone says: &ldquo;${esc(t.context)}&rdquo; Put the word groups in order to write the reply${t.lead ? `, starting with &ldquo;${esc(t.lead)}&rdquo;` : ''}.</p>
        <ul class="seo-cq-choices">${shownChunks(t.chunks).map(c => `<li>${esc(c)}</li>`).join('')}</ul>
        ${ans(`<p><strong>${esc(answer)}</strong></p><p>${esc(t.explanation)}</p>`)}
      </div>`;
  }
  return `<div class="seo-cq">${head}
        <p class="seo-cq-text"><strong>${n}.</strong> ${esc(item.q.text)} (${item.q.seconds} seconds to answer)</p>
        <details class="seo-cq-ans"><summary>Show model answer</summary><p>${esc(item.q.model)}</p><p>${esc(item.q.why)}</p></details>
      </div>`;
}

// schema.org Quiz for the multiple-choice samples only (the others have no single right choice).
function samplesLd(items, url) {
  const mcq = items.filter(x => x.kind === 'mcq');
  return { '@type': 'Quiz', '@id': `${url}#sample-questions`, 'name': 'TOEFL iBT sample questions', 'url': `${url}#sample-questions`,
    'inLanguage': 'en-US', 'learningResourceType': 'Practice problem', 'isAccessibleForFree': true,
    'about': { '@type': 'Thing', 'name': 'TOEFL iBT' },
    'hasPart': mcq.map(({ q, context, heard }) => {
      const answers = q.options.map((o, i) => ({ '@type': 'Answer', 'position': i, 'text': o.text }));
      const ri = q.options.findIndex(o => o.id === q.correct);
      return { '@type': 'Question', 'eduQuestionType': 'Multiple choice', 'learningResourceType': 'Practice problem',
        'text': [context, heard ? `You hear: "${heard}"` : '', q.text || 'Choose the best response.'].filter(Boolean).join('\n'),
        'suggestedAnswer': answers.filter((_, i) => i !== ri),
        'acceptedAnswer': { ...answers[ri], 'answerExplanation': { '@type': 'Comment', 'text': q.explanations[q.correct] } } };
    }) };
}

// 1200x630 share card in the same text-on-color style as the cert cards (buildOgSvg in build-seo.mjs).
function toeflOgSvg(title1, title2, mid, foot) {
  const font = 'font-family="Nunito, system-ui, sans-serif"';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#1f4287"/>
  <text x="60" y="160" ${font} font-size="48" fill="#ffffff" font-weight="600" opacity="0.85">QuizBuffet · TOEFL iBT</text>
  <text x="60" y="285" ${font} font-size="76" fill="#ffffff" font-weight="700">${title1}</text>
  <text x="60" y="375" ${font} font-size="76" fill="#ffffff" font-weight="700">${title2}</text>
  <text x="60" y="480" ${font} font-size="40" fill="#ffffff" opacity="0.95" font-weight="600">${mid}</text>
  <text x="60" y="560" ${font} font-size="30" fill="#ffffff" opacity="0.8">${foot}</text>
</svg>`;
}

export async function buildToeflPages({ ROOT, SITE, ORG, htmlEscape, buildStaticPageHtml, writeClean, writeOgImage }) {
  const ogDir = path.join(ROOT, 'icons', 'og');
  const ogAlt = 'QuizBuffet: free full-length TOEFL iBT practice test, all 4 sections, instant explanations, no signup';
  const tOgAlt = 'QuizBuffet: timed TOEFL iBT practice test with Reading, Listening, Writing, and Speaking, and a full review of every answer';
  await writeOgImage(path.join(ogDir, 'toefl.svg'), toeflOgSvg('Free full-length TOEFL iBT', 'practice test', '2026 format · 120 items', 'All 4 sections · Instant explanations · No signup'));
  await writeOgImage(path.join(ogDir, 'toefl-practice-test.svg'), toeflOgSvg('Timed TOEFL iBT', 'practice test', 'Reading · Listening · Writing · Speaking', 'Full review of every answer · No signup'));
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
      <p><a class="cert-hero-cta cert-hero-cta-primary" href="/toefl/practice-test/">Start the practice test <span aria-hidden="true">→</span></a></p>
      <h2>What the 2026 TOEFL iBT looks like</h2>
      <p>Since January 21, 2026, the TOEFL iBT has four sections taken in this order: Reading, Listening, Writing, and Speaking. Most tasks are short and practical, such as filling in the missing letters of words in a paragraph, answering questions about an email or a notice, choosing the best reply to something you hear, putting word groups in order to build a sentence, writing a short email, and repeating sentences out loud.</p>
      <p>This practice test follows that structure at full length: 120 items in about 90 minutes. ETS fixes the total for each section, but the split between task types changes a little from one test to the next (for example, 15 to 19 Listen and Choose a Response items). The table shows the split this practice test uses, which is one valid form within those ranges.</p>
      ${table}
    </section>
    <section class="cs-about">
      <h2>How this practice test works</h2>
      <p>Each section runs on its own countdown, and time running out ends the section, just like the real test. Listening scripts are read aloud by your browser's built-in voice and play once. In Speaking you answer out loud and your browser records you, so you can play your answer back next to a model answer. Your progress and everything you type are saved in your browser, so a refresh does not lose your place.</p>
      <p>This practice test is one fixed set of questions. It does not adapt the way the real Reading and Listening sections do, where a first set of questions decides whether your second set is easier or harder.</p>
      <p>When a section ends you get a full review: the answer you chose, the right answer, an explanation for every option, and the listening scripts. Writing and Speaking come with model answers, a note on why each model works, and a checklist to grade your own response.</p>
      <p>The content is set at the upper end of real test difficulty on purpose. If you can handle this, the real test should not feel harder.</p>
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
    ogImage: `${SITE}/icons/og/toefl.png`, ogImageAlt: ogAlt,
  }));

  // Practice test page: short static intro, then the app.
  const tUrl = `${SITE}/toefl/practice-test/`;
  const tTitle = 'TOEFL iBT Full-Length Practice Test, Timed, 2026 Format';
  const tDesc = 'Take a timed, full-length TOEFL iBT practice test in your browser: Reading, Listening, Writing, and Speaking, with a full review of every answer.';
  const samples = toeflSamples(ROOT);
  const coverRows = SECTIONS.map(([s, n, t]) => `
          <tr><th scope="row">${s}</th><td>${n}</td><td>${t}</td><td>${htmlEscape(COVERS[s])}</td></tr>`).join('');
  const tBody = `
    <section class="cs-about">
      <p>Four timed sections in the 2026 order. Your answers save in this browser as you go. <a href="/toefl/">How this practice test works</a></p>
      <p class="toefl-muted">${htmlEscape(TM)}</p>
    </section>
    <div id="toefl-app"><noscript><p class="toefl-note">The practice test needs JavaScript. Turn it on and reload this page.</p></noscript></div>
    <section class="cs-about">
      <h2>What this practice test covers</h2>
      <p>The test has the same four sections as the real TOEFL iBT, in the same order, with the item counts and section times ETS lists. Each section has its own countdown, and when time runs out the section ends.</p>
      <table class="cert-exam-table toefl-sections">
        <thead><tr><th scope="col">Section</th><th scope="col">Items</th><th scope="col">Time</th><th scope="col">What you do</th></tr></thead>
        <tbody>${coverRows}
        </tbody>
      </table>
      <p>ETS gives these as approximate base times. It says to allow about two hours for the whole test, since directions are not included in the section times and the adaptive Reading and Listening sections can change the time and number of items a little. There are no scheduled breaks.</p>
      <p class="toefl-muted">Source: <a href="${ETS_SOURCE}" rel="noopener">ETS, TOEFL iBT Test Content and Structure</a>, checked ${ETS_CHECKED}.</p>
    </section>
    <section class="cs-about">
      <h2 id="sample-questions">TOEFL iBT sample questions</h2>
      <p>${samples.length} items from this practice test, one or two from each section. They are part of the full test, so if you want a fresh first try, take the test before you open the answers.</p>
      ${samples.map((x, i) => sampleHtml(x, i + 1, htmlEscape)).join('\n      ')}
    </section>`;
  const tLd = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BreadcrumbList', 'itemListElement': [
      { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` },
      { '@type': 'ListItem', 'position': 2, 'name': 'TOEFL iBT Practice Test', 'item': url },
      { '@type': 'ListItem', 'position': 3, 'name': 'Full-Length Practice Test', 'item': tUrl } ] },
    { '@type': 'WebPage', 'name': tTitle, 'description': tDesc, 'url': tUrl, 'publisher': ORG },
    samplesLd(samples, tUrl) ] };
  writeClean(path.join(ROOT, 'toefl', 'practice-test', 'index.html'), buildStaticPageHtml({
    url: tUrl, title: tTitle, desc: tDesc, jsonLd: tLd, h1: 'TOEFL iBT Practice Test',
    bodyHtml: tBody, breadcrumbHtml: crumbs('<a href="/toefl/">TOEFL</a>', 'Practice test'),
    afterScripts: '<script type="module" src="/js/toefl/initToeflTest.js"></script>', eagerJs: false,
    ogImage: `${SITE}/icons/og/toefl-practice-test.png`, ogImageAlt: tOgAlt,
  }));
}
