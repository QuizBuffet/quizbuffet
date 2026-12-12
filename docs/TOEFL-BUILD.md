# TOEFL section: build spec

A separate section of QuizBuffet at `/toefl/`, with one full-length practice test that mirrors the TOEFL iBT as updated January 21, 2026. It does not use the cert engine, the manifest, `counts.json`, or `coming-soon.json`. Nothing in the live cert pages changes.

Source for the structure: ETS, "TOEFL iBT Test: 2026 Update, Test Blueprint and Specifications Document". All passages, scripts, questions, and model answers are original. Never copy or closely paraphrase ETS items, sample tests, or rubric text. Every TOEFL page carries: "TOEFL and TOEFL iBT are registered trademarks of ETS. This practice test is not affiliated with or endorsed by ETS."

## Owner decisions

- **Full length**, not a short taster: every section at its real item count.
- **Difficulty: "AP class level".** Write at the top of the real test's range (the upper module, CEFR B2 to C2, reading texts at Flesch-Kincaid grade 10.5 and above) so the real test feels easier. Keep the real formats and lengths; raise the thinking, vocabulary, and closeness of distractors.
- **Audio: the browser's built-in voice** (Web Speech API), the way `~/lawyers/js/static.js` does it (lines 574-655): pick the best installed English voice, prefer Enhanced/Premium, exclude novelty voices, re-pick on `voiceschanged`. No audio files, no paid service.

## Test form

Fixed form (no adaptive routing; we have no calibration data). Order: Reading, Listening, Writing, Speaking.

| Section | Task type (`type`) | Count | Section time |
|---|---|---|---|
| Reading | Complete the Words (`complete-words`) | 3 passages x 10 gaps = 30 | 30 min |
| | Read in Daily Life (`read-daily-life`) | 4 texts, 10 questions (2 or 3 each) | |
| | Read an Academic Passage (`academic-passage`) | 2 passages x 5 questions = 10 | |
| Listening | Listen and Choose a Response (`choose-response`) | 17 | 29 min |
| | Listen to a Conversation (`conversation`) | 5 x 2 questions = 10 | |
| | Listen to an Announcement (`announcement`) | 4 x 2 questions = 8 | |
| | Listen to an Academic Talk (`academic-talk`) | 3 x 4 questions = 12 | |
| Writing | Build a Sentence (`build-sentence`) | 10 | 23 min |
| | Write an Email (`email`) | 1 | |
| | Write for an Academic Discussion (`academic-discussion`) | 1 | |
| Speaking | Listen and Repeat (`listen-repeat`) | 7 sentences | 8 min |
| | Take an Interview (`interview`) | 4 questions | |

Totals: Reading 50, Listening 47, Writing 12, Speaking 11 (matches the blueprint: 120 items).

Details the blueprint does not state (how Complete the Words gaps are formed, the per-task writing time limits, interview response time, whether Listen and Choose a Response options are printed or spoken) must be checked by web search against ETS pages before writing or building. Report what you found and its source in your SYN-ACK. Where ETS does not say, use the defaults in this spec.

## Data files

`data/toefl/test-1/<section>.json`, minified (`json.dumps(d, separators=(',',':'), ensure_ascii=False)`), top-level keys exactly `test`, `section`, `minutes`, `tasks`. Every task has a unique `id` (`r1`, `l1`, `w1`, `s1`, ...). Multiple-choice questions use the same shape everywhere:

```json
{"id":"r4q1","text":"...","options":[{"id":"a","text":"..."},{"id":"b","text":"..."},{"id":"c","text":"..."},{"id":"d","text":"..."}],"correct":"b","explanations":{"a":"...","b":"...","c":"...","d":"..."}}
```

### reading.json

```json
{"type":"complete-words","id":"r1","topic":"Biology","text":"First sentence is complete. Then gap{ped} wo{rds} follow.","note":"One or two sentences on what the passage shows."}
{"type":"read-daily-life","id":"r4","format":"email","title":"...","body":"plain text, \n for line breaks","questions":[...]}
{"type":"academic-passage","id":"r8","title":"...","passage":"about 200 words, \n\n between paragraphs","questions":[...5]}
```

- `complete-words`: braces hold the letters the test-taker must type; the letters before the brace are shown. Exactly 10 gapped words per passage. Default gap rule: the first sentence is intact, then the second half of every second word is removed (for an odd-length word, remove the larger half). Each gap must have one defensible answer from context. Passage 70 to 100 words. No gaps in proper nouns or numbers.
- `read-daily-life` `format` is one of `email`, `notice`, `text-messages`, `schedule`, `menu`, `post`, `form`. 15 to 150 words.
- `academic-passage`: question mix across the two passages should cover main idea, detail, inference, vocabulary in context, pronoun reference, and rhetorical purpose.

### listening.json

```json
{"type":"choose-response","id":"l1","audio":[{"speaker":"A","text":"..."}],"options":[...4],"correct":"c","explanations":{...}}
{"type":"conversation","id":"l18","voices":{"A":"female","B":"male"},"setting":"campus library","audio":[{"speaker":"A","text":"..."},{"speaker":"B","text":"..."}],"questions":[...2]}
{"type":"announcement","id":"l23","voices":{"A":"male"},"setting":"...","audio":[{"speaker":"A","text":"..."}],"questions":[...2]}
{"type":"academic-talk","id":"l27","voices":{"A":"female"},"setting":"Geology lecture","audio":[{"speaker":"A","text":"..."}],"questions":[...4]}
```

