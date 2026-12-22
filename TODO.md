# QuizBuffet TODO

Audit date: 2026-09-06. Site ranks around position 68 for head terms. Search Console shows impressions on ~250 queries and 0 clicks. Ads campaign is about to start.

Scope (owner decision 2026-09-06): this list is about visibility (search, ads, brand, off-site). The question banks, answers, explanations, and app behavior are final and tested; nothing here may change them.

Renumbered 2026-09-06 after removing every completed, decided, and out-of-scope item. Analysis notes are kept at the end for reference.

Priority key: **P1** = do before ads spend. **P2** = next 30 days. **P3** = ongoing.
After any change to `scripts/build-seo.mjs` or cert metadata: run `npm run build:seo` and `npm run audit`, then spot-check one cert page, one domain page, and the home page. The deploy workflow stamps the service worker version automatically.

---

Sections:
A. Analytics setup (P1, owner action in GA4)
B. Home page (P1)
C. Technical SEO and performance (P2)
D. Authority and off-site (P2/P3)
E. Process and maintenance (P3)
L. Content: build out coming soon, then new certs (owner decision 2026-12-04)
M. Open items from the 2026-12-18 session
N. Next features: owner plan v21 (2026-12-18)
F. Search Console page analysis (2026-09-06)
G. Search Console country analysis (2026-09-06)
H. Search Console device analysis (2026-09-06)
I. Search Console daily trend analysis (Jun 5 to Sep 4, 2026)
J. SERP inspection of quizbuffet.com/cpr-aed/ (2026-09-06, Google, Stonecrest GA)
K. Brand query: "quiz buffet" does not return the site (2026-09-06)

---

## A. Analytics setup (P1, owner action in GA4)

Google Ads is no longer used (removed 2026-11-11). The site now sends quiz events to GA4 (see CLAUDE.md "Quiz events") and keeps headless browsers, Lighthouse, and crawlers out of GA4.

### A1. Register the event parameters as custom dimensions
GA4 > Admin > Custom definitions > Create custom dimension, scope "Event", one each for: `cert`, `domain`, `mode`, `question_id`, `objective`, `difficulty`, `result`. Add `seconds` and `score_pct` as custom metrics. Also add `path` (from `roadmap_click`, the left Roadmaps tab, added 2026-12-18) and `site` (from `promo_click`). Until this is done the events arrive but the reports cannot break them down by cert or question.

### A2. Mark the key events
GA4 > Admin > Events: mark `quiz_start`, `answered_10`, and `domain_complete` as key events. `answered_10` is the best single signal that a visitor is a real person studying.

### A3. Build two Explorations
- Free form: rows `cert`, `domain`; values event count of `question_answered`, filtered by `result`. Shows which certs and domains people practice and where they miss most.
- Free form: rows `question_id`; filter `result` = wrong; sort by count. The hardest questions on the site.

### A4. Exclude data-center traffic already recorded
The bot opt-out applies from now on. For the October and November data, add a comparison excluding City = Ashburn and Boardman (AWS data centers) and the Xinjiang cities when reading reports.

---

## B. Home page (P1)

### B1. [PARTIAL: logo added; sameAs stays empty until D3 (social profiles) exists] `Organization` schema
`index.html` JSON-LD has `"sameAs": []`. Fill with real profile URLs once K4 is done. Add `"logo"` pointing at a 512px PNG (`/android-icon-192x192.png` is acceptable now).

---

## C. Technical SEO and performance (P2)

### C1. Owner action after recrawl. In Search Console: request indexing for the home page, /practice-tests/, /guides/, and the 16 section-C cert pages; check Pages for "Crawled, currently not indexed" on domain pages two weeks after; confirm the FAQ and Breadcrumb enhancement reports show no errors; resubmit the sitemap once.

---

## D. Authority and off-site (P2/P3)

At position 68, authority is the ceiling once on-page is fixed. Nothing in the repo addresses this.
### D1. Community listings
Post the specific domain quiz (not the home page) where the question is already being asked: r/CompTIA, r/AWSCertifications, r/cissp, r/ITCareerQuestions, r/Truckers (CDL), r/EMS and r/nursing (BLS/CPR), r/Cosmetology, r/barbers, r/personaltraining, r/Accounting (CPA), r/loanoriginators (MLO), r/drones (Part 107). Ask moderators to add the site to subreddit wikis and sidebars.

### D2. Answer questions with links
Quora, Reddit, and Stack Exchange threads on "free X practice test". Two or three per week. Link to the exact domain page that answers the question.

### D3. Social profiles
Create X, LinkedIn page, and YouTube (short "5 questions in 60 seconds" clips per cert). Fill `sameAs` (E7).

### D4. Non-English demand
ITIL queries in Spanish and Portuguese ("examen itil quiz", "simulado itil"). Later: translate the ITIL and CCNA intro copy and FAQ into es and pt-BR under `/es/itil-foundation/` with `hreflang`. Only after English is ranking.

### D5. Per-state pages
Real estate, cosmetology, barber, and MLO are state-licensed. "georgia real estate practice test" is already appearing. Add state variants (`/real-estate-license/georgia/`, `/texas/`, ...) generated from a state table (exam vendor, question count, passing score, fee) with the same question bank plus state-specific FAQs. Large long-tail opportunity; do after the core is fixed.

---

---

## E. Process and maintenance (P3)

### E1. Ship weekly
No commits between mid-June and September. After D1, lastmod dates are honest, so they only help if content actually changes. One domain fill or one guide per week is enough.

