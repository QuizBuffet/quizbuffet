# QuizBuffet — AI Instructions

This file tells AI assistants how to validate, update, and extend cert content. Read it before editing.

---

## Repo layout

```
data/
  certifications/<slug>/<domain-slug>.json   # question banks, ONE per exam domain
  counts.json                                # live cert -> question-count map
  coming-soon.json                           # certs with a page but no questions
  salaries.json                              # cert -> salary metadata

js/data/
  certifications/<slug>.js                   # cert metadata (name, code, domains, weights, faq, exam, ...) — the authoring source, always full
  certifications/index.js                    # GENERATED, light: only slug/name/code/vendor/category/tagline/domains, eager on every page
  certifications/full/<slug>.js              # GENERATED, heavy: about/details/officialSources/affiliates/udemyCourseUrl/extraUdemyCourses, lazy-loaded only on that cert's own page
  acronyms/<slug>.js                         # acronym list rendered on the cert page
  services/<slug>.js                         # in-scope concepts/terms list

<slug>/index.html                            # the cert's static landing page
<slug>/<domain-slug>/index.html             # static per-domain quiz page (pre-rendered by build-seo)
<slug>/<domain-slug>/quiz/index.html        # noindex SPA route shell for the domain quiz URL (share-preview card only, see below)
<slug>/mix/index.html                        # noindex SPA route shell for the cert-wide mixed quiz URL
progress/index.html                          # noindex SPA route shell for /progress/
icons/og/<slug>.svg                          # OG image SOURCE for the cert landing page (not linked from any page)
icons/og/<slug>.png                          # OG image actually referenced by og:image/twitter:image (SVG isn't rendered by any share-preview crawler)
icons/og/<slug>-<domain-slug>.svg            # OG image SOURCE for each domain page
icons/og/<slug>-<domain-slug>.png            # OG image actually referenced for the domain page
data/og-png-cache.json                       # GENERATED: SVG content hash -> already-rendered, so unchanged OG images skip PNG re-encoding on every build
scripts/
  build-seo.mjs       # regenerates per-cert HTML, per-domain HTML, OG PNGs, sitemap, llms.txt, feed.xml. Reads cert data from the per-cert SOURCE files directly (js/data/certifications/<slug>.js), not the light index.js, since it needs every field for every cert
  build-certs.mjs     # regenerates js/data/certifications/index.js (light) and full/<slug>.js (heavy) from the per-cert source files
  check-weights.mjs   # flags domains under-weighted vs. exam-guide target
  check-salaries.mjs  # validates salaries.json coverage and freshness
  check-seo-duplicates.mjs  # flags exact-duplicate <title>/meta description across generated pages
  check-canonicals.mjs      # validates every generated page has one self-referential, unique canonical
```

**The `certifications/index.js` split (added when the bundle grew to 226 KB / 51 KB gzipped and was loaded eagerly on every page, including the 271 domain pages that never read any of it):** `index.js` only carries the fields every page needs while scanning ALL certs at once (home grid, nav domain count, related-certs matching, progress views). Everything else — `about`, `details`, `officialSources`, `affiliates`, `udemyCourseUrl`, `extraUdemyCourses` — only gets read once a page has narrowed to ONE specific cert, so it lives in `certifications/full/<slug>.js` instead, lazy-loaded exactly like `acronyms/<slug>.js`/`services/<slug>.js` (see `initCertification.js` and `certPreview.js`). `exam`, `faq`, `guide`, and the `seo*` override fields below are read only by `build-seo.mjs` at build time and never by any browser file, so they are never duplicated into either generated bundle at all. **If you add a new field to a cert's `<slug>.js` and a browser-side component needs to read it, add the field name to `LIGHT_FIELDS` or `FULL_FIELDS` in `build-certs.mjs`** — otherwise it silently never reaches the file that component imports, even though it's sitting right there in the source file.

**Why per-domain HTML exists:** GitHub Pages serves `404.html` with HTTP status 404 for any path that has no static file. Without pre-rendered domain pages, every `/cert/domain/` URL in the sitemap 404s, and Google Search Console reports hundreds of "Not found (404)" and "Soft 404" errors — even though the SPA renders the quiz fine in a browser. `build:seo` solves this by generating a real static HTML file at `<slug>/<domain-slug>/index.html` for every domain of every live cert. Each page has its own title/description/canonical, BreadcrumbList + Quiz + FAQPage JSON-LD, 3 sample questions, and an `#app` mount so the SPA hydrates on click. **Never remove domain URLs from the sitemap to "fix" 404s** — re-run `build:seo` instead.

**SPA route shells (share previews, noindex).** The SPA's own routes, `/<slug>/<domain-slug>/quiz/`, `/<slug>/mix/` (mixed quiz), `/progress/` and `/party/` (Quiz Party join page, canonical to the home page), used to have no file, so GitHub Pages answered them with `404.html` (HTTP 404, no og tags) and a link copied from the address bar mid-quiz shared with no card. `build:seo` now writes a small shell for each (`buildSpaShellHtml` in `build-seo.mjs`): the parent page's own OG card (domain PNG, cert PNG, site PNG; no new images), `noindex,follow`, a canonical to the parent domain or cert page (progress: its own URL, it has no parent that says the same thing), the shared consent block, and an empty `#app` the SPA boots into directly. `<html data-shell="1">` marks them: `keepStaticHead()` leaves that head alone on first load, `check-canonicals.mjs` checks them by their own rule (noindex + canonical equals the parent) instead of the self-referential one, and `audit.mjs` fails if one is missing, indexable, carries a different card than its parent, or appears in `sitemap.xml`/`feed.xml`/`llms*.txt`. They carry no `#seo-static` and are never listed anywhere. Results and review screens have no URL of their own (same quiz URL, session state). A domain slug may never be `mix`, and a new SPA route needs its own shell.

**Never eagerly hide `#seo-static` in a new page template.** Cert and domain pages carry real, crawlable content in `<section id="seo-static">` for SEO and no-JS visitors, hidden by `css/style.css`'s `html.js #seo-static{display:none}` once the SPA has real content of its own to show in the empty `<div id="app">` sibling. The class add (`document.documentElement.classList.add('js')`) happens in `initCertification.js`/`initDomain.js`, right after each page's first real write to `#app` — **not** in the page's `<head>` script. Adding it eagerly in `<head>` (as it used to be, and as `buildComingSoonHtml`'s template still does, where it's a no-op since `html.js[data-coming-soon] #seo-static{display:block}` cancels the hide) hides the fast, real content before the SPA has anything to replace it with, leaving a blank page for as long as the JS bundle takes to boot — confirmed via Lighthouse to cost several seconds of LCP on both page types, since it also means Google's Core Web Vitals field data ends up measuring the site's LCP against the cookie-consent banner instead of any real content. If you add a new page template that reads real page content into `#seo-static`, add the `classList.add('js')` call to that page's own `init()` the same way, right after its own first real `#app` write, not to its `<head>` script.

Every cert has the same set of files. The `slug` (kebab-case) is the link between them.

---

## Domain JSON schema

`data/certifications/<slug>/<domain-slug>.json` — one file per exam domain. Always **minified** on disk.

```json
{"slug":"<domain-slug>","name":"<Domain Name>","cert":"<cert-slug>","version":1,"questions":[
  {
    "id": 1,
    "certification": "<full cert name>",
    "exam_code": "<short code, e.g. CISSP>",
    "domain": "<number, e.g. 1.0>",
    "name": "<Domain Name>",
    "objective": "<sub-objective number, e.g. 1.1>",
    "keyword": "<short topic phrase>",
    "difficulty": "easy|medium|medium-hard|hard",
    "text": "<question text — usually 3 sentences: scenario, connector, prompt>",
    "answers": [
      {"id":"a","text":"..."},
      {"id":"b","text":"..."},
      {"id":"c","text":"..."},
      {"id":"d","text":"..."}
    ],
    "correct": "a|b|c|d",
    "explanations": {"a":"...","b":"...","c":"...","d":"..."}
  }
]}
```

The `objective` field renders inline as `Obj. <value>` in the question UI ([js/components/question/renderQuestion.js](js/components/question/renderQuestion.js)). Keep it short — a number is ideal.

---

