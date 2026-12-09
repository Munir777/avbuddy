# Canada TC CPL question bank — progress log

Running log so work can resume in a new session. Update this file with every batch.
Conventions are the same as the PPL bank (see `docs/canada-tc-ppl-progress.md`, "Rules agreed with Munir" and "Tools").

## Status (last updated 2026-12-09, after batch 6)

- **Subject:** `Canada TC CPL`. It has 4 systems that mirror the mandatory sections of Transport Canada's CPL written exam (TP 12881, CPAER). The system names are the same as the PPL subject's, so the colours are reused.
- **Total:** 594 questions, 61 with original SVG diagrams. **Goal set by Munir: at least 1 000.**

| Section (system name) | Questions |
|---|---|
| Air Law and Procedures | 138 |
| Navigation and Radio Aids | 146 |
| Meteorology | 159 |
| Aeronautics - General Knowledge | 151 |

### Batches committed

| Batch | Date | Added | Notes |
|---|---|---|---|
| 1 | 2026-12-09 | 88 | Air Law 30: Part VII air taxi rules (703.22–703.29), 605.16(4) commercial night VFR, fuses and landing light, NDA, Class A/B/C/D/F, ELT, journey log, oxygen, MF and arrival reports. Nav 18: 1-in-60, double track error, wind triangles, TAS/DA, relative bearings, VOR time to station, climb/descent. Met 20: FB decoding (100+ kt), GFA structure and timing, AIRMET criteria and validity, stability, TROWAL, microburst, jet stream CAT. AGK 20: load factor, Va, CG, weight shift, Vx/Vy, glide/endurance, turbo, contamination, CRFI, TEM, human factors |
| 2 | 2026-12-09 | 110 | Air Law 25: current Part VII Division III fatigue limits (700.27 flight time 112/300/1 000 h, 8 h single-pilot; 700.29 hours of work 2 200/192 h), Subpart 702 aerial work limits (1 200/300/120/60 h), CPL medical validity (12 months; 6 months at 40+ single-pilot with passengers, or 60+), recency 5 yr/24 mo/6 mo, forest fire 5 NM/3 000 ft, 602.14 minimum altitudes, interception signals, wake turbulence, low-level wind shear. Nav 30: more wind triangles incl. finding the wind, TAS, pressure/density/true altitude, fuel/endurance with reserve, climb gradient, conversions, ETA revision, opening/closing angles, relative bearings, chart projections, VOR/NDB limits, GNSS, turn radius. Met 30: TAF validity/FM/BECMG/TEMPO/PROB/VC/WS/P6SM/gusts, METAR remarks/altimeter/WS, SIGMET, ISA, upper-air levels, lake-effect, fronts, thunderstorm stages, hail, icing types, hoar frost, advection fog, cloud base, mountain waves, katabatic, Buys Ballot, high-to-low, squall line. AGK 25: detonation, carb/induction icing, mixture, fuel colours, alternator/vacuum failure, pitot-static blockages, alternate static, compass errors, ASI arcs, load limits, dihedral, precession, crosswind, hydroplaning, hypoxia types, hazardous attitudes, spin vs spiral. Plus a length-tell pass over batches 1–2 (distractors lengthened so the correct answer isn't reliably longest) |
| 3 | 2026-12-09 | 100 | Air Law 25: VFR OTT minima (602.116), flight plan/itinerary rules (602.73, 25 NM, foreign flights), NDA true track, IFR 18 000–FL 600, VFR cruising altitudes, 12 h alcohol rule, ADIZ (602.145), TSB reportable incidents and serious-injury definition, TCA floor 700 ft, life jackets, first aid kit, MF departure/through-flight, NORDO traffic window, transponder 1200/1400. Nav 25: wind triangles, TAS, compass heading chain with deviation, isogonic/agonic, civil twilight and night, longitude/time, VOR dual (4°) and airborne (±6°) checks, NDB bands, RAIM (5 satellites), fuel/weight conversions, night VFR fuel, VOR/RMI interpretation, reverse sensing, night effect, great circle, air position. Met 25: inversions, air-mass modification, stability, ACC, warm/cold front sequences, frontolysis, jet stream, supercooled droplets, turbulence intensity, mechanical turbulence, diurnal wind, sea breeze, virga, FIC, AWOS, GFA heights ASL, FB interpolation, FZDZ, microburst on approach, dew point, sublimation, ice pellets. AGK 25: lift vs V², induced drag, aspect ratio, slots, spoilers, winglets, sweep, turn radius/rate, 45° load factor, CG computation, fuel burn CG shift, takeoff performance, contaminated runways, turbine and FADEC, decompression, SCUBA, runway illusions, somatogravic illusion, night vision, SOPs, automation, employer pressure, circadian low |
| 4 | 2026-12-09 | 100 | Air Law 25: PAPI indications, ARCAL (15 NM, 15 min, CFS), ELT test (first 5 min of UTC hour, 5 s), ground-to-air signals (V, X), 7500/7600/7700, right of way (602.19), 602.31 clearances, HOLD/HOLD SHORT readback, circuits (left-hand, 1 000 ft AAE), MAYDAY/PAN PAN, distress message content, 126.7 en route, formation flight, dropping objects. Nav 25: wind/TAS, PNR and ETP, specific range, fuel weight, 3° descent planning, fixes and position lines, lost procedures, low-level nav, CFS and NOTAM, chart scales, visual angle of departure, 10° drift lines, DME arcs, OFF flag, station ident, 602.71, documents on board. Met 25: original METAR/TAF/PIREP strings to decode (ceiling, true winds, VV, +TSRAGR, small spread, TAF validity, NXT FCST, PIREP fields), surface/upper charts, station pressure, altimeter check, Chinook, ridge crossing, whiteout, ice fog, BLSN vs DRSN, warm-to-cold altimetry, prairie air mass storms, approaching low, trough, highs, inversion shear, thunderstorm avoidance, col. AGK 25: breakers, hot mag, dual ignition, four-stroke cycle, diesels, oil pressure/temperature, tank vents and baffles, oxygen systems, pressure differential, boots, brakes, AHRS, slaved HSI, radar altimeter, forward slip, wheelbarrowing, soft-field takeoff, turbulence speed, yellow arc, preheat, bird strikes, landing lights, taxiing in wind, approved AFM |
| 5 | 2026-12-09 | 99 | **First diagram set** (`diagram-questions.ts`, 35 q, 10 original SVGs in `public/diagrams/cpl-*.svg`, generated by script with every answer computed from the drawn values): CG envelope (in/out of limits, full loading computation, fuel burn shift), takeoff distance table (interpolation, headwind/tailwind/grass notes), FB table (decoding, 100+ kt winds, omitted 3 000 level, light and variable, interpolation, best tailwind altitude, period of use), GFA-style clouds and weather panel (ASL tops, AGL ceilings, front movement, front type, TS area), isobar chart (strongest wind, NH circulation, pressure at a point, high-to-low altimetry), lat/long route chart (true course 053°, distance 49 NM, magnetic course, time), RMI x2, HSI x2. Text 64: Air Law 16 (CPL age 18, Category 1 medical, 200 h, airport vs aerodrome, passenger briefing, seat belts, PEDs, 602.96, aerobatics 2 000 ft, open-air assemblies, ATC light signals in flight (Table 4.3) and on the ground (Table 4.2), closing flight plans); Nav 16 (drift, 1-in-60, ETA, fuel remaining, conversions, DME ground speed, VHF range, CDI sensitivity, compass swing, dip); Met 16 and AGK 16 in TC style ('which is NOT', 'TRUE/FALSE', scenarios) |
| 6 | 2026-12-09 | 97 | **Diagram set 2** (`diagram-questions-2.ts`, 26 q, 6 new SVGs): wind component chart (crosswind/headwind, max wind for a demonstrated crosswind, runway 27 example), density altitude chart (3 readings + ISA line), landing distance table (interpolation, grass +40%, 50-ft obstacle ×2.2, tailwind), partially completed VFR nav log (MH, leg time, GS, ETA, fuel with reserve), a full TAF decoded line by line (TEMPO, FM, BECMG, PROB30, NXT FCST), four METAR/SPECI to compare (IFR station, ceiling rules, FZFG, lowest altimeter). Text 71: Air Law 17 (602.01, 602.02, 602.10, 602.11, C- marks, documents on board, 7-day ownership notice, maintenance release, personal logbook, licence and medical carried, transponder airspace, ATIS letter, water operations, Canada Labour Code Part II, TDG, elementary work, flight authority); Nav 18 (checkpoints, pilotage vs DR, diversions, position reports, NDB homing vs tracking, VOR station passage, WAAS, NST/EDT, sunset across a zone, VFR GNSS, airspace planning, getting help, CFS + NOTAM, HI alignment, Lambert track change, DME slant range); Met 18 (isotach, Ns, cirrus, RH vs temperature, latent heat, Coriolis, pressure lapse, hPa/in. Hg, weather radar, lightning, fog dissipation, frost vs dew, BC orographic, Arctic inversion, polar front, geostrophic wind, saturation, stratus drizzle); AGK 18 (Vy, ceilings, glide vs weight, takeoff flap, EFATO, ditching, electrical fire, induction fire, tailplane stall, vapour lock, static wicks, blade twist, governor, left-turning tendencies, stall warning, CRM, forced-landing field, loadmeter) |

## Scope: CPL vs PPL

- TP 12881 shades the topics that are new or deeper at commercial level and bullets the essential ones. Aim the questions there: Part VII (702/703), 605.16(4), flight time and duty time, CRFI, critical surface contamination, harder computer work, Canadian Met products in depth, TEM and human factors.
- Don't copy the PPL bank. Basic facts the CPAER also tests (VFR minima, fuel) may appear here asked in a different way, but this bank must not become a re-skin of the PPL one.
- **Flight time and duty time:** TP 12881 (2018) still lists the old 700.14–700.17 sections. Those rules were rewritten after the guide was published. Write those questions only from the current CARs (Justice Laws), never from the guide.
- **FB vs FD:** use FB. TC AIM MET 1.3.7 says FD is still available only during a transition.

## Practice exam (CPAER format)

- `src/lib/exam.ts` → `OFFICIAL_EXAM_FORMATS["Canada TC CPL"]`: 100 questions, 3 h 30 min, 60% overall AND 60% per section.
- Section split **19/24/24/33**. TC doesn't publish the split. The supplementary exams are 20/25/25/35 questions, which total 105, not 100. The split here is those sizes scaled to 100, and the UI says so.
- The exam mode stays hidden until every section has at least as many questions as its share of the exam (`officialFormatAvailable`). After batch 2 every section meets its share, so the CPAER exam mode is available.

## Files

- Questions: `src/data/categories/canada-tc-cpl/` holds `air-law.ts`, `navigation.ts`, `meteorology.ts` and `aeronautics-general-knowledge.ts` (batch 1).
- Subject wiring: `src/data/subjects/canada-tc-cpl.ts`. **Always APPEND new batches.**
- Registered in `src/data/index.ts` (SUBJECT_BANKS, SYSTEMS_BY_SUBJECT), `src/data/bank.ts`, `src/data/meta.ts` (SUBJECTS + SUBJECT_META), `src/data/licensing.ts` (`canada/cpl`), `src/lib/library.ts` (SUBJECT_SEO), and `src/lib/exam.ts`. The CPL subject was appended last everywhere so existing IDs don't shift.
- Not yet in `QUESTION_PAGE_SUBJECTS` (public per-question pages). Add it once the bank is bigger.

## Next steps

- Batch 2: grow Nav (to 25+) and Met (to 25+) so the CPAER exam unlocks. Also flight time and duty time from the current CARs, 702 aerial work, 401.30 CPL privileges, and Met products (TAF/METAR remarks, SIGMET types, upper-air charts 850/700/500/250 hPa).
- Diagrams: GFA-style panels at CPL depth, a VNC excerpt for track and distance, a CR-3 style wind problem, a CG envelope with a fuel burn-off shift.

## Tools (CPL-specific)

- `scripts/question-tools/wire_cpl_batch.py N "note"` appends batch N's four section files to `src/data/subjects/canada-tc-cpl.ts`. Run it from the repo root.
- Bank guessability after batch 6: the correct answer is strictly longest in 24% of questions and strictly shortest in 7%. **That is close to the limit, so batch 7 should start with a rebalancing pass that makes the correct answer the shortest option more often.** (target under ~25%).

- Near-duplicate check after batch 5 (difflib > 0.75, ignoring stems that differ only in numbers): no true duplicates. The bank already has about 15 wind-triangle and 4 TAS problems, so later batches shouldn't add more of those templates.
- Diagram generator: `scripts/question-tools/cpl_diagrams.py` (run it to regenerate `public/diagrams/cpl-*.svg`). New diagrams follow the same style: white background, Arial, an illustration disclaimer in the title, `cpl-` prefix.