### E2. Monthly Search Console export
Save the top-queries CSV to `docs/gsc/YYYY-MM.csv`. Use it to pick the next FAQs and guides. Compare click-through by page after each title change.

### E3. Keep this file current
Check off items with the commit hash that closed them. Delete items that turn out to be wrong rather than leaving them unchecked.

---

---

## L. Content: build out coming soon, then new certs (owner decision 2026-12-04)

The owner reopened content work on 2026-12-04: existing live banks stay final, but coming-soon certs are now built one at a time (scaffold, SYN/SYN-ACK/ACK per domain, validator to 0, flip live per CLAUDE.md).

### L1. Build the coming-soon certs, one at a time
Order follows `data/coming-soon.json` (65 entries on 2026-12-19, CNA first).

### L2. New certs to add to coming soon (shortlist)
Only add to `data/coming-soon.json` when work is about to start, so the site does not carry more empty stub pages. Verify the current exam code on the vendor page before scaffolding.

| Cert | Issuer | Fits next to |
|---|---|---|
| CDL HazMat (H) endorsement | FMCSA / state | cdl-class-a |
| CDL Tanker (N) endorsement | FMCSA / state | cdl-class-a |
| CDL Passenger (P) and School Bus (S) endorsements | FMCSA / state | cdl-class-a |
| ACLS | AHA | bls, cpr-aed |
| PALS | AHA | bls, cpr-aed |
| PTCB Pharmacy Technician (PTCE) | PTCB | healthcare |
| FINRA SIE | FINRA | finance |
| Enrolled Agent (SEE, Parts 1-3) | IRS / Prometric | cpa-reg, cpa-tcp |
| CISA | ISACA | isc2-cissp, cpa-aud |
| CISM | ISACA | isc2-cissp |
| CompTIA Linux+ (XK0-006, not the retired XK0-005) | CompTIA | CompTIA line |
| CompTIA SecurityX (CAS-005) | CompTIA | comptia-cysa-plus, comptia-pentest-plus |
| Home Inspector (NHIE) | EBPHI | real-estate-license |
| TOEFL iBT, Reading and Writing only (owner request 2026-12-09) | ETS | english, test prep |

TOEFL note: the site is text-only multiple choice, so it can cover Reading and the sentence-level Writing tasks, not Listening or Speaking, and must be sold as a Reading and Writing practice test. ETS changed the TOEFL iBT format in January 2026; confirm the current task types and 1-6 band scoring on ets.org before scaffolding, and write original passages only.

Air Brakes is not on the list: it is a restriction, not an endorsement, and is already the `air-brakes` domain of cdl-class-a.

Considered and skipped (2026-12-04): CKA (hands-on lab exam, not multiple choice), NCLEX-RN/PN (Next Generation item format, high medical-accuracy risk, UWorld dominance), CFA (large curriculum that changes yearly), notary (only about a dozen states test), OSHA General Industry and HAZWOPER (training courses, no exam), multi-state real estate clones (see D5; state law needs per-state verification).

---

## M. Open items from the 2026-12-18 session (IELTS, Texas DPS, Roadmaps)

Shipped that session: IELTS (600), Texas DPS permit test (800), the /roadmap/ hub with 18 paths and the left-edge Roadmaps tab (commit 5026dafd4). These are what was left.

### M1. Owner decisions waiting
- AZ-500: Microsoft retired the exam on 2026-08-31. Owner decision 2026-12-19: keep it in coming-soon as it is.
- English California motorcycle test: the English handbook DL-665-R2-2024 is in Downloads (tagged Green); build only on a yes.
- `Using-the-NextGenNCLEX-Test-Bank-for-Students.pdf` and the Faculty .pptx in Downloads are how-to guides for Maryland's bank, not exam content. Tag them Green or leave them.

### M2. Roadmaps
- Five coming-soon certs fit no path (salesforce-administrator, shrm-cp, google-ux-design-certificate, adobe-certified-professional-photoshop, autodesk-certified-user-autocad). Add a "Design and business" path when the first of them is built; `audit` fails on a live cert in no path.
- Notes left out as unverified: CEH eligibility (eccouncil.org answered 403), Cisco CCST Cybersecurity (official page 404), CISSP one-year waiver and Associate of ISC2 route, the CDL note. Recheck the vendor pages and add a note only once confirmed; update `roadmap.notesChecked`'s month when you recheck (last December 2026).
- Two non-cyber notes (CPA core then one discipline) rest on the AICPA structure, not a page fetched that day. Confirm on aicpa-cima.com.

### M3. Contrast and small bugs found by the roadmap work
- Fixed 2026-12-22: the "More from us" tab label's two gradient stops are capped at oklch lightness .5, like the Roadmaps tab.
- Fixed 2026-12-19: `#seo-static a` now uses `--link` mixed 20% toward `--text` (5.61:1 or better in all 14 variants; was 2.82:1 in terminal dark).
- The promo drawer's max-height has no effect; only matters if its content grows.
- Fixed: every live test has a concepts file (`js/data/services/<slug>.js`, checked 2026-12-22 for all 133).
- Fixed 2026-12-19: `.next-btn` (and `.not-found-btn`, `.fc-cta`, `.toefl-btn-main`, `.skip-link`) take `--btn-text` (white, or the theme `--bg` on the gold and neon buttons); amber dark and pink dark hovers go darker instead of lighter. `.answer-key` uses `--text-mid` mixed 25% toward `--text`. Lowest now 4.64:1 (pink dark Next), was 2.05:1.
- Make it social online play: owner tested it on real phones on 2026-12-19 and it works. Still untested: the Metered TURN relay (off until the owner sends the app name and API key).
- Long answers (some comptia-security-plus and ceh answers run 700 to 2,000 characters, some with em dashes) scroll in the game screen. Owner decision 2026-12-19: leave them as they are.
- Fixed 2026-12-19: below 760px `#mode-entry` and `#offline-save` get 18px side padding and `#home-saved` 18px side margin (below 800px), so the side tabs no longer cover them at 360, 390 and 430 px. Other page text still passes under the tabs while scrolling.