- `audio[].text` is the script the browser voice reads. It is never shown before the question is answered. Write for the ear: short sentences, contractions, no symbols or abbreviations a voice would misread, numbers written the way they are said.
- Lengths: `choose-response` one short utterance; `conversation` and `announcement` 35 to 100 words; `academic-talk` up to 250 words.
- `choose-response`: `options` are four possible replies; one fits what was said. Distractors echo words from the utterance but answer a different question.
- Audio plays once in the test (a replay is allowed only in review).

### writing.json

```json
{"type":"build-sentence","id":"w1","context":"What the other person says first.","lead":"","chunks":["did you","find out","where","the seminar","is being held"],"end":"?","explanation":"Why this order."}
{"type":"email","id":"w11","minutes":7,"scenario":"...","points":["...","...","..."],"to":"...","subject":"...","model":"A model email that would earn the top score.","checklist":["...","...","..."]}
{"type":"academic-discussion","id":"w12","minutes":10,"professor":{"name":"Dr. ...","text":"..."},"posts":[{"name":"...","text":"..."},{"name":"...","text":"..."}],"model":"...","checklist":["..."]}
```

- `build-sentence`: `chunks` are in the correct order; the page shuffles them. `lead` is optional fixed text shown before the blanks. Exactly one correct order. 4 to 7 chunks. Target structures: embedded questions, perfect and passive forms, conditionals, relative clauses, inversion.
- `checklist`: 4 to 6 plain yes/no checks a test-taker can run on their own response, written in our own words (not ETS rubric text).

### speaking.json

```json
{"type":"listen-repeat","id":"s1","scenario":"...","sentences":[{"id":"s1a","text":"...","seconds":8}]}
{"type":"interview","id":"s2","scenario":"...","questions":[{"id":"s2a","text":"...","seconds":45,"model":"A strong spoken answer, as text.","tips":["..."]}]}
```

- `listen-repeat`: 7 sentences on one scenario, rising from about 6 words to about 20, adding clauses as they go. `seconds` is the time allowed to repeat each sentence (8 to 12, longer for longer sentences).
- `interview`: 4 questions on one topic, moving from a personal fact to opinion to a harder "why / what if" question.

## Pages and code (engine owner)

- `/toefl/index.html`: static landing page with real, crawlable content (what the 2026 test is, the section table, how the practice test works, FAQ with matching FAQPage JSON-LD). `/toefl/practice-test/index.html`: the test itself.
- Both pages use the output of `buildConsentGtagBlock()` verbatim and `send_page_view: false`, the same as every other page. Follow the `#seo-static` rule in CLAUDE.md. Both pages are registered in `buildSitemap()` so they survive `build:seo`. `npm run build:seo`, `npm run audit`, `check:canonicals`, and `check:seo-duplicates` must all pass.
- Code in `js/toefl/`, one function per file, short files, plain UI in the existing site style. No decoration, no emojis, no em or en dashes.
- A test-taker can run the whole test in order, or open one section alone. Progress and typed answers save in `localStorage` so a refresh does not lose them.
- Each section runs on a countdown timer. Time running out ends the section.
- Listening: scripts are spoken with the browser voice. Two-speaker items use two different voices when two are installed, otherwise a pitch change. If speech is not available, say so and show the script as text. Audio starts only after a tap (browsers block speech before a user gesture).
- Writing: text box, live word count, countdown. After submit: the model answer and the checklist. The site does not score the writing.
- Speaking: record with `MediaRecorder` after the test-taker allows the microphone; play it back next to the model. Recordings stay in the browser and are never uploaded. If the microphone is refused, the task still shows the prompt and model.
- Results: number correct and percent for Reading, Listening, and Build a Sentence, with every question reviewable (the choice made, the right answer, explanations, and listening scripts). Writing and Speaking show as self-checked. Do not show a 1-6 score: ETS's conversion is not public and an invented one would mislead.
- Analytics: `trackEvent` only, ids only, never text. Events: `toefl_start`, `toefl_section_complete` (`section`, `correct`, `total`).

## Content rules (writers)

- Original content only. Academic topics from across the curriculum (life science, earth science, history, economics, psychology, art history, linguistics); campus and daily-life settings for the rest.
- Facts in passages and talks must be true. An invented study or person must be plainly generic ("one research team"), never a fake citation.
- Correct-answer letters shuffled, about a quarter each, no letter more than 3 in a row. The correct option is not reliably the longest or shortest. No answer-shape giveaways. No "always"/"never" giveaways.
- No em or en dashes. No emojis. Neutral wording about people where a pronoun is not needed.
- Explanations are final text shown to users: say why the key is right and why each distractor is wrong, with no checking notes.

## Teaching voice (owner direction)

The practice test should teach like the best professor a test-taker ever had. That lives in the review, not in the questions:

- Every explanation teaches the skill, not just the answer: what in the text or audio proves the key, the trap each distractor sets and why it tempts, and where it helps, one short habit to carry into the real test ("check which noun 'it' points back to before choosing").
- Plain, direct, encouraging, second person. No lecturing, no filler, no praise for its own sake.
- `complete-words` `note`, `build-sentence` `explanation`, and the writing and speaking `checklist` and `tips` name the grammar or reading pattern at work (for example "embedded questions keep statement word order").
- Model answers for writing and speaking are followed by two or three sentences on what makes them strong, in a `why` field next to `model`.
