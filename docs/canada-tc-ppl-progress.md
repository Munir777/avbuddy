# Canada TC PPL question bank — progress log

Running log so work can resume in a new session. Update this file with every batch.

## Status (last updated 2026-12-05, after batch 10 and the public question pages)

- **Subject:** `Canada TC PPL` — 4 systems that mirror Transport Canada's PPL written exam (TP 12880, 6th ed., May 2025) mandatory sections.
- **Total:** 1 117 questions, 79 with original SVG diagrams.

| Section (system name) | Questions |
|---|---|
| Air Law and Procedures | 269 |
| Navigation and Radio Aids | 259 |
| Meteorology | 281 |
| Aeronautics - General Knowledge | 308 |

### Batches committed

| Batch | Date | Added | Notes |
|---|---|---|---|
| 1 | 2026-12-04 | 144 | Air Law 58, Nav 39, Met 47 |
| 1b | 2026-12-04 | 60 | Aeronautics - General Knowledge (from student study notes, every fact re-checked) |
| 2 | 2026-12-04 | 165 | New syllabus coverage in all 4 sections |
| — | 2026-12-04 | — | PPAER real-format practice exam mode (see below) |
| 3 | 2026-12-04 | 126 | 100 text + 26 diagram questions (GFA-style panels, fronts, isobars, windsock, PAPI/VASI, runway markings, ASI arcs, turn coordinator) |
| 4 | 2026-12-04 | 90 | Chart excerpt A–B, compass correction card, airspace cross-section, takeoff performance table, METAR/TAF drills |
| 5 | 2026-12-04 | 80 | Two-leg route chart, drift-line diagram, wind triangles, NOTAM/CFS reading |
| 6 | 2026-12-04 | 80 | CG envelope chart, crosswind component chart, E6B/conversions, fronts, emergencies |
| 7 | 2026-12-04 | 42 | 13 diagram questions (three-pointer altimeters, density altitude chart, VFR nav log, heading indicator) + ADF/DME, FB details, whiteout/flat light, human factors (AIR 3: vision, scuba, cannabis, pregnancy, immunizations). No Air Law this batch |
| — | 2026-12-05 | — | Clean-up pass: bank-wide audit (answer indices, duplicate options, missing refs/diagrams, near-duplicate stems by difflib + keyword overlap). Replaced 2 near-duplicate altimeter-error questions in meteorology-5 (now altostratus, land breeze), replaced 2 batch-7 duplicates in meteorology-7 (now TAF validity, METAR VC), fixed CAR 401.28 question (air-law q54: owner/operator may share only fuel, oil and fees charged against the aircraft; needsReview removed, now 0 flagged), expanded a thin explanation (navigation-6). Made 'All of the above' wrong more often (was right 3/4, now 3/10) |
| 8 | 2026-12-05 | 144 | Air Law 42 (declared distances, closed/unserviceable markings, airside signs, wind indicator, lighting, stop bars, CRFI, 121.5, ATIS, radiotelephony, SAR ground-to-air signals, CAR 401.28 charity), Nav 32 (VOR theory and receiver checks + 3 VOR CDI diagrams, NDB, climb/descent planning, wind triangles, fuel/ETA), Met 32 (TAF coding rules, SIGMET validity, clouds, thunderstorm life cycle, mountains), AGK 38 (lift/drag, stability, load factor, glide, engine handling, weight shift, hypoxia types, hazardous attitudes, crosswind/go-around, ditching) |
| 9 | 2026-12-05 | 76 | Air Law 21 (conservation areas 2 000 ft AGL, airspace structure, UNICOM/CARS, wake turbulence spacing + 2 airside sign diagrams), Nav 20 (longitude distance, drift rule, TAS/DA, UTC, pilotage), Met 25 (GFA use, AIRMET criteria, turbulence reporting terms, METAR codes, Coriolis/pressure systems, winter weather, PIREPs), AGK 10 (winter operations) |
| — | 2026-12-05 | — | **Public question pages for SEO**: every PPL question has its own prerendered page at `/library/canada-tc-ppl/<section>/<slug>` (answer, explanation, reference, diagram, prev/next/related links, Quiz JSON-LD, unique title). Category pages list all questions. Sitemap now ~1 240 URLs. Code: `src/lib/library.ts` (`QUESTION_PAGE_SUBJECTS`, `getCategoryQuestions`, `findLibraryQuestion`), `src/library/LibraryApp.tsx` (`LibraryQuestionPage`), `src/prerender.tsx`, `scripts/generate-sitemap.ts`. Slugs come from the question text, so **rewording a question changes its URL** (old URL then shows 'not found') |
| 10 | 2026-12-05 | 110 | 'Same fact, asked another way' (TC style): reverse questions, scenarios, 'which is NOT', new-number drills. Air Law 32, Nav 24, Met 26, AGK 28. 15 drafts that turned out to repeat existing questions word-for-word in meaning were replaced with new topics (PPL age/experience, 7500, open-air assemblies, Mode C, Dutch roll, washout, vortex generators, stabilator, oleo, ear block, gust fronts, frontal fog, col, orographic lift) |