### M4. Texas DPS permit test
- DL-7 (rev. January 2026) still says every vehicle is inspected yearly. The bank follows HB 3297 instead (no safety inspection for non-commercial vehicles since 2025-01-01, emissions test in 18 counties, $7.50 replacement fee). When DPS revises DL-7, recheck the vehicle domain (ids 145, 149, 164, 170, 174, 176, 182, 188, 194, 197, 202, 206, 207).
- Bexar County's emissions start date (DPS said 2026-11-01) was not confirmed live; questions name other emissions counties.
- The number of questions on the real Class C knowledge exam is on no DPS page found, so `exam.questions` is left out. Add it if DPS publishes it.
- DL-7 defects to watch in a new edition: the garbled Chapter 11 crash-report sentence, and "Table 17" for school bus penalties (it is Table 15).

### M5. Dash check
- Fixed 2026-12-22: the CLAUDE.md dash grep quotes its patterns and leaves out the question banks and chunks; it runs in zsh and bash.
- Many question JSON files under `data/certifications/` and `data/cybersecurity/` contain em or en dashes. The build's `noDash` cleans the output, but the sources break the style rule. Since question data is final, decide whether a mechanical dash-only pass is allowed.

---

## N. Next features: owner plan "QuizBuffet Career Roadmaps v21" (2026-12-18)

Source: the owner's PDF "QuizBuffet Career Roadmaps v21.pdf" (Downloads). It overrides the visibility-only scope above for these features. Build in this order (plan section 12):

1. "From QuizBuffet.com" line added to every copy of quiz content, with a link to that question carrying ?utm_source=copy (plan section 29). Do not block copying.
2. Supercharge: test pages stay simple (one Start button, small Flashcards and "Make it social"); a Supercharge link opens the other modes, unlocked by playing, with "Unlock all" (section 25).
3. Quiz Party, "Make it social": live play with friends over WebRTC, room code and QR, pass-the-phone fallback; build Sudden Death first and reuse it as the last-player-standing round (sections 18, 21, 30). Own name and look, nothing from TV shows.
4. Daily challenge: same 10 questions for everyone by UTC date, share grid, streaks on the phone (section 19).
5. Flashcard mode from the same JSON, spaced repetition on the phone (section 16).
6. Embed widget: noindex /embed/<test>/ iframe plus a plain text backlink outside the iframe (section 14).
7. Offline PWA: "Save this course" caches one test's JSON and the quiz engine (section 11).

Also in the plan, not yet ordered: career roads with job titles at every stop and a "build a project" step, extending /roadmap/ (sections 1 to 6; job skills from O*NET, pay from BLS with the year shown); "What can I do with Python?" language pages; versus pages, about 20 pairs, only where both tests are live (section 15); "Report this question" as a GA4 event, no typed text (section 13); Word Scramble (20); teacher links (22); progress map and ready meter (23, 31); mode buttons and ?mode= URLs with canonical to the test page (24); "Beat my score" links (26); "Ask a friend" on WhatsApp per question (27); Listen mode with speechSynthesis (28); "How to book it" pages only for popular tests (17); copyright line in the footer (10). Every new GA4 event gets a row in the CLAUDE.md events table and a custom dimension (A1).

---

## F. Search Console page analysis (2026-09-06)

Top pages by impressions: cpr-aed 205 (4 clicks), aws-developer-associate 205, quickbooks-proadvisor 160, comptia-project-plus 103, isc2-cissp 55, comptia-pentest-plus 54, comptia-security-plus 54, nmls-mlo 53, itil-foundation 40, bls 30, microsoft-az-104 24, forklift 23, nasm 21, cpa-far 19, home 19, osha-30 18, osha-10 18, cpa-aud 13.

### F1. Cert pages carry all the impressions; domain pages carry almost none
273 domain pages share roughly 60 impressions in total, and most have zero. Google has indexed them but does not consider them answers to anything. Causes: titles are the cert template plus a domain name (no query language), ~300 words, 3 sample questions, and near-identical structure across 273 pages. Fixes are B3, G1, G2, G3. Prioritize the domain pages that already show impressions: cpr-aed/aed-operation, cpr-aed/adult-cpr, cpr-aed/assessment-and-recognition, cpr-aed/special-situations-and-recovery, faa-part-107/operations-over-people, cpa-aud/forming-conclusions-and-reporting, cpa-far/select-balance-sheet-accounts, bls/pediatric-bls-children-and-infants, aws-solutions-architect-associate/design-high-performing-architectures, cdl-class-a/combination-vehicles, osha-10-construction/struck-by, nmls-mlo/mortgage-loan-origination-activities.