## Required checks before reporting a domain JSON done

Run every check below. Do not say "done" until all pass.

### 1. Schema validity

- Valid JSON.
- Top-level keys: `slug`, `name`, `cert`, `version`, `questions`.
- Every question has all 12 required fields above.
- Every question has exactly 4 answers with `id` of `a/b/c/d`.
- Every `correct` is one of `a/b/c/d`.
- `explanations` keys are exactly `a/b/c/d`, all non-empty.
- `cert`/`exam_code`/`domain`/`name` consistent across all questions in the file.

### 2. Distribution balance

- **Difficulty** evenly split across `easy`, `medium`, `medium-hard`, `hard`.
- **Correct-answer position** evenly split across `a`, `b`, `c`, `d` (avoid positional bias).
- Every sub-objective from the official exam outline is covered.

### 3. Phrase repetition (mandatory — content fails the bar without this)

- **Question opening sentences must be unique.** No first-sentence stem (first 10 words, lowercased) may repeat across questions in the same domain.
- **Answer text must be unique.** No answer string (correct or distractor) may appear in more than one question in the same domain.
- Spot-check that correct-answer texts are not duplicated either — duplicates here usually mean the underlying meaning collapsed.

### 4. Question, answer, and explanation hygiene (mandatory)

Auto-generated questions consistently carry generator artifacts. Scan and fix every one of these before reporting a domain done:

- **No templated topic-tag prefixes in explanations.** Match and strip patterns like `"<Word>(-<Word>)*\s(?:review|check|note|clue|logic|tip):\s+"` (e.g., `"Scene-safety review: "`, `"Adult-CPR logic: "`, `"Hand-placement clue: "`). Strip the prefix and capitalize the first letter of what remains.
- **No broken acronyms** from lowercase-first-letter scripts: `aED → AED`, `cPR → CPR`, `pPE → PPE`, `oSHA → OSHA`, `gFCI → GFCI`, `aHA → AHA`, etc. Apply word-boundary find/replace across question text, answer text, and all four explanations.
- **No stem-stitching** in question text. Generators sometimes glue two prompts together (e.g., `"Which action best fits X? <real question>"`). Collapse to just the real question. Pattern: `^(?:Which\s+(?:action|statement|approach|option)\s+best\s+(?:fits|matches|describes|supports)[^?]+?\?)\s+(?=[A-Z])`.
- **No mid-sentence capitalized question words** after a comma intro. Lowercase `, Which/What/How/Why/When/Where/Who` after a setup phrase like `"During X, Which Y"` → `"During X, which Y"`.
- **No empty or very short explanations** (< 15 chars) after cleanup — those usually mean a prefix strip removed everything substantive.
- **Spot-check medical/technical accuracy** of correct answers and the substantive content of distractor explanations. Cross-reference the official guideline (AHA Guidelines, OSHA CFR, NEC, etc.) for the canonical fact. The cleanup pass cannot fix factual errors — those need human review.
- **Watch for scope drift.** If a question references content that belongs to a different cert (e.g., healthcare-provider pulse checks in a lay-rescuer CPR cert), flag it for the user; do not silently keep or remove.

### 5. Minification

- After validation passes, write the file back minified: `json.dumps(d, separators=(',',':'), ensure_ascii=False)`.
- No pretty-printing on disk. Pretty-print during inspection only.

---

## Workflow: scaffolding a new cert

1. **Add cert metadata** at [js/data/certifications/<slug>.js](js/data/certifications/) — slug, name, code, vendor, tagline, about, details, domains (with weights from the official exam guide), affiliates, and optionally `faq` (see "FAQ field" below), `exam` (see "Exam at a Glance" below), `officialSources`, `udemyCourseUrl`/`extraUdemyCourses`, `guide`, and the `seoName`/`seoTitle`/`seoH1`/`seoDescription` title/H1 overrides (used only by `build-seo.mjs` at build time; see the `codeTag`/title-tiering logic in `buildCertHtml` before assuming a plain string is enough — long names need the tiered-fallback treatment already there). Three more build-time-only overrides exist for banks that are not a professional certification (first user: `us-citizenship-test`): `guide.title`/`subtitle`/`whyTitle`/`whoTitle`/`examTitle`/`planTitle`/`careerTitle`/`pitfallsTitle` replace the guide headings ("Career outcomes and salary" and so on), `seoIntro` replaces the first static paragraph, `educationalLevel` replaces the domain JSON-LD "Professional certification", and `bankWeights: true` says the domain weights are our bank's share and not an official exam weighting, so `build-seo.mjs` uses the no-weight wording (weights stay in the file for `check:weights`). The browser-side components do not read `bankWeights` yet. File must be pure data: `export const cert = { ... };` and **no imports** — `build-certs.mjs` dynamically imports it and reads `.cert` directly, so any field you add is visible to that script immediately, but reaching a **browser-side** component still requires listing the field in `LIGHT_FIELDS` or `FULL_FIELDS` in `build-certs.mjs` (see the repo layout section above).
2. **Add acronyms** at [js/data/acronyms/<slug>.js](js/data/acronyms/) — `export const acronyms = [{a, d}, ...]`. Lazy-loaded by [initCertification.js](js/pages/certification/initCertification.js) via `import(\`../../data/acronyms/${cert.slug}.js\`)` — do NOT import it from the cert metadata file (would put it on the critical path).
3. **Add concepts** at [js/data/services/<slug>.js](js/data/services/) — `export const services = [{a, d}, ...]`. Same lazy-load contract as acronyms — never imported eagerly from the cert metadata file.
4. **Create empty domain JSON stubs** at `data/certifications/<slug>/<domain-slug>.json` — one per domain, minified, `questions: []`.
5. **Do NOT add the slug to [_manifest.js](js/data/certifications/_manifest.js) yet.** Every cert in the manifest is treated as live by `build:certs`/`build:seo` (home list, feed, llms.txt, domain pages), even with zero questions, so a scaffolded cert in it shows up as "0 questions" on the site. Add it in flip-live step 1c.
6. **Run `npm run build:certs`** (or `npm run build:seo`, which calls it first) to regenerate [js/data/certifications/index.js](js/data/certifications/index.js) (light, all certs) and `js/data/certifications/full/<slug>.js` (heavy, this one cert). Both are GENERATED — never hand-edit either. Per-cert files are still the authoring source.
7. **Confirm the page** at `<slug>/index.html` exists.
8. **Remove the cert from [data/coming-soon.json](data/coming-soon.json)** — as soon as work begins, it is no longer "coming soon."

Leave `data/counts.json` alone until the cert has enough questions to flip live.

### FAQ field (search-intent Q&A for SEO)