## Files

- Questions: `src/data/categories/canada-tc-ppl/`
  - `air-law.ts`, `navigation.ts`, `meteorology.ts`, `aeronautics-general-knowledge.ts` (batch 1)
  - `<section>-2.ts` … `<section>-6.ts` (batches 2–6); `navigation-7.ts`, `meteorology-7.ts`, `aeronautics-general-knowledge-7.ts` (batch 7, no air-law-7); `<section>-8.ts`, `<section>-9.ts`, `<section>-10.ts` (batches 8–10, all four sections)
  - `diagram-questions.ts` (batch 3 diagram set) and `diagram-questions-2.ts` (batch 7 diagram set), mixed sections
- Subject wiring: `src/data/subjects/canada-tc-ppl.ts` — **always APPEND new batches at the end**. Question IDs are assigned by position across the whole bank, so inserting anywhere else shifts IDs and breaks users' saved progress/bookmarks.
- Diagrams: `public/diagrams/ppl-*.svg` — original illustrations drawn for AvBuddy (Python-generated SVG). Never copy NAV CANADA / TC chart images.
- Registration points already done (no need to repeat): `src/data/index.ts`, `src/data/bank.ts`, `src/data/meta.ts` (subject meta + system colours), `src/data/licensing.ts` (`canada/ppl`), `src/lib/library.ts` (SEO).
- `src/data/bankMeta.generated.ts` is regenerated by `npm run bank-meta` (also runs automatically before `dev`/`build`).

## Practice exam (PPAER format)

- `src/lib/exam.ts` → `OFFICIAL_EXAM_FORMATS["Canada TC PPL"]`: 100 questions, 3 h, 60% overall AND 60% per section.
- Section split 20/20/30/30 (TC doesn't publish the split; uses the supplementary exam sizes, which total 100 — the UI says so).
- Results: PASS / PARTIAL PASS (supplementary needed for failed sections) / FAIL (full rewrite), with per-section bars.
- UI: `src/components/ExamSetup.tsx`, `src/components/ExamResults.tsx`.

## Rules agreed with Munir

1. Questions are **original** — sources (TC guide, TC AIM, student notes, books) are for facts and style only; never copy wording. No author/publisher/school names in the app.
2. Every fact is checked independently (TC AIM Oct 2026 edition, CARs, standard theory). Errors in source notes are not carried over. Uncertain items get `needsReview: true` (currently 0).
3. **Not guessable:** correct answer must not be predictably longest/shortest; answer positions spread A–D (the app also shuffles options). "All/None of the above" are allowed (the app pins them to the bottom); don't make "All of the above" always correct.
4. Explanations teach: why the right answer is right and why the tempting wrong one is wrong, with a reference.
5. Numerical answers are computed (scripts) before being written; chart answers are computed from the drawn geometry.
6. Commit locally on Munir's machine; **he does `git push origin main` himself.**

## Tools

`scripts/question-tools/` (Python 3):
- `lint_questions.py FILE...` — per file: % of questions where the correct answer is strictly the longest / shortest option, answer-position spread, and flags large length tells. Target: both under ~25% across the bank (currently ~16% / ~19%). Batch-level: I tend to write the correct answer longest, then over-correct to shortest; `shortd.py` (cloud tools) swaps in a short distractor to fix that.
- `set_options.py FILE JSON` — replace the options arrays for given question ids (keeps the answer index) — used to rebalance option lengths.

## Ideas / next steps

- To make more subjects' questions public, add the subject name to `QUESTION_PAGE_SUBJECTS` in `src/lib/library.ts`.
- Bank passed 1 000. Common topics are now saturated (fog types, frontal weather, altimeter errors, wind triangles, TAF/METAR basics, hypoxia, airspace classes): every new batch needs the near-duplicate check, and several drafts were replaced for repeating existing facts.
- Per-file guessability outliers still worth a rebalance some day: aeronautics-general-knowledge-5 (~45% longest), air-law-6 (~40%), meteorology-6 (~35%). Bank-level numbers are fine.
- Navigation is still smallish; more chart work (VNC-style symbols, more route legs), E6B problems.
- "Retry weakest sections" quiz button on the PPAER results screen.
- Remaining gap topics: more Human Factors (TP 12863 handbook), winter ops (TC AIM AIR 2.12), more GFA-style diagrams (turbulence areas, TAF timeline).
- Watch for diminishing returns: when new questions start re-testing the same facts, say so honestly rather than padding.