### F2. The home page barely surfaces (19 impressions, 0 clicks)
For a 51-cert site the home page should be the strongest URL. It has 72 crawlable words and no crawlable cert links (done). Until fixed, do not send ads there (A6).

### F3. CPR/AED is the only page that clicks
Click-through on cpr-aed is 4 of 222 impressions (under 2 percent), which means average position around 8 to 12. It is the closest page to page one. Do C1 first; it is the fastest win on the site.

### F4. AWS Developer Associate: 205 impressions, 0 clicks
Same impression volume as CPR/AED with zero clicks means it sits lower (position 15+). The DVA-C02 title is the likely cause. The title and FAQ fixes are done; a timed mock exam would match the "practice exam" intent but is out of scope for now.

### F5. QuickBooks ProAdvisor: 160 impressions, 0 clicks
Query intent is "is it free". The page title is clipped and does not answer that. C3.

### F6. Pages with impressions but not in the query list
cpa-far (19), aws-security-specialty (11), micropigmentation (9), tattoo-license (9), aws-solutions-architect-associate (9). These have demand the query export truncated. Apply B1/B2 and write FAQs for cpa-far ("far cpa exam", "far exam format") and aws-security-specialty ("scs-c02 practice exam"). Micropigmentation and tattoo share beauty-license intent; use "quiz" and "state board" in titles (C17).

### F7. Domain page slugs that match real queries
- `cdl-class-a/combination-vehicles` (2 impressions) matches "class a combination practice test". `seoTitle`: "CDL Combination Vehicles Practice Test: Free Class A Questions".
- `bls/pediatric-bls-children-and-infants` (3). `seoTitle`: "Pediatric BLS Quiz: Child and Infant Basic Life Support Practice".
- `aws-solutions-architect-associate/design-high-performing-architectures` (3) matches "design high-performing architectures aws". Keep the objective name first in the title.
- `faa-part-107/operations-over-people` (4). `seoTitle`: "Part 107 Operations Over People Quiz: Category 1 to 4 Rules".
- `osha-10-construction/struck-by` (2). `seoTitle`: "OSHA Struck-By Hazards Quiz: Focus Four Practice Questions".
Add these as `seoTitle` overrides when doing B3.

### F8. body-piercing-license and ear-piercing-license each got 1 impression
Body piercing has 0 questions (H2) and is noindexed; the impression is stale. Ear piercing: confirm it has questions and a non-template title.

---

---

## G. Search Console country analysis (2026-09-06)

Totals: about 1,210 impressions, 2 clicks. United States 655 (54 percent), India 112, Canada 71, Netherlands 50, United Kingdom 47, Australia 34, Belgium 32, Philippines 23, Turkey 19, Vietnam 18. EEA countries combined about 115, plus UK 47, so roughly 13 percent of impressions come from places where consent must be denied by default. The other 87 percent are currently denied for no legal reason.

### G1. Consent scoping is confirmed worth doing (done)
87 percent of impressions are outside the EEA and UK. Every one of those visitors currently gets analytics and ads cookies denied and sees a consent banner they do not need. After A2 they are granted by default and see no banner. This directly improves ads measurement (US is the ads audience) and removes a layout element from the first paint for most visitors.

### G2. Google Ads geo-targeting
- Target United States, Canada, United Kingdom, Australia, New Zealand, Ireland only. Use "Presence" not "Presence or interest".
- Exclude India, Philippines, Vietnam, Bangladesh, Pakistan, Indonesia, Turkey, and the MENA countries from paid campaigns. Their impressions are for global IT certs (AWS, CompTIA, ITIL, CISSP) and they will click cheap ads at high volume without converting. Keep them for organic.
- US-only certs (CPR/AED, BLS, CDL, NMLS MLO, real estate, cosmetology, barber, OSHA, forklift, insurance, EPA 608) get US-only ad groups.
- Set the account time zone and currency to US before creating campaigns; it cannot be changed later.

### G3. Say "United States" on US-licensed cert pages
State- and federally-licensed certs (CPR/AED, BLS, CDL, MLO, real estate, cosmetology, barber, tattoo, OSHA, forklift, EPA 608, insurance, FAA) should name the country in the intro and in one FAQ ("Is this the US CPR test?"). It helps Google match US queries and reduces irrelevant impressions from India and the Philippines for those pages. Add a `country: 'US'` field to those cert metadata files and have `build-seo.mjs` render "United States" in the first paragraph and set `"areaServed": "US"` in the JSON-LD.

### G4. India (112 impressions, second market)
Impressions are for AWS, CompTIA, ITIL, and CISSP. Cheap, useful organic traffic. Two small additions per global IT cert FAQ: exam fee in local terms ("$150 USD, paid to AWS through Pearson VUE, available in India") and "Can I take the exam online from outside the US?" (yes, OnVUE). No hreflang, no translation; Indian searchers use English.

### G5. Canada (71 impressions)
Canadian searchers land on US-specific pages that will not match their exam. CPR in Canada is Red Cross or Heart and Stroke Foundation, forklift is CSA B335, CDL is provincial. Later (with K7 per-state pages): add `/cpr-aed/canada/` style variants, or at minimum a one-line note on those pages that the content follows US (AHA, OSHA, FMCSA) standards.

### G6. Netherlands and Belgium (82 combined) are anomalously high
For a US-focused English site, NL and BE at 50 and 32 impressions each exceed Germany (8) and France (4). Likely causes: ITIL and AWS demand (both are large certification markets there), or your own testing traffic. Check Search Console Queries filtered to Netherlands. If it is ITIL, the ITIL page (C13) gains a small "Is ITIL 4 Foundation available in Dutch?" FAQ. If it is your own browsing, ignore.