A cert may optionally define a `faq` array on its metadata. This is the lever for winning Google "People also ask" placements and informational queries — author the **real questions people search** (check the cert's "People also ask" box in a Google SERP and the Search Console query list), not exam-bank questions.

```js
faq: [
  { q: 'How hard is the <exam> exam?', a: 'Plain-English answer, 1-3 sentences.' },
  // ...
],
```

How it's wired in [scripts/build-seo.mjs](scripts/build-seo.mjs):

- `pickFaqQuestions(cert)` **prefers `cert.faq`** when present (maps `{q,a}` → `{question,answer}`); otherwise it falls back to seeding the `FAQPage` JSON-LD from easy exam questions (schema only, not rendered).
- When `cert.faq` exists, `buildFaqHtml` renders a **visible** FAQ section inside `.cert-guide-content`, and the same Q&A seeds the `FAQPage` JSON-LD — so the visible text matches the schema (Google's requirement for FAQ/PAA eligibility). Certs without `cert.faq` render no visible FAQ block.

Authoring rules:

- **Answers must be accurate.** Cross-reference passing scores, question counts, validity periods, and prerequisites against the official source. Spot-check medical/technical facts (same bar as question content).
- **Speak to the reader** (second person) and **no em-dashes** (see [[feedback_no_em_dashes]] in style rules — use commas/periods/parens).
- 6-8 questions is a good range. Lead with the highest-intent queries (difficulty, question count, passing score, "is it worth it", validity).
- After editing, run `npm run build:seo` and confirm the visible `<section class="cert-faq">` and the `FAQPage` JSON-LD both carry the authored questions.

### Exam field ("Exam at a Glance" table)

A cert may optionally define an `exam` object on its metadata. When present, `build-seo.mjs` renders a visible `<table class="cert-exam-table">` on the cert landing page with whichever of these keys are set (any can be omitted; the row is skipped rather than shown empty): `questions`, `minutes` (rendered as "`<minutes>` minutes"), `passing`, `cost`, `delivery`, `validity`, `prerequisites`, `retake`, plus `source` (a URL, rendered separately below the table as "Source: official exam page").

```js
exam: { questions: 90, minutes: 90, passing: '750 of 900', cost: '~$404',
  delivery: 'Pearson VUE, online or test center', validity: '3 years',
  prerequisites: 'None required; Network+ and 2 years of security-focused IT experience recommended',
  retake: 'No wait for first retake; 14-day wait after each subsequent attempt',
  source: 'https://www.comptia.org/en-us/certifications/security/' },
```

Authoring rules: **verify every value against the vendor's own current candidate bulletin or exam page, don't guess or pattern-match from a similar cert** (retake policy especially: vendors differ a lot — flat N-day wait, escalating wait by attempt count, no wait at all, and a naive guess based on another vendor's pattern is a common, real mistake). `exam` (like `faq`) is build-time only — no browser-side component reads it, so it never needs to be listed in `build-certs.mjs`'s `LIGHT_FIELDS`/`FULL_FIELDS`. Certs with no formal standardized exam (e.g. OSHA 10/30-Hour, which end in a certificate of completion, not a pass/fail test) should omit `exam` entirely rather than force-fitting one.

---

## Workflow: filling questions for a domain

**For generating fresh batches in a separate Claude session**, paste the hardened prompt from [docs/QUESTION-PROMPT.md](docs/QUESTION-PROMPT.md) into a new chat. The prompt is preconfigured to:

- Emit ONE domain at a time and STOP, so each batch is small enough to validate before the next one is written (avoids the 300-question single-shot dumps that caused recurring schema bugs).
- Explicitly forbid the **double-wrap envelope** (`questions[0]` containing another full schema object).
- Force byte-identical `name`, `certification`, `exam_code`, and `domain` across every question in a file.
- Whitelist legitimate medical/technical lowercase-then-uppercase tokens (`pVT`, `mGy`, `kPa`, `pH`, `mRNA`, etc.) so they aren't "fixed" into broken uppercase.
- List the templated-prefix patterns and stem-stitching shapes to avoid up front.

After each domain JSON is written, run:

```bash
python3 docs/validate-domain.py data/certifications/<cert-slug>/<domain-slug>.json
```

The validator (see [docs/validate-domain.py](docs/validate-domain.py)) runs every CLAUDE.md flip-live check on the file: schema, distribution balance, sub-objective coverage, duplicate stems, duplicate answer strings, templated prefixes, broken acronyms (with the whitelist applied), stem-stitching, short explanations, and minification.

**Instructions to give the question-generating session.** These are the standing rules the generator must follow — paste them with the prompt, and refuse a batch that violates any of them. They mirror the "READ THIS FIRST" block at the top of [docs/QUESTION-PROMPT.md](docs/QUESTION-PROMPT.md); both must stay in sync. Recent batches (comptia-project-plus, barber-no-chemical) violated points 1–3 even though the prompt forbade them, so reinforce explicitly:

1. **No double-wrap envelope.** The file is exactly ONE object with top-level keys `slug`, `name`, `cert`, `version`, `questions` — and nothing else, at any level. `questions[0]` is a QUESTION (has `id`/`text`/`answers`), never a wrapper. Forbidden keys anywhere in the file: `domain_name`, `section`, `skill_level`, `terms_covered`, `weight`, `question_count`, `correct_distribution`. Writing any of them is the rejected double-wrap shape.
2. **Exact field names per question** — `id`, `certification`, `exam_code`, `domain`, `name`, `objective`, `keyword`, `difficulty`, `text`, `answers`, `correct`, `explanations`. The domain NUMBER (e.g. `1.0`) goes in `domain`; the canonical domain TITLE goes in `name` (byte-identical to the file's top-level `name`); the sub-objective code+label goes in `objective`. Never put the sub-objective code in `domain`.
3. **Even difficulty including a full quarter `hard`.** Assign `easy`/`medium`/`medium-hard`/`hard` so the four buckets are equal (n/4 each, within ±1). A batch with zero `hard` or with `medium` ≥ 40% is an automatic fail — observed pattern is ~25/50/25/0, which is the failure shape to avoid. Vary difficulty by genuine cognitive load, not a fixed ratio. Tally the four counts before saving.
4. **No reused answer strings.** No answer text (correct or distractor) may appear in more than one question in the same domain.
5. **Confirm count and term basis before generating.** Do not infer the question count from sub-objectives. Use the per-domain count and term basis (concept terms vs. CIB sub-objectives) given up front; if it isn't given, ask.

Plus the existing rules already in the prompt: unique first-10-word stems, no templated explanation prefixes, no stem-stitching, no broken acronyms (respect the whitelist), correct-answer position even across `a/b/c/d`, every sub-objective covered, minified output, one domain at a time then STOP.

**Session-to-session handshake (SYN / SYN-ACK / ACK).** The in-repo session and the generation session are connected over WebRTC and both edit the same files — this is collaborative editing, not a paste relay. Before either side writes a single byte of JSON, lock parameters with a three-way handshake. No JSON is written until ACK lands.

- **SYN** (in-repo → generator) — proposes the batch parameters: `cert-slug`, `domain-slug`, canonical domain `name` and number, `weight`, target question count, term basis (concepts vs. CIB sub-objectives), starting `id`, and the path to write. Quote the schema's exact top-level keys to pre-empt the double-wrap.
- **SYN-ACK** (generator → in-repo) — echoes every proposed parameter verbatim and adds its plan: the term list it will cover, its planned per-bucket difficulty split (must include a full quarter `hard`), and its `a/b/c/d` position plan. Any disagreement is raised here, not after writing.
- **ACK** (in-repo → generator) — confirms the echoed parameters bit-for-bit (or rejects and re-SYNs with corrections). Only after ACK does the generator write the file.

After write: run `docs/validate-domain.py`. The validator is the arbiter — either side can edit in place to drive issues to 0, then re-validate. The handshake repeats per domain.

**Manual fix workflow when a batch fails validation:**

1. Generate or hand-author questions into the domain JSON.
2. Run `docs/validate-domain.py` against the file.
3. **Cleanup pass for auto-generated content** — strip templated prefixes, fix broken acronyms (skipping whitelist), collapse stem-stitching, lowercase capitalized question words after commas. Run this before the dedupe pass: collapsing redundant openers can create new duplicate stems that the dedupe pass then resolves.
4. If question openings or distractors recycle after cleanup, rewrite them in place. Preserve `id`, `correct`, `explanations`, `objective`, `difficulty`, `keyword`, and metadata exactly. Only the first sentence of `text` and recycled answer strings should change.
5. Minify and save (`json.dumps(d, separators=(',',':'), ensure_ascii=False)`).
6. Re-run the validator until it reports 0 issues.

---

## Workflow: flipping a cert from "coming soon" to "live"

Run every step. Do not say "ready to deploy" until all of them pass.

### Pre-flight: re-validate every domain file

Before touching counts or SEO, programmatically run the five [Required checks](#required-checks-before-reporting-a-domain-json-done) across **all** domain files for the cert at once — not one file at a time. The script must report, per file:

- Schema validity (top-level keys, all 12 question fields, 4 answers with `a/b/c/d`, valid `correct`, complete `explanations`, consistent cert metadata).
- Difficulty distribution and correct-answer position distribution (both should be roughly even across `a/b/c/d` and `easy/medium/medium-hard/hard`).
- Sub-objective coverage count.
- Duplicate first-10-word stems (must be 0).
- Duplicate answer strings (must be 0).
- Explanation hygiene: zero remaining templated topic-tag prefixes, zero broken acronyms, zero stem-stitching artifacts, zero empty/short explanations.
- Minification (file is a single line; raw text equals `json.dumps(d, separators=(',',':'), ensure_ascii=False)`).

If hygiene issues or duplicates exist, fix in place: cleanup pass first (strip prefixes, fix acronyms, collapse stitching), then dedupe pass (rewrite duplicate stems by varying only the first sentence; rewrite duplicate answer strings preserving meaning so correct stays correct and distractors stay wrong). Preserve `id`, `correct`, `explanations`, `objective`, `difficulty`, `keyword`, and metadata exactly. Re-minify.

### Flip-live steps

1. The cert should already be out of [data/coming-soon.json](data/coming-soon.json) (removed when work began). Confirm it's not there.
1c. Append the slug to [_manifest.js](js/data/certifications/_manifest.js) in the position you want it to appear in the home cert list.
2. Add `"<slug>": <total-question-count>` to [data/counts.json](data/counts.json) and update `total`, `liveCerts`, `comingSoonCerts`, `generatedAt`. (`build:seo` will also rewrite this file, but updating it first is a useful sanity check.)
3. Run `npm run check:weights`. The script will flag any domain whose declared weight in the cert metadata doesn't match the actual share of questions on disk. The usual fix is to align the declared weights in [js/data/certifications/<slug>.js](js/data/certifications/) to the actual distribution. Re-run until it passes.
4. Run `npm run build:seo` to regenerate per-cert HTML, **per-domain HTML** (one file per `<slug>/<domain-slug>/index.html`), per-cert and per-domain OG images, sitemap, llms.txt, feed.xml, `data/counts.json`, **and the root [index.html](index.html)** (the script auto-syncs the home page's title cert count, meta description, og/twitter tags, `WebApplication.offers.offerCount`, the FAQ "Which certifications does QuizBuffet cover?" answer, and the `ItemList` of all live certs — so you never have to hand-edit those blocks when adding or removing certs). The console output reports per-cert and total domain-page counts — confirm the new cert's domains all generated. Note: `build:seo` also picks up any other cert that was registered but not in counts — surface this in your report so the user knows what else flipped.
4b. Make sure the cert is a node in at least one path in [data/roadmaps.json](data/roadmaps.json) (see "Roadmaps" below). A coming-soon cert already listed there turns into a linked node on its own; a cert in no path fails `npm run audit`.
5. Run `npm run audit`. It fails on a broken title, a missing OG PNG, a dash in generated HTML, a fake-fresh `dateModified`, or a live cert in no roadmap path. The service worker cache version needs no manual bump: `.github/workflows/deploy.yml` stamps `sw.js` with the commit hash on every push to `main`.

### Post-flight verification

After the steps above, programmatically confirm:

- [data/counts.json](data/counts.json): `total === sum(perCert)` and `liveCerts === Object.keys(perCert).length`.
- The cert appears in [sitemap.xml](sitemap.xml) (one entry for the landing page plus one per domain quiz).
- The cert OG image exists at `icons/og/<slug>.png` (the `.svg` is source only; `og:image`/`twitter:image` point at the `.png`, since Facebook, X, Slack, iMessage, and Discord do not render SVG `og:image` — see `writeOgImage()` in `build-seo.mjs`).
- **Every domain has a static HTML file** at `<slug>/<domain-slug>/index.html` and a matching OG image at `icons/og/<slug>-<domain-slug>.png`. A missing domain HTML file means that URL will 404 on Google and tank SEO — re-run `build:seo` if any are missing.
- The cert is listed in [llms.txt](llms.txt).
- The cert's slug no longer appears in [data/coming-soon.json](data/coming-soon.json).
- `npm run audit` passes. (Do not hand-bump `sw.js`; the deploy workflow stamps it with the commit hash.)

Only after every check passes is the cert deploy-ready.

---

## Helper scripts

| Command | What it does |
|---|---|
| `npm start` | Local static server (`npx serve .`, no `-s`): serves each generated file as GitHub Pages does and falls back to `404.html` for unknown paths. Do not add `-s`: SPA-fallback mode returns `index.html`'s bytes for every path, so `/toefl/`, `/about/` and other static pages reload in a loop between the home page and an unstyled page |
| `npm run build:certs` | Regenerates `js/data/certifications/index.js` (light) and `js/data/certifications/full/<slug>.js` (heavy, one per cert) from the per-cert metadata files |
| `npm run build:css` | Minifies `css/style.css` → `css/style.min.css` (the file the site actually serves) |
| `npm run build:seo` | Runs `build:certs` + `build:css`, then regenerates per-cert HTML, per-domain HTML, OG PNGs, sitemap, feed, llms.txt, `data/build.json` (SW version + build date for the footer stamp), and `data/counts.json` |
| `npm run check:weights` | Flags domains under-weighted vs. official exam targets |
| `npm run check:salaries` | Validates `data/salaries.json` coverage and freshness |
| `npm run check:seo-duplicates` | Flags exact-duplicate `<title>`/meta description across all generated pages |
| `npm run check:canonicals` | Validates every generated page has exactly one self-referential, unique canonical tag (noindex SPA route shells: canonical equals the parent page) |

**Local preview pitfalls.**

- `npm start` (`npx serve .`) wants port 3000, but another local project may already hold it, and then the page you open is not QuizBuffet. Check `lsof -iTCP:3000 -sTCP:LISTEN` and what that port actually serves before trusting it; otherwise run `npx serve . -l <free port>`.
- `npx serve` sends no `Cache-Control`, and only the stylesheet carries a `?v=` stamp, so a browser can run stale JS modules on localhost next to fresh CSS (the service worker can also serve old files). A "glitch" seen only locally is usually this: check the live site first, then unregister the service worker, clear site data, or tick DevTools "Disable cache" before debugging code.

---

## Roadmaps (`/roadmap/`)

Study paths that put every test in order, drawn as a flowchart. Our own content and design: roadmap.sh's license forbids reusing its text or diagrams, so never copy or imitate one of its roadmaps.

- **Data:** [data/roadmaps.json](data/roadmaps.json), minified, no comments. A list of paths: `{ slug, start?, nodes: [{ cert, level, next?, note? }] }`. `cert` is a live slug (in `_manifest.js`) or a coming-soon slug (in `coming-soon.json`); `level` is `beginner|intermediate|advanced|expert` (one chart row each, empty rows are skipped); `next` lists slugs in the same path this test leads to (one connector each); `note` names an i18n key `roadmap.note.<note>`; `start` is the node that gets the "Start here" badge and pulse (ignored unless live). A cert may sit in several paths. A slug that is neither live nor coming soon is skipped with a build warning, not an error.
- **Text:** every visible string is an i18n key: `roadmap.path.<slug>.name|desc|intro` per path, `roadmap.note.<id>` per note, plus the shared `roadmap.*` UI keys, in `en.js`, `es.js`, `fr.js`. A note states an exam provider's requirement only after checking the provider's own page; anything not verified stays out. Notes last checked December 2026 (`roadmap.notesChecked` says so on the page: update its month when you recheck).
- **Build:** `scripts/build-roadmaps.mjs`, called by `build-seo.mjs`, writes `roadmap/index.html` (hub: one card per path with a mini preview) and `roadmap/<slug>/index.html` (chart, then the same steps as a plain ordered list, disclaimer, other paths) through `buildStaticPageHtml` (consent block, canonical, site OG card, BreadcrumbList + ItemList JSON-LD), adds them to `sitemap.xml`, adds `roadmap` to `STATIC_PAGES`, and writes `js/data/roadmapPaths.js`. Each cert page gets a "Roadmaps with this test" line (`roadmapLinksHtml` in `build-seo.mjs`). The footer links `/roadmap/`.
- **Browser:** the chart is complete HTML in `#seo-static` and reads with JS off. `js/pages/roadmap/initRoadmap.js` (loaded only on these pages) draws the SVG connectors (measured with offsets, so the reveal transforms never skew them), reveals rows and draws connectors on scroll (IntersectionObserver, CSS transitions), highlights a test's connectors on hover or focus, pulses the start node, and adds a read-only completion ring from the stored quiz answers (`qb_<cert>--<domain>`, via `getDomainProgress`). With prefers-reduced-motion everything is static. Below 720px the chart is a vertical timeline. CSS is the "Roadmaps" block at the end of `css/style.css`; `#seo-static` rules at the top of that file carry ID weight, so the roadmap overrides use `#seo-static` too.
- **Add a path:** append it to `data/roadmaps.json`, add its three `roadmap.path.<slug>.*` keys in every language file, run `check:i18n` (then `--accept` after translating), `build:seo`, `audit`.
- **Add a node when a cert goes live:** add `{ "cert": "<slug>", "level": "...", "next": [...] }` to each path it belongs to (and point earlier nodes' `next` at it where it follows them), re-minify, rebuild.

---

## Per-page freshness dates (do not regress to a `TODAY` stamp)

Every generated page's visible byline and `dateModified`/`datePublished` JSON-LD come from real git history, not the day the build ran: `lastCommitDate(relPath)` in `build-seo.mjs` runs `git log -1 --format=%cs -- <path>` for the page's underlying source file (falling back to `TODAY` only if the path has uncommitted changes right now, or git has no history for it yet, e.g. a brand-new page), and `firstPublishDate(key, relPath)` does the same with `git log --diff-filter=A` for a stable `datePublished`, cached in `data/published.json` so it is never recomputed once seeded. `bylineHtml()` shows "Last updated" for anything touched within 365 days and falls back to "Published" (with the original date) for anything older, since claiming a page was "just updated" when it has not actually changed in over a year reads as a manipulated freshness signal, not an honest one, both to a human reader and to Google's recrawl-scheduling.

**Why this matters:** a sitemap or RSS feed where every single page shows today's date on every build is a well-known anti-pattern Google's crawler has learned to discount as a recrawl signal, since it carries no real information about what actually changed. Stamping every page with `new Date()` at build time (which is what `data/build.json`'s `builtAt` and `counts.json`'s `generatedAt` legitimately do, since those genuinely describe "when this build ran," not "when this page's content changed") would silently reintroduce that exact problem for every per-page date if applied to cert/domain pages, `sitemap.xml`'s `lastmod`, or `feed.xml`'s per-item `pubDate`. `llms.txt`/`llms-full.txt` are a deliberate exception: their single whole-file "Last updated" line really is a build-time fact (there is no per-item claim being made there for Google to distrust), so a plain `TODAY` stamp is correct and honest for those two files specifically.

---

## Analytics consent and quiz events (GDPR/EEA — do not regress)

Google Analytics (gtag, `G-YRKFB3WT9C`) is the only tag, gated by **Consent Mode v2**. Google Ads (`AW-17221241617`) was removed 2026-11-11 when the owner stopped running ads: no Ads `config` call, no conversion snippet, no `trackConversion.js`. Re-adding it means one `gtag('config','AW-...')` line in `buildConsentGtagBlock()` and the four hand pages, nothing more. A bot opt-out script before the `gtag.js` load sets `window['ga-disable-G-YRKFB3WT9C']=true` for `navigator.webdriver`, HeadlessChrome, Lighthouse, and crawler user agents, so data-center automation does not inflate user counts. The `<head>` block defines `dataLayer`/`gtag`, calls **two** `gtag('consent','default', ...)` commands — a region-scoped one for EEA/UK (`ad_storage`/`ad_user_data`/`ad_personalization` denied, `region: [...EEA+UK codes]`) and a global fallback for everyone else (same three ad signals plus `analytics_storage` granted by default — opt-in ad consent isn't legally required outside EEA/UK) — restores a prior `qb_consent==='granted'` choice (now also re-granting `ad_storage`/`ad_user_data` on top of `analytics_storage`), *then* loads `gtag.js` once and calls `gtag('config','G-YRKFB3WT9C')`. `analytics_storage` follows the same region split (owner decision 2026-09-06, TODO A3): denied by default in the EEA/UK region list until Accept, granted by default everywhere else, and the banner is only rendered inside the region list. Do not "fix" a non-EEA page that shows analytics granted by default; that is intended. This satisfies the EEA/UK/GDPR consent requirement and Google's EU User Consent Policy. **Never replace it with a bare `gtag('config')`**, and never load a second copy of `gtag.js` or redeclare `function gtag()` for a second tag ID — that duplicates the library and is exactly the bug this section warns against; add another `gtag('config', 'AW-...')` call to the existing block instead.

The whole block (both `gtag('consent','default',...)` calls, the `qb_consent` restore, the single `gtag.js` load, the single `gtag('config','G-YRKFB3WT9C',{send_page_view:false})` call; no Ads config or conversion event since 2026-11-11) is generated by **one** shared function, `buildConsentGtagBlock()` in `scripts/build-seo.mjs`; call it, don't inline it. It's used by all three page-type builders (`buildCertHtml`, `buildDomainHtml`, `buildComingSoonHtml`), so it regenerates consistently across all ~360 generated pages on `build:seo`. It still needs to be kept in sync **by hand** in the pages `build:seo` doesn't touch:

1. Root `index.html` (hand-maintained, `build:seo` does not rewrite its gtag block).
2. `cpa/index.html` (hand-built hub).
3. `privacy/index.html` (hand-built policy page) — also carries the human-readable explanation of this same policy in its "Analytics, ads, and cookies" section; keep that prose in sync with any behavior change here.
4. `404.html` gets the same **region-split consent-default block** (so consent state is consistent even if a visitor lands on a 404 first), and the same single GA `config` line. If Ads is ever re-added, leave its `config`/conversion lines off `404.html`: an error page is not a conversion point.

The banner UI is `js/components/consent/renderConsent.js` (shown only where `needsConsent()` judges the visitor to be in the EEA/UK/CH, by timezone and browser language; elsewhere the head grants analytics and ad measurement by default and no banner renders), rendered from `js/app.js`'s idle callback. Accept → `gtag('consent','update',{analytics_storage:'granted', ad_storage:'granted', ad_user_data:'granted'})` + `localStorage.qb_consent='granted'`; Decline → stays at whatever the region-based default already was (EEA/UK: denied; elsewhere: ad consent and analytics are already granted by default and no banner renders). **The banner's Accept action never grants `ad_personalization`**, only `analytics_storage`, `ad_storage`, and `ad_user_data`. Outside the EEA/UK, `ad_personalization` is granted by the region-split *default* (same as `ad_storage`/`ad_user_data`, per the region-split above); inside the EEA/UK it stays denied permanently, banner or no banner, unless a future change explicitly decides otherwise. Net effect: nothing on this site is currently used to build remarketing or personalized-ad audiences for EEA/UK visitors. `/privacy/` is the policy page (footer-linked; registered in `buildSitemap()` so it survives `build:seo`) and has a "reset cookie choice" control that also revokes `ad_storage`/`ad_user_data` immediately (not just on next load). If you add a new hand-built top-level page that loads gtag, copy `buildConsentGtagBlock()`'s output verbatim (and, if Ads is ever re-added, decide as with `404.html` whether it should carry the Ads lines).

---

## Languages (one file per language, never an un-updated page)

Every string a visitor reads lives in a dictionary, one file per language: `js/i18n/en.js` is the source, and each other language is exactly one file beside it (`js/i18n/fr.js`, ...) with the same keys. Adding a language means adding one file. How it works, how to add a language, and how a cert declares its `lang`/`country` are in [docs/I18N.md](docs/I18N.md).

`data/i18n-lock.json` records, for every language and key, a hash of the English text that translation was made from. That is how the repo knows a translation is out of date, so **never hand-edit the lock**.

Rules, every time visitor-facing wording changes:

1. **Change `en.js` first, then every other language file in the same commit.** Never hard-code a visitor-facing string in a component or in `build-seo.mjs`; add a key.
2. **Run `npm run check:i18n`.** It fails, naming the language and key, when a key is missing from any language, when a template's variables or plural forms differ, when the English changed and a translation was not revisited, or when a value contains an em or en dash.
3. **After actually updating a language's translations, run `node scripts/check-i18n.mjs --accept <lang>`** (or `--accept <lang>:key1,key2`) to record them as current. Never run `--accept` to silence the check without revisiting the translation; that is exactly the un-updated page this section exists to prevent.
4. **Then `npm run build:seo`**, so every page in every language is regenerated from the updated dictionaries, and `npm run audit`.
5. If you cannot write a translation you trust, do not ship the English change: say so and stop. A page that mixes languages, or a translated page that says something the English no longer says, is worse than a late change.

Do not report a wording change done until `check:i18n` passes with no stale keys in any language.

How to use the dictionaries:

- Read strings with `t(key, vars)` from `js/i18n/t.js`. Values are whole sentences with `{named}` variables; never join translated fragments. Plurals are `{ one, other }` entries chosen on `vars.count`. Format numbers, percentages, and dates with `fmtNum`, `fmtPct`, `fmtDate`, not `toLocaleString`.
- A cert declares `lang` (BCP 47, default `'en'`) and `country` (ISO 3166 alpha-2, optional) in its metadata. Locale is `lang-country` (`fr-CD`), falling back to `lang`. A cert with neither renders exactly as before.
- Language files: no em or en dashes, no emojis, formal address. French uses a narrow no-break space before `: ; ! ? %` and inside guillemets. Do not put an eliding article or preposition right before a variable.
- A non-English cert's metadata, acronyms, services, and questions are written natively in that language against the official programme of that country's exam. Never translate English items. The `difficulty` field stays one of the four English values.
- **Status (checked 2026-12-15):** the pages now read from the dictionaries. `scripts/build-seo.mjs` imports `t`/`loadLang`/`fmt*`, and the browser components (cert, domain, quiz, home, home banner, affiliates, quick search, side tab, share, progress, streak toast) call `t()`. The "What is not wired yet" list in docs/I18N.md predates this; grep for `i18n/t.js` before trusting it. English pages must stay byte-identical: diff the generated output against a baseline build after any change to how the build uses the dictionaries.

---

## Style rules

- **No em-dashes or en-dashes anywhere in rendered output.** This means every `<p>`, heading, title, meta description, JSON-LD string, FAQ answer, cert metadata field (`name`, `tagline`, `about`, `details`, `faq`), `data/coming-soon.json`, `data/salaries.json`, acronym/service lists, and UI strings in `js/`. Use a comma, period, colon, or parentheses instead; use a plain hyphen for numeric ranges (`40-60 questions`). `scripts/build-seo.mjs` runs every generated file through `noDash()` as a safety net, but fix the source too; the sanitizer is not a license to write them. Dashes hide as entities and escapes too (`&mdash;`, `&ndash;`, `&#8212;`, `&#8211;`, `\u2014`, `\u2013`); those count. Verify with `grep -rlE '—|–|&mdash;|&ndash;|&#8212;|&#8211;|\\u201[34]' --include=index.html --include=*.js --include=*.json . ` (must print nothing outside `node_modules` and the `noDash` function itself) before reporting a build done.
- **No emojis** in code, content, or commit messages unless explicitly asked.
- **No prose comments** in JSON. Comments belong in `.md` or code files only.
- One function per file in `js/`; keep files short.
- **Theme-aware colours in every component.** The site has 7 colour themes (`buffet` default, `navy`, `terminal`, `amber`, `classic`, `pink`, `neon`), each light and dark: `<html data-color>` and `data-theme`, stored in `localStorage` `qb_color`/`qb_theme` (`js/utils/applyColorTheme.js`, `applyTheme.js`), tokens in `css/style.css` (`--accent`, `--bg`, `--text`, `--text-mid`, `--surface`, `--border-mid`, `--subtle`, `--nav-bg`, ...). A component that injects its own CSS must take every colour from those custom properties, never a hard-coded hex (`js/components/promoTab/promoTabCss.js` is the pattern, including how it caps accent lightness so white text stays readable on pale accents). Text must meet WCAG AA in all 14 variants: measure the computed contrast in each, do not eyeball one theme. The `neon` theme gives every `a:hover` a white glow (`text-shadow` plus `color:#fff !important`), so card-style links need `text-shadow:none` scoped under their own id. Exception today: the consent banner (`renderConsent.js`) is a fixed dark bar with hard-coded colours.
- The user prefers craigslist-simple UI — no decorative additions.
- When validating, run checks programmatically (Python or Node), not by hand.
- **Never expose the contact email as visible text.** Use a `mailto:` link labeled "Contact us" / "Contact Us →" (the address may live in the `href`, never in the rendered text). Applies to new pages, the footer, and any generated/static template.

### Quiz events (what users do on the questions)

Sent through `js/analytics/trackEvent.js` (one function, no-op without gtag). Params use `splitStorageKey()` to turn the `cert--domain` storage key into `cert` and `domain`.

| Event | Fired from | Params |
|---|---|---|
| `quiz_start` | `initQuiz.js`, once per browser session per cert/domain | `cert`, `domain` (`mix` for mixed), `mode`, `session_size` |
| `question_answered` | `handleAnswer.js`, every answer | `cert`, `domain`, `mode`, `question_id` (`cert/domain#id`), `objective`, `difficulty`, `result` (`correct`/`wrong`), `chosen`, `seconds` |
| `answered_10` | `handleAnswer.js`, once per browser session | `cert` |
| `domain_complete` | `handleAnswer.js`, when every question in a domain has been answered correctly | `cert`, `domain`, `total` |
| `quiz_session_complete` | `renderResults.js`, end of a session | `cert`, `domain`, `answered`, `correct`, `score_pct` |
| `share` | `renderWhatsappShare.js`, WhatsApp share click | `method`, `cert`, `domain`, `placement` |
| `toefl_start` | `js/toefl/startSection.js` | `mode`, `section` |
| `toefl_section_complete` | `js/toefl/finishSection.js` | `section`, `correct`, `total` |
| `promo_click` | `renderPromoTab.js`, click on a sister-site card in the side tab | `site` (the `id` from `js/data/promoSites.js`) |
| `roadmap_click` | `renderRoadmapTab.js`, click on a link in the left Roadmaps tab | `path` (a path slug from `data/roadmaps.json`, or `all` for the hub link) |
| `sudden_death_end` | `js/pages/quiz/sudden/finishRun.js`, once per finished Sudden Death run (a reload of the game-over screen does not resend) | `cert`, `domain` (`mix` for cert-wide), `streak`, `clean` (`true` when no heart broke and no lifeline was used) |
| `party_started` | `js/pages/party/host/createPartyHost.js`, when the host starts a Quiz Party game (Start, or Play again) | `cert`, `mode` (`online` or `pass`) |
| `party_end` | `createPartyHost.js`, once per finished game (the winner screen; a reload of a pass-the-phone winner screen does not resend) | `cert`, `players` (count) |
| `mode_selected` | `selectMode.js` (Supercharge mode links, a `?mode=` landing via `routeMode.js`), `renderCertHeader.js` (the cert hero Start CTA) and `renderDomainActions.js` (the domain page's primary Start/Continue/Retake button) | `cert`, `domain` (`mix` for cert-wide), `mode` (a registry id from `js/data/modes.js`: `practice`, `sudden-death`, `social` or `quiz-party` today). The owner's plan called the test param `test_id`; it is `cert` to match every other event |

Every `trackEvent(` call site is in this table; grep `trackEvent(` after adding one and add its row.

### Supercharge and the mode registry (test page entry)

Simple for everyone, loaded for power users. Every cert and domain page opens with ONE big Start, which already existed before Supercharge: on a cert page it is the hero CTA in `renderCertHeader.js` ("Start mix quiz" / "Continue practicing", the cert-wide mixed quiz at `/<slug>/mix/`); on a domain page it is the primary button in `renderDomainActions.js` (Start Quiz, Continue, or Retake All, made bigger by `.mode-start`). Under it, `js/components/supercharge/renderModeEntry.js` draws the `#mode-entry` block (inside the hero on cert pages, redrawn with every header render; after `#domain-actions` in the domain SHELL in `js/app.js`): small buttons for available `entry` modes ("Make it social" today; Flashcards planned), then the **Supercharge** link (inline SVG bolt, no emoji) that opens a panel. The panel holds the options that used to sit above the Start (questions per session; difficulty on domain pages; `renderModeEntry` draws both pickers) and every available `panel` mode grouped by level. The old dashed "Mixed Quiz: all domains" button on the cert page is gone (`cert.mixBtn` removed): it duplicated the hero CTA.

- **Registry:** `js/data/modes.js`, pure data: `{ id, label (i18n key), level 0|1|2, place 'start'|'entry'|'panel', scopes ['cert','domain'], available }`. `available: false` keeps a mode invisible everywhere (no button, no panel row, `?mode=` falls back). Today `practice`, `sudden-death`, `social` and `quiz-party` are available; the owner's other planned modes are listed with `available: false` and translated labels (`mode.*`). `ownSession: true` marks a mode with its own state, so `selectMode` does not clear the mixed practice shuffle when it is chosen.
- **Levels:** `getSuperchargeLevel()` reads stored progress (`qb_<cert>--<domain>` objects with `answers`, or the old `correct`/`failed` arrays): Level 1 at `SUPERCHARGE_LEVEL1_ANSWERS` (20) answered questions across every test, Level 2 once any domain is `completed` (the same flag `handleAnswer.js` sets with `domain_complete`). A locked mode shows its name and how to unlock it; "Unlock all" (for teachers) appears only while something is locked. Today the panel shows Level 1 with Sudden Death and Level 2 with Quiz Party (locked, with Unlock all, until unlocked).
- **Remembered:** one key, `localStorage.qb_supercharge = { open, unlockedAll }` (`getSupercharge`/`setSupercharge`), kept through the 90-day inactivity reset. With no stored choice, a visitor who already set `qb_session_size` or `qb_difficulty` gets the panel open, so the pickers they use stay in view.
- **`?mode=<id>` (one engine):** `js/app.js` calls `router/routeMode.js` before rendering. On a cert or domain page (the indexed URL) a valid mode sends `mode_selected` and replaces the URL with the quiz that plays it (then `app.js` runs `routeMode` again on the quiz URL so `<body data-mode>` is set; before that fix a `?mode=` link from a cert page played plain practice) (`modeLaunchUrl`: the domain quiz or `/<slug>/mix/`, plus `?mode=<id>` unless it is `practice`; utm and other params kept). On a quiz URL a valid mode stays in the URL and sets `<body data-mode>` for the engine. An unknown or unavailable mode, or `practice`, is dropped from the address bar and the visitor gets plain practice. `setMeta()` strips `mode` from the canonical and `og:url`, and `keepStaticHead()` compares the path only, so mode links never change a canonical. Never add `?mode` URLs to the sitemap, feed, or llms files.
- **Plugging in a future mode:** build its behaviour in the quiz engine keyed on `document.body.dataset.mode` (or its own init under `js/pages/quiz/`), make sure `modeLaunchUrl` gives it the right URL, then flip `available: true` in `modes.js`. It appears as a small button (`place: 'entry'`) or in the panel at its level, `?mode=<id>` starts working, and `mode_selected` reports it. No new route shell is needed while it plays on the existing quiz URLs; a mode with a new path needs its own shell (see SPA route shells above).
- Panel closed by default, no animation (nothing to reduce), `aria-expanded`/`aria-controls` on the toggle, real links and buttons only, 44px tap targets. Colours are theme tokens only: `--text`, `--text-mid` (not `--text-muted`, under 4.5:1 in four variants), `--border`, `--border-mid`, `--subtle`, and `--sc-link` (`--link` mixed 20% toward `--text`, since plain `--link` is 4.16:1 in amber light). Measured 4.5:1 or better in all 14 variants.

### Sudden Death (`?mode=sudden-death`)

The first Level 1 mode, and the base Quiz Party reuses for its last-player-standing round (`pickQuestion.js`, `sdKey.js`). Engine: `js/pages/quiz/sudden/*`, entered from `initQuiz.js` when `<body data-mode="sudden-death">` (before `quiz_start`, so practice code never runs). Plays on the existing quiz URLs: `/<slug>/mix/?mode=sudden-death` (every domain of the cert) and `/<slug>/<domain>/quiz/?mode=sudden-death` (one domain); no new shell.

- **Play:** a rules screen (timer option, records, Start), then questions until a miss ends the run. A right answer shows green for `SD.ADVANCE_MS` and the next one appears. Score = streak ("12 in a row on CompTIA Security+"). Difficulty climbs with the streak from the `difficulty` field (`pickQuestion.js`): easy below 5, medium from 5, medium-hard from 12, hard from 20 (`SD.TIER_AT` in `js/data/suddenDeath.js`), falling back to the nearest tier with unseen questions; the pool starts over when all are seen. Optional 30-second timer per question (`qb_sd_timer`); time up counts as a miss.
- **Hearts and lifelines:** every 5 right in a row earns a heart (max 3); a miss breaks a heart instead of ending the run and shows the full explanation before Next. Lifelines once each per run: 50/50 (hides two wrong answers), Skip (new question, no penalty), Hint (first sentence of the correct explanation, `utils/firstSentence.js`).
- **State:** one run object in `sessionStorage` `qbs_sd_<cert>--<domain|__mix__>` (current question, its 50/50 and hint, timer deadline, hearts, pending explanation), so a reload resumes the same question and cannot reroll it. A finished run's game-over screen is shown again only on a reload of that same history entry (`history.state.sdOver`); a fresh visit gets the rules screen.
- **Progress decision:** Sudden Death never writes practice progress (`qb_<cert>--<domain>` answers, `completed`, session order, `qb_streak`, `question_answered`), so domain stats, Retake Failed/Passed, domain completion and the Supercharge level count are unchanged by it; it is a game over a mostly-easy-first sample, and counting it would inflate "correct" and could mark domains complete. Every miss (heart-saved or final) goes to the existing review pile with `storage/addToReview.js`: added (never toggled off) to the domain's flags (`qb_flags_<cert>--<domain>`, the domain page's "Review Flagged") and counted in `qb_errs_` (Weak Spots).
- **Game over:** streak, honest tally ("2 misses saved by hearts. 3 lifelines used." or "Clean run"), records kept apart in `localStorage.qb_sudden_best = { "<cert>--<domain|__mix__>": { clean, help } }` (clean = no heart broken and no lifeline used; survives the 90-day reset), Beat your record, WhatsApp share (`renderWhatsappShare` with its `custom` text; link `/<slug>/mix/?mode=sudden-death&utm_source=whatsapp&utm_medium=social&utm_campaign=sudden_death`, or the domain quiz), then the question that ended the run with its explanation, the copy-credit marker, and a link to its domain page. Strings are `sd.*` keys in every language. Colours are tokens only (`--text`, `--text-mid`, `--border-mid`, `--subtle`, `--sd-link` = `--link` mixed 20% toward `--text`), measured 5.37:1 or better in all 14 variants; no animation.

### Quiz Party (`?mode=social`, `?mode=quiz-party`, `/party/`)

"Make it social": a game-show style party for 2 to 8 players (best with 4 to 6) on any test, our own name and look (no TV show names, boards, music or catchphrases; hard questions are tagged "Spicy"). Engine: `js/pages/party/*` (`engine/` pure state, `net/` PeerJS, `view/` HTML, `host/`, `join/`), rules in `js/data/party.js`. Strings are `party.*` keys in every language.

- **Two doors, one engine:** `social` ("Make it social", `place: 'entry'`, level 0) is the small button under Start for everyone; `quiz-party` (Level 2 in Supercharge) is the same lobby. `social` opens with the plain Rounds format selected, `quiz-party` with the Board selected; everything stays changeable in the lobby. Both play on the existing quiz URLs (`/<slug>/mix/?mode=social`, `/<slug>/<domain>/quiz/?mode=...`), entered from `initQuiz.js` (`host/initPartyHost.js`), so no new host shell. `ownSession: true`, so the mixed practice shuffle is untouched.
- **Play:** the host phone runs the game (`host/createPartyHost.js` keeps the only state; `engine/partyAct.js` applies every action in arrival order). Online: a 3-second countdown, then every phone shows the same question; the first right answer to reach the host wins the points (easy 100, medium 200, medium-hard 300, hard 400 from `difficulty`), a wrong tap locks that player out of the question, and it closes on a right answer, when everyone has answered, or after 20 s. The host presses Next after each reveal (right answer, who picked what, the right answer's explanation, live scores). Rounds: 5, 10 or 15 questions, easiest first. Board: categories across the top (the test's domains on a cert-wide party, a domain's objectives on a one-domain party, numbered sets if a domain has too few objectives), points down the side, built from the JSON; whoever answered first picks next (the host can always pick, so a dropped player never stalls it). Optional finale, Last player standing: Sudden Death rules (one miss and you are out, difficulty climbing through `sudden/pickQuestion.js`), nobody goes out when everyone still in misses, the survivor earns 500. Then the winner screen (Play again, change players, back to the test).
- **Pass the phone:** one phone, players take turns ("Pass the phone to Ana" screen before each turn), questions rounded up to full laps, finale in laps. No network at all (the questions are loaded before the lobby), and the game is kept in `sessionStorage` `qbs_party_<cert>--<domain|__mix__>` so a reload resumes it. Online games are not resumable (a host reload ends the room).
- **Connection:** `net/openHostNet.js` registers `quizbuffet-party-<CODE>` (4 characters, no I/L/O/0/1; a taken code gets a new one) on the free PeerJS cloud signaling server (0.peerjs.com); players connect straight to the host over WebRTC data channels (`serialization: 'json'`). ICE is `PARTY.ICE`, Google's public STUN only; passing our own config also drops PeerJS's default TURN servers. No room within 15 s, or nobody joined after 15 s: "Try the same Wi-Fi" plus a button to switch to pass the phone; a player who cannot reach the host gets the same advice. PeerJS 1.5.5 is vendored at `js/vendor/peerjs/peerjs.min.js` (MIT, `LICENSE` beside it, source map comment removed) and loaded by a script tag only when someone picks Play online; no CDN at runtime.
- **Joining:** `/party/` (SPA route `party` in `js/app.js`, init `join/initPartyJoin.js`) has a room code box and a nickname box; `?code=` fills the code, and `?lang=` (added when the test is not English) sets the UI language. Nothing connects until Join. The lobby shows the code, the address, and a QR code of `/party/?code=<CODE>[&lang=..]&utm_source=party&utm_medium=qr`, drawn in the browser by the vendored `js/vendor/qrcode/qrcode.mjs` (qrcode-generator 2.0.4, MIT; no image service). The QR is the one fixed-colour element (black on a white quiet zone, so cameras read it in every theme). A player's phone keeps no game state: it draws the views the host sends (`engine/partyView.js`, never the right answer before the reveal) and sends back taps; a player who drops can press Join again and is reattached by a per-tab id. `build-seo.mjs` writes `party/index.html` with `buildPartyShellHtml()` (noindex, canonical to the home page, site card); `check-canonicals.mjs` (`TOP_SHELL_PARENT`) and `audit.mjs` check it as a shell whose parent is the home page. A cert slug may never be `party` or `progress` (the build throws).
- **Privacy:** a one-line notice under Play online and under Join names PeerJS and says it sees the IP address, before anything connects; `/privacy/` has a "Quiz Party" section. Only nicknames are shared with other players (remembered locally in `qb_party_name`); GA4 gets only `party_started` and `party_end` (counts, never names, answers or codes).
- **Progress decision:** like Sudden Death, a party never writes practice progress, review flags or `question_answered` (the answers belong to several people on one phone). Question text and the reveal carry the copy-credit marker.
- **Testing note:** this Mac's application firewall blocks WebRTC between headless Chrome peers, so online play was verified with an in-memory stand-in for `window.Peer` (BroadcastChannel between pages) plus the real PeerJS server for room registration, wrong-code and timeout paths. Before trusting a change to the network code, try two real phones on the same Wi-Fi.
- Colours: theme tokens only (`--text`, `--text-mid`, `--border`, `--border-mid`, `--subtle`, `--surface`, `--bg`, and `--party-link` = `--link` mixed 20% toward `--text`), every party text 4.5:1 or better in all 14 variants. The shared `.next-btn` and `.answer-key` styles it reuses are below 4.5:1 in a few variants (for example white on the buffet dark gold button, 2.58:1); that is the site-wide quiz style, not a party colour.

### "More from us" side tab

`js/components/promoTab/*` draws a pull-out label on the right edge that opens a drawer of links to the owner's sister sites. The sites are data in `js/data/promoSites.js` (links carry `PROMO_UTM`); every visible string is an i18n key (`promo.*` in `js/i18n/en.js` and every other language file), so a new site means a `promoSites` entry plus its `promo.<id>.desc`/`promo.<id>.meta` keys in every language. It is rendered from `js/app.js`'s idle callback (and redrawn on a language change). `syncPromoTab.js` hides it with the same rule as the quick-search pill and the Roadmaps tab, all three calling `js/utils/sideUiHidden.js`: on the SPA quiz route (`body[data-page="quiz"]`, first question through results, which includes a Quiz Party host) and the Quiz Party join page (`body[data-page="party"]`), on the TOEFL test (`#toefl-app`), and while the cookie banner (`#qb-consent`) is open. Change the rule in that one file. It peeks out once per browser session (`sessionStorage.qb_promo_peek`, never with reduced motion). Its only analytics event is `promo_click`.

### Roadmaps tab (left edge)

`js/components/roadmapTab/*` is a second pull-out tab, on the LEFT edge so it never meets the "More from us" tab (right edge) or the bottom search bar (both tabs stop 76px above the bottom). Same mechanics and look family as `promoTab` (hover, tap, focus open it; Escape, outside tap, close button tuck it), no automatic peek. Its drawer lists every roadmap path from `js/data/roadmapPaths.js` (GENERATED by `build-roadmaps.mjs`) plus the `/roadmap/` hub; the list items stagger in when it opens (not with reduced motion). Strings are `roadmap.*` keys. Hide rule: the quick-search pill, the promo tab, and this tab all call one function, `js/utils/sideUiHidden.js` (quiz route, TOEFL test, cookie banner open); `syncRoadmapTab.js` also hides it on `/roadmap/` pages. Change the rule in that one file. Its only analytics event is `roadmap_click`. The tab label's two gradient stops are capped at oklch lightness .52, measured at 4.5:1 or better for its white text in all 14 theme variants (the promo tab's lower stop is capped at .6, about 4:1).

Params only appear in GA4 reports after they are registered as custom dimensions (Admin > Custom definitions). Never send question text or answer text; the ids are enough to look them up in the repo.

### Copy credit and per-question deep links

Copying is never blocked. `js/components/copyCredit/initCopyCredit.js` (started at the top of `js/app.js`) listens for `copy` and, only when the selection touches an element marked `data-qb-q="<cert>/<domain>/<id>"`, keeps the selected text and HTML exactly as selected and adds one line under it, `copy.credit` ("From QuizBuffet.com: {url}", an i18n key in every language), setting both `text/plain` and `text/html` and calling `preventDefault` only then. Selections in inputs, textareas, or contenteditable, and selections with no quiz content, are left to the browser. The marker comes from `questionRefAttr(question)` (mixed quizzes use the question's own `_storageKey` domain) on the question text, code block, answer buttons, explanation block, and the results and domain-complete rows; `build-seo.mjs` puts it on each static `.seo-sample-q`. A new screen that shows question content should carry the marker too. `.question-text` and `.explanation-item` are selectable on purpose (the answer buttons stay `user-select:none` as tap targets). The link is `https://quizbuffet.com/<cert>/<domain>/quiz/?q=<id>&utm_source=copy&utm_medium=referral` (no GA4 event: the utm shows in GA4 acquisition). `?q=<id>` is a real deep link: `initQuiz.js` (single-domain mode only) reads it with `takeDeepLinkId()`, which drops `q` from the address bar but keeps the utm params for the `page_view`, clears the results and pending-explanation screens, and `pinQuestion()` moves that question to the current position of the saved session order, so the session opens on it and continues normally. The quiz shell's canonical (its parent domain page) is unchanged by the query.

### Page views and the static head (do not regress)

- `gtag('config', 'G-YRKFB3WT9C', { send_page_view: false })` on every page; the only `page_view` sender is `js/analytics/sendPageView.js`, called by `js/app.js` after each route's `init()` has set its title (and on static pages). Removing `send_page_view: false` double-counts every landing.
- `setMeta()` and `setJsonLd()` do nothing on a first load of a pre-rendered page (`keepStaticHead()`: canonical equals this URL and no in-app navigation yet), so the build-time title, description, and JSON-LD (FAQ, breadcrumbs, organization) are what Google renders. After any in-app navigation (`window.__qbNavigated`, set by the popstate listener) the SPA owns the head and `setJsonLd` removes any other JSON-LD block.
