# Canada TC CPL question bank — progress log

Running log so work can resume in a new session. Update this file with every batch.
Conventions are the same as the PPL bank (see `docs/canada-tc-ppl-progress.md`, "Rules agreed with Munir" and "Tools").

## Status (last updated 2026-12-09, after batch 1)

- **Subject:** `Canada TC CPL`. It has 4 systems that mirror the mandatory sections of Transport Canada's CPL written exam (TP 12881, CPAER). The system names are the same as the PPL subject's, so the colours are reused.
- **Total:** 88 questions.

| Section (system name) | Questions |
|---|---|
| Air Law and Procedures | 30 |
| Navigation and Radio Aids | 18 |
| Meteorology | 20 |
| Aeronautics - General Knowledge | 20 |

### Batches committed

| Batch | Date | Added | Notes |
|---|---|---|---|
| 1 | 2026-12-09 | 88 | Air Law 30: Part VII air taxi rules (703.22–703.29), 605.16(4) commercial night VFR, fuses and landing light, NDA, Class A/B/C/D/F, ELT, journey log, oxygen, MF and arrival reports. Nav 18: 1-in-60, double track error, wind triangles, TAS/DA, relative bearings, VOR time to station, climb/descent. Met 20: FB decoding (100+ kt), GFA structure and timing, AIRMET criteria and validity, stability, TROWAL, microburst, jet stream CAT. AGK 20: load factor, Va, CG, weight shift, Vx/Vy, glide/endurance, turbo, contamination, CRFI, TEM, human factors |

## Scope: CPL vs PPL

- TP 12881 shades the topics that are new or deeper at commercial level and bullets the essential ones. Aim the questions there: Part VII (702/703), 605.16(4), flight time and duty time, CRFI, critical surface contamination, harder computer work, Canadian Met products in depth, TEM and human factors.
- Don't copy the PPL bank. Basic facts the CPAER also tests (VFR minima, fuel) may appear here asked in a different way, but this bank must not become a re-skin of the PPL one.
- **Flight time and duty time:** TP 12881 (2018) still lists the old 700.14–700.17 sections. Those rules were rewritten after the guide was published. Write those questions only from the current CARs (Justice Laws), never from the guide.
- **FB vs FD:** use FB. TC AIM MET 1.3.7 says FD is still available only during a transition.

## Practice exam (CPAER format)

- `src/lib/exam.ts` → `OFFICIAL_EXAM_FORMATS["Canada TC CPL"]`: 100 questions, 3 h 30 min, 60% overall AND 60% per section.
- Section split **19/24/24/33**. TC doesn't publish the split. The supplementary exams are 20/25/25/35 questions, which total 105, not 100. The split here is those sizes scaled to 100, and the UI says so.
- The exam mode stays hidden until every section has at least as many questions as its share of the exam (`officialFormatAvailable`). With batch 1 (Air Law 30, Nav 18, Met 20, AGK 20) it isn't available yet.

## Files

- Questions: `src/data/categories/canada-tc-cpl/` holds `air-law.ts`, `navigation.ts`, `meteorology.ts` and `aeronautics-general-knowledge.ts` (batch 1).
- Subject wiring: `src/data/subjects/canada-tc-cpl.ts`. **Always APPEND new batches.**
- Registered in `src/data/index.ts` (SUBJECT_BANKS, SYSTEMS_BY_SUBJECT), `src/data/bank.ts`, `src/data/meta.ts` (SUBJECTS + SUBJECT_META), `src/data/licensing.ts` (`canada/cpl`), `src/lib/library.ts` (SUBJECT_SEO), and `src/lib/exam.ts`. The CPL subject was appended last everywhere so existing IDs don't shift.
- Not yet in `QUESTION_PAGE_SUBJECTS` (public per-question pages). Add it once the bank is bigger.

## Next steps

- Batch 2: grow Nav (to 25+) and Met (to 25+) so the CPAER exam unlocks. Also flight time and duty time from the current CARs, 702 aerial work, 401.30 CPL privileges, and Met products (TAF/METAR remarks, SIGMET types, upper-air charts 850/700/500/250 hPa).
- Diagrams: GFA-style panels at CPL depth, a VNC excerpt for track and distance, a CR-3 style wind problem, a CG envelope with a fuel burn-off shift.