### G7. Spanish-speaking countries (Mexico 12, Spain 11, Argentina 2, Colombia 1) plus "examen itil quiz"
Small but consistent. Ties to K6. Do nothing until English pages rank.

### G8. No hreflang needed
All content is English for a single market. Do not add hreflang or country subfolders until per-country content exists (O5, K6).

---

---

## H. Search Console device analysis (2026-09-06)

Desktop 1,133 impressions (94 percent), mobile 68 (6 percent), tablet 1. Certification practice-test queries are normally 50 to 70 percent mobile. A 94 percent desktop share means Google is largely not showing the site on mobile, or ranks it much lower there. Some of the top certs (AWS Developer, CISSP, QuickBooks) skew desktop, but not enough to explain this.

### H1. Check mobile Core Web Vitals in Search Console
Open Experience > Core Web Vitals > Mobile. If URLs are "Poor" or "Needs improvement", the causes are J3 (129 KB cert bundle on every page), J4 (155 KB CSS), and J5 (three font families with preloads). Record LCP, INP, and CLS for a cert page and a domain page here before and after those fixes.

### H2. Run the mobile-friendly checks
- Lighthouse mobile on `/`, `/cpr-aed/`, `/cpr-aed/aed-operation/`, and a quiz route (J6). Look specifically for tap targets too close, text too small, and content wider than the screen.
- Check the coming-soon marquee, sponsor block, and empty ad slots on a 375px viewport; anything that pushes the H1 below the fold on mobile hurts.
- Confirm the quiz answer buttons are at least 44px tall on mobile.

### H3. Verify mobile rendering matches desktop
Google indexes the mobile render. Use URL Inspection > Test Live URL > View tested page on a cert page and confirm the FAQ section, domain list, and sample questions are present in the rendered HTML. If anything is hidden on mobile by CSS (`display:none` under a max-width query), Google may discount it.

### H4. Ads implication
Until P2 and P3 are clean, run the first campaigns with a desktop bid adjustment of +0 and mobile at -30 percent, then revisit after mobile vitals improve. A poor mobile landing page experience lowers Quality Score and raises CPC on mobile.

---

---

## I. Search Console daily trend analysis (Jun 5 to Sep 4, 2026)

### I1. No weekday or weekend effect
Mean impressions per day: Mon 12.5, Tue 11.2, Wed 16.3, Thu 14.5, Fri 10.7, Sat 12.0, Sun 14.5. Weekday average 13.0, weekend average 13.2. There is no day-of-week correlation. Do not schedule ads or content around weekdays; volume is flat across the week.

### I2. There is a strong time trend that tracks the commit history
Weekly impression totals:

| Week of | Impressions |
|---|---|
| Jun 8 | 167 |
| Jun 15 | 176 |
| Jun 22 | 107 |
| Jun 29 | 109 |
| Jul 6 | 90 |
| Jul 13 | 79 |
| Jul 20 | 46 |
| Jul 27 | 60 |
| Aug 3 | 64 |
| Aug 10 | 56 |
| Aug 17 | 77 |
| Aug 24 | 110 |
| Aug 31 | 28 (partial, Search Console lags 2 to 3 days) |

The peak (Jun 11 to Jul 2, about 23 per day) starts right after the Jun 6, Jun 14, and Jun 17 commits that added FAQs for Project+, Security+, and AWS Developer and updated titles and descriptions. Then there were zero commits from Jun 17 to Sep 6, and impressions fell 74 percent over five weeks to about 9.5 per day through July and August. Google tested the updated pages, found no further change, and let them drift down. This is the clearest evidence in all the reports that content updates move rankings on this site.

The late-August rebound (week of Aug 24, 110) is seasonal. Certification exam demand rises after Labor Day and at the start of academic terms; it is not from any site change.

### I3. What to do with this
- Ship the section B title changes and the section C FAQs in one deploy, then watch the next two weeks. Expect a bump similar to mid-June, then hold it with weekly changes (E1).
- Add the FAQ to the certs that already carry impressions but have no FAQ: cpr-aed, quickbooks-proadvisor, isc2-cissp, comptia-pentest-plus, nmls-mlo, itil-foundation, bls, microsoft-az-104, forklift-certification, personal-trainer-nasm, cpa-far, cpa-aud, osha-10, osha-30. The three that got FAQs in June (Project+, Security+, AWS Developer) are three of the top seven pages by impressions now.
- Ads timing: the seasonal demand window is open now (late August through October). Start campaigns as soon as section A is done rather than waiting for every P2 item.
- Baseline for measuring the next changes: 9.5 impressions per day (Jul 3 to Aug 24), 16.7 per day in the last full week of August.

---

## J. SERP inspection of quizbuffet.com/cpr-aed/ (2026-09-06, Google, Stonecrest GA)

### J1. Google is rewriting the titles it does not like
On-disk title for the CPR page is "300+ Free CPR/AED Practice Questions, No Signup". Google displays "CPR / AED Certification (CPR/AED) Free Practice Test", which is the H1. Same for NASM ("Certified Personal Trainer (NASM-CPT) - QuizBuffet"), CPA AUD ("CPA — Auditing and Attestation (AUD) - QuizBuffet"), OSHA 30 ("OSHA 30-Hour Construction - QuizBuffet"), and the home page ("QuizBuffet: Free Practice Tests for IT, Cloud, Cybersecurity ..."). Google rewrites titles it judges as boilerplate, keyword-led, or not descriptive of the page. It kept the template only for BLS and ANS-C01. Conclusion: the "N+ Free CODE Practice Questions, No Signup" template is being rejected by Google on most pages, which independently confirms B1. When Google substitutes the H1, the H1 quality matters as much as the title; B4 applies.

### J2. The index is stale: last crawl mid-June to early July
Snippet bylines read "Jun 17, 2026" and "Jul 2, 2026". Those are the visible "Last updated" bylines of the indexed copies. Domain-page titles in the SERP ("Adult CPR — CPR / AED Certification (CPR/AED) Free Practice Test") are from a build older than the current template. Google has not recrawled these pages in two months despite the sitemap claiming every URL changed today. That is the D1 problem in practice: a sitemap where every lastmod is always today gets ignored. After the week-one deploy, use URL Inspection > Request indexing on the 16 section-C cert pages; do not wait for the sitemap.

### J3. Doubled code parentheticals in indexed copies
"Certified Personal Trainer (NASM-CPT) (NASM-CPT) practice test" and "CPR / AED Certification (CPR/AED)" appear in indexed descriptions. The current build has a `codeTag` dedupe, so this is fixed on disk but not in the index. Confirm after recrawl. Also confirm `cert.name` values never embed the code themselves.

### J4. "People also ask" for this query, verbatim
- Where can I find free CPR test questions and answers?
- Can you do CPR and AED training online?
- What to know to pass a CPR test?
- Which comes first, CPR or AED?
Add all four to the cpr-aed `faq` (C1) with these exact phrasings as the `q`. The first one is the site's whole value proposition; answer it in two sentences and name the page.

### J5. Commercial competition on CPR queries
The sponsored results are certification sellers (cprcare.com at $9.99 to $14.95, local AHA class providers). Searchers on "cpr certification" want a card, not practice. For the ads campaign, bid on "cpr practice test", "cpr test questions", "aed quiz", "cpr exam questions", and add "certification", "classes", "near me", "online course", "wallet card" as negative keywords. Same negative-keyword pattern for BLS, OSHA, and forklift, where course sellers dominate.

### J6. Breadcrumbs and favicon render correctly
"quizbuffet.com › CPR / AED Certification" shows the BreadcrumbList is working and the favicon is picked up. No action.

---

---

## K. Brand query: "quiz buffet" does not return the site (2026-09-06)

Searching the domain itself, Google rewrote the query to "quiz buffet" and showed BuzzFeed, Quotev, Sporcle, and ProProfs food-quiz pages. quizbuffet.com was not on page one for its own name. The home page has 19 impressions in Search Console. This is the clearest sign the home page has no authority and the brand is not an entity Google recognizes.

### K1. Why it fails
- **Name collision.** "Quiz buffet" as two words is a generic food-quiz phrase with a decade of BuzzFeed content behind it. The AI Overview treats the query as food quizzes. Nothing on the site ever spells the name as two words, so Google has no reason to connect the query to the domain.
- **Brand missing from the home title.** The B7 rewrite made it "Free Certification Practice Tests: CompTIA, AWS, CISSP, CDL, CPR" with no brand. Fixed today: title is now "QuizBuffet: Free Certification Practice Tests" (og and twitter titles too).
- **No entity signals.** `sameAs` is empty, there is no About page, no social profiles, no listings on Crunchbase, LinkedIn, Product Hunt, or GitHub that name the site. Google builds brand entities from consistent third-party mentions; there are none.
- **Home page is thin and unlinked.** 72 crawlable words, zero crawlable cert links (done). Every cert page links to home only through the nav.
- **Zero external links.** Position 68 site-wide is consistent with no backlink profile at all.

### K2. Fixes, in order
3. Fill `sameAs` (E7) with real profiles: X, LinkedIn company page, YouTube, GitHub org, Crunchbase. Use the exact name "QuizBuffet" and the URL on every profile.
7. Get five to ten external mentions that use the brand name: Reddit wiki entries (D1), a Product Hunt launch, a Hacker News "Show HN", and directory listings. Brand search results move fastest on mentions, not on-page work.
8. Google Business Profile is not applicable (no address). Skip.
9. Track the brand query in Search Console monthly. Target: quizbuffet.com at position 1 for "quizbuffet" within 30 days, and page one for "quiz buffet" within 90.

### K3. Naming consideration
If the brand query still loses to BuzzFeed after S2, the name itself is the problem: "buffet" carries food intent Google will not drop. Options are to lean into a distinct one-word brand everywhere ("QuizBuffet" with a tagline that says certifications in the first three words) or to rename. Do not decide this before S2 has had 90 days.

---

## O. Content updates due (found 2026-12-19)

- CySA+ CS0-003 (our bank) retires in English on 2026-12-22; CS0-004 is live. Decide: new CS0-004 bank.
- Security+ SY0-801 launched 2026-11-17; SY0-701 (our bank) retires 2027-06-11. New SY0-801 bank before then.
- Tech+ (FC0-U71) replaced ITF+ (FC0-U61, our bank), retired 2025. Decide: new Tech+ bank or retire the page.
- Done 2026-12-19: price and date changes are dated values (`{ now, on, then }`, `scripts/lib/resolveDated.mjs`, CLAUDE.md "Dated changes") and switch on their own at the first build on or after the date: NCLEX fee (US/Australia $350, Canada $570 CAD) 2027-02-01 in `nclex-rn` and `nclex-rn-fr`; NMLS test fee $120 2027-03-01; CCNA v2.0 2027-02-03 (about, a FAQ item and a booking step that drop out, versus note); AHIMA CCS fee $309/$409 2027-01-01; versus notes for CySA+ (2026-12-22), CISSP (2027-04-15), Security+ (2027-06-11). `.github/workflows/scheduled-rebuild.yml` rebuilds, commits and deploys on those dates. After each date, still recheck the official page.
- Done 2026-12-19: ITIL 4 Foundation cost is now PeopleCert's US$690 exam bundle (exam alone not listed); CCST validity (5 years from 2025-07-15, earlier ones for life) added to all three CCST certs.
- Done 2026-12-19: flashcard backs go through `js/pages/quiz/flash/cardExplanation.js` (27,030 of 73,876 correct-answer explanations change on the card: 23,477 "This is the correct answer.", 3,528 leading "Correct."/"Correcto.", 26 with a choice letter). JSON untouched.
- Done 2026-12-19: generator scratch notes removed and 64 wrong keys fixed (NASM 106 questions, CPA all sections, CEH, cosmetology, Network+, FAA); still worth an expert look: CPA SALT cap and bonus depreciation questions under the 2025 law (pin the tax year), CEH #51 payload, NASM #564, #575, #611. Owner check 2026-12-21: REG individuals #14 correct; #16 fixed (tax year 2024 pinned, B no longer a second right answer); CEH web-app #51 correct; NASM #575 correct; NASM #564 wording tightened (secondary iron overload, often called hemochromatosis); NASM assessment #611 key rewritten to NASM's feet-turn-out table and the stem moved to the overhead squat assessment (objective 7.3), where that table applies.
- Found by that scan, owner decision: some cpa-bar, cpa-reg and cpa-tcp correct explanations carry generator scratch work ("Let me check", "Hmm", "Setting correct = 'b'", "Actually the correct answer should be"), e.g. cpa-bar/business-analysis #11, #13; cpa-reg/taxation-of-property-transactions #8; cpa-tcp/entity-tax-compliance #22, #24, #31, #48, #50; cpa-tcp/property-transactions #8. Their keys may be wrong too; they need a content fix, which the card cleanup cannot do.
- Done 2026-12-19: Daily Challenge plays in the shared game screen (`dailyFrame.js` over `openGameScreen`, `.dl-full`/`dl-lock` removed); `/progress/` radar charts are plain SVG (no d3 CDN, work offline, output byte-identical); `/daily/` is in the offline core and reloads offline.

## P. Regenerate template-built question banks (LOW PRIORITY, owner 2026-12-19)

Owner decision 2026-12-19: style is not a reason to rewrite. If a question and its marked answer are correct, it stays: students are learning from it. Only a wrong key, a wrong fact or a missing right choice needs a fix. Do the rewrite below only if time allows; the template banks' known faults are giveaway answers and repetition, not wrong answers.

The 2026-12-19 quality sweep cut validator issues from 77,033 to 158; everything left is in banks built from term-list templates, which editing cannot fix. In them the stem names a term and the right answer is the only choice starting with that term (pass by word-matching), the same definition is reused as an answer in many questions, the explanation repeats the answer ("This is the correct answer."), wrong-answer explanations are just that choice's definition, and there are no exam-style scenarios. Rewrite with the generator workflow used for CySA+ CS0-004 (docs/QUESTION-PROMPT.md, SYN/SYN-ACK/ACK, 100-question batches, validator to 0, length-rank and position checks). Keep each file's question count and `id` values so stored progress stays valid; the terms lists (concepts, acronyms) stay as the coverage basis.

Order (traffic first): 1. comptia-a-plus-core-1, comptia-a-plus-core-2, cisco-ccna. 2. comptia-itf-plus, comptia-cysa-plus (CS0-003, retires 2026-12-22: consider retiring instead), comptia-pentest-plus, comptia-data-plus. 3. aws-cloud-practitioner, aws-solutions-architect-associate, aws-solutions-architect-professional, aws-ai-practitioner, aws-ml-engineer-associate, aws-genai-developer-professional, aws-data-engineer-associate and aws-advanced-networking-specialty (these two: only reused bare service-name distractors, explanations mostly fine), microsoft-az-104 and isc2-cissp (wrong-answer explanations generic), microsoft-az-900, itil-foundation ("Identify the missing word(s)" stems repeat the answer).

Duplicate stems / answers at the sweep (2026-12-19): A+ Core 2 590/9,608; PenTest+ 1,134/6,450; A+ Core 1 817/5,560; CySA+ 753/4,800; Data+ 185/3,000; ITF+ 656/2,444; CCNA 390/2,400; AWS GenAI 435/1,950; SAA 358/1,800; SAP 507/1,515; AI Practitioner 267/1,496; ML Engineer 284/1,496; Data Engineer 0/1,292; Adv Networking 58/1,228; Cloud Practitioner 219/1,200; AZ-104 263/949; ITIL 176/788; AZ-900 203/631.

Also from the sweep: difficulty in Network+, Cloud+, Security+ and a few files was rebalanced by a load-score proxy (about 1,400 questions moved, spot-checked only); recheck by reading when time allows.

## Q. User Growth Plan v20 (owner, 2026-12-19)

Source: "QuizBuffet User Growth Plan v20.pdf". In progress 2026-12-19 (agents): #1 sample questions + acronym list in the HTML of every cert page, CEH-style domain weight mismatch, TOEFL practice-test page content; #2 search typos and aliases; #3 Continue card; #7 study streak (local date, rest day, milestones, share); #4 keyboard hint; #10 shuffled choices (pinned for "all of the above" and letter-naming explanations); #11 pace check; IndexNow in deploy; robots.txt AI crawlers check; #12 translation check; #16 slow-phone measurement.

Already existed before the plan: keyboard shortcuts 1-4/A-D and Enter (only the hint was missing); dark versions of all 7 colour themes (plan #6: check the default follows prefers-color-scheme and there is no white flash); flags/Review Flagged and Weak Spots (plan #8 starred: decide if a star icon and a cross-test "My starred" quiz are still needed); per-question deep links; WhatsApp utm tags; versus pages; embed; teacher links; daily share grid; Make it social invites.

Still to do after the current batch:
- Owner, after the #1 deploy: Search Console Pages report and Manual actions; resubmit sitemap; URL Inspection "Request indexing" for the top 20 tests; give it 1 to 3 months.
- #5 exam version badge (code + "Updated <month year>" from the bank's real git date, same as sitemap lastmod; code in badge, title and H1 of every test; "new version coming" from dated values).
- #6 dark mode: moon toggle defaulting to prefers-color-scheme (themes already exist).
- #8 star questions + "My starred" quiz and deck (GA4 question_starred).
- #9 "Why?" link under the explanation to the topic/domain page.
- #13 My plan (ordered list of tests, add from any test page, load a career road or the Moving to the US path, share link).
- #14 topic pages across tests (20+ questions only), #15 subnetting generator (and binary/hex, ports), #18 acronym page per test (/<slug>/acronyms/ with games).
- #16 DOTDecoded link both ways (utm_source=dotdecoded), #18 work toolbox per cert group (dated rules, official sources, study-only labels).
- Section 3 exam facts box near the top with Start under it (exam table exists lower down); section 9 titles with the year (only when content is current); section 11 Moving to the US path built 2026-12-22 (`/roadmap/moving-to-the-us/`, 25 tests: driving and English, work safety and first jobs, licensed careers, citizenship); 11b What's next job tests still open; section 13 completion badge PNG ("Practice completed", never "Certified", name stays on device).
- LAST: section 15 French and Spanish /fr/ /es/ versions; section 19 "Exam day" section.
- Decisions recorded: interview prep pages (#17) dropped (owner 2026-12-21); country pages skipped; kids section skipped (COPPA); no ads until about 1,000 visitors a day for two weeks and after the #1 fix, then one manual unit on the score screen only, Auto ads off.
- #16 measured 2026-12-19 (live site, slow 3G 400 kbps/400 ms, 4x CPU, cold cache): Security+ domain quiz first question 15.5 s (621 KB), Security+ mix 44.1 s (2.0 MB: every domain file is fetched before the first question). Largest domain files gzip: Security+ security-operations 519 KB, program-management 491 KB, Network+ troubleshooting 314 KB, Project+ concepts 286 KB. Next: chunk big banks into about 50-question files with a small index, mix fetches one chunk per domain (Security+ mix to about 100-150 KB); quick win first: show the first question as soon as one domain file arrives. Offline save list, daily pool, embed and teacher links read whole domain files and must follow.
- IndexNow done 2026-12-19 (scripts/indexnow.mjs, deploy step pings changed sitemap URLs). Old scripts/indexnow-submit.mjs deleted 2026-12-20 (owner). All 950 sitemap URLs sent once to IndexNow on 2026-12-20 (accepted, 200).

### Q4. Search Console read (export 2026-09-19 to 2026-12-18, web, last 3 months)

- Totals: 442 impressions, 2 clicks (bls, forklift-certification), average position about 70. Desktop 395 impressions, mobile 47. US 194; Netherlands 80 and Belgium 27 look like data-center traffic.
- Biggest queries are tests we already have, on page 7 to 10: "aed quiz" 105 (cpr-aed, pos 84), CPR/BLS test wording, Security+ practice test (about 30 impressions across variants, pos 70 to 90), forklift test, NMLS, QuickBooks, ITIL.
- Titles, H1s and descriptions of those pages already carry the searched words ("AED quiz", "CPR test", "BLS practice test", "forklift certification practice test", "Security+ practice test"). This is a ranking problem (authority, links, age), not a wording problem, so no title rewrite was made.
- New-test signals are too thin to act on: "simulado itil 4 foundation" 12 and "simulador examen itil v4 gratis" 2 (Portuguese and Spanish ITIL), "small engine certification test" 2, "ccfr" 1. Recheck with the next export; a Portuguese ITIL 4 Foundation bank is the only candidate so far.
- Levers that fit the data: backlinks (embed widget, teacher links, sister sites), Bing/IndexNow, and a fresh export in about 6 weeks to compare positions.

### Owner decisions 2026-12-20
- Nav stays unpinned on phones (do not make #nav sticky).
- Home banner keeps its height on phones (stats may end under the search bar on 375x667 and 360x640).
- Small category hubs stay indexable (no noindex).
- CompTIA CySA+ CS0-004 voucher: $439 US retail (set in exam.cost and the FAQ).
- The site did not exist before 2026-04-28: git-based Published dates are correct.
