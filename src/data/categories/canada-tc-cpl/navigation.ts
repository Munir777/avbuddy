import type { Question } from "../../../types";

const SYSTEM = "Navigation and Radio Aids";

// Canada TC CPL -- Navigation batch 1. The CPAER navigation section is mostly
// working speed: 1-in-60 corrections, double track error, wind triangles,
// TAS/density altitude, fuel and time, relative bearings, climb/descent.
// Every numerical answer was computed by script before being written
// (wind triangle by vector solution, TAS from the ISA density ratio).

export const CANADA_TC_CPL_NAVIGATION_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "After flying 40 NM, you find yourself 4 NM left of track with 60 NM still to go. Using the 1-in-60 rule, how many degrees should you alter heading to reach destination directly?",
    options: [
      "4° right.",
      "6° right.",
      "10° right.",
      "10° left.",
    ],
    answer: 2,
    explain:
      "Track error = 4/40 × 60 = 6° (opening angle). Closing angle = 4/60 × 60 = 4°. Total alteration = opening + closing = 10°, toward the track. You are left of track, so turn right.",
    reference: "TP 12881 Section 2 — Pilot Navigation (1 in 60, opening/closing angles)",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Using the double track error method, you discover a 5° track error after 20 minutes. To regain track you alter heading",
    options: [
      "5° toward track, and regain it after 20 minutes.",
      "10° toward track, and after 10 more minutes resume the original heading.",
      "15° toward track for 20 minutes.",
      "10° toward track, and after 20 more minutes turn 5° back toward the original heading.",
    ],
    answer: 3,
    explain:
      "Double the track error (10°) toward track. You regain track after the same time it took to build the error (20 min). Then take off half of the correction (turn back 5°), leaving the 5° correction that counters the drift.",
    reference: "TP 12881 Section 2 — Double Track Error Method",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "True course 090°, TAS 120 kt, wind 030°T at 30 kt. The true heading and ground speed are closest to",
    options: [
      "078° and 102 kt.",
      "102° and 102 kt.",
      "078° and 138 kt.",
      "065° and 115 kt.",
    ],
    answer: 0,
    explain:
      "The wind is from ahead and to the left, so you crab left (heading less than 090°) and lose ground speed. Solving the triangle gives a wind correction angle of about −12.5° (heading ~078°) and a ground speed of ~102 kt.",
    reference: "TP 12881 Section 2 — Triangle of Velocities",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "True course 360°, TAS 140 kt, wind 270°T at 25 kt. The true heading and ground speed are closest to",
    options: [
      "010° and 138 kt.",
      "350° and 138 kt.",
      "350° and 115 kt.",
      "360° and 140 kt.",
    ],
    answer: 1,
    explain:
      "A crosswind from the left (west) needs a left crab. WCA = arcsin(25/140) ≈ 10°, so heading ~350°. A pure crosswind costs very little ground speed: 140 × cos 10° ≈ 138 kt.",
    reference: "TP 12881 Section 2 — Triangle of Velocities",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "CAS 110 kt at a pressure altitude of 8 000 ft with an OAT of −5 °C. The TAS is closest to",
    options: ["110 kt.", "116 kt.", "123 kt.", "135 kt."],
    answer: 2,
    explain:
      "ISA at 8 000 ft is −1 °C, so −5 °C is slightly colder than standard. The density ratio gives TAS ≈ 123 kt. The rule of thumb (+2% per 1 000 ft) gives ~128 kt; the colder air brings it a little lower. Use the flight computer's TAS window for the exam.",
    reference: "TP 12881 Section 2 — Navigation Computers (IAS/CAS/TAS)",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Pressure altitude 5 000 ft, OAT +25 °C. The density altitude is approximately",
    options: ["5 000 ft.", "6 200 ft.", "7 400 ft.", "9 800 ft."],
    answer: 2,
    explain:
      "ISA at 5 000 ft = 15 − 10 = +5 °C. The deviation is +20 °C. At about 120 ft per °C, DA ≈ 5 000 + 2 400 = 7 400 ft.",
    reference: "TP 12881 Section 2 — Pressure/Density and True Altitudes",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Ground speed 135 kt and 47 NM to go. The time to destination is approximately",
    options: ["17 minutes.", "21 minutes.", "26 minutes.", "35 minutes."],
    answer: 1,
    explain: "47 / 135 × 60 = 20.9 ≈ 21 minutes.",
    reference: "TP 12881 Section 2 — Time/Ground Speed/Distance",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Fuel flow is 9.5 USG/h. How much fuel is burned in 2 hours 40 minutes?",
    options: ["19.0 USG.", "22.8 USG.", "25.3 USG.", "28.5 USG."],
    answer: 2,
    explain: "2 h 40 min = 2.667 h. 9.5 × 2.667 = 25.3 USG.",
    reference: "TP 12881 Section 2 — Fuel Consumption and Conversions",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Magnetic heading 060°, ADF relative bearing 210°. The magnetic bearing TO the NDB is",
    options: [
      "150°.",
      "090°.",
      "270°.",
      "330°.",
    ],
    answer: 2,
    explain:
      "MB to station = MH + RB = 060 + 210 = 270°. The bearing FROM the station (the reciprocal) would be 090°.",
    reference: "TP 12881 Section 2 — Automatic Direction Finder (relative bearings)",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Flying perpendicular to a VOR radial, you see the bearing change 10° in 6 minutes. The time to the station is approximately",
    options: ["6 minutes.", "16 minutes.", "36 minutes.", "60 minutes."],
    answer: 2,
    explain: "Time to station (min) = time for bearing change × 60 / degrees of change = 6 × 60 / 10 = 36 minutes.",
    reference: "TP 12881 Section 2 — VOR Time and Distance Formula",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Along the 60°N parallel, one degree of longitude spans approximately",
    options: ["15 NM.", "30 NM.", "52 NM.", "60 NM."],
    answer: 1,
    explain:
      "Distance per degree of longitude = 60 NM × cos(latitude). cos 60° = 0.5, so 30 NM. One degree of latitude is always ~60 NM.",
    reference: "TP 12881 Section 2 — Definitions (latitude and longitude)",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "You depart Toronto at 1430 EDT (UTC−4). The departure time in UTC is",
    options: ["1030Z.", "1830Z.", "1930Z.", "2230Z."],
    answer: 1,
    explain: "EDT is UTC−4, so add 4 hours: 1430 + 4 h = 1830Z. In winter (EST, UTC−5) it would be 1930Z.",
    reference: "TP 12881 Section 2 — Time and Longitude",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "You must climb from 2 000 ft to 9 500 ft at 500 ft/min with a climb ground speed of 95 kt. The distance covered in the climb is approximately",
    options: ["12 NM.", "16 NM.", "24 NM.", "31 NM."],
    answer: 2,
    explain: "7 500 ft / 500 ft/min = 15 min. 95 kt × 15/60 = 23.75 ≈ 24 NM.",
    reference: "TP 12881 Section 2 — Navigation Computers (climbs/descents)",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "On a 3° descent path you must lose 6 000 ft. How far out should the descent begin?",
    options: ["Approximately 10 NM.", "Approximately 19 NM.", "Approximately 30 NM.", "Approximately 60 NM."],
    answer: 1,
    explain:
      "By 1-in-60, a 3° path drops about 318 ft per NM (often rounded to 300). 6 000 / 318 ≈ 19 NM (20 NM with the 300 ft/NM rounding).",
    reference: "TP 12881 Section 2 — 1 in 60 Rule; Climbs/Descents",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Using 6 lb per US gallon for avgas, 100 lb of fuel is about",
    options: ["13 USG.", "15 USG.", "17 USG.", "22 USG."],
    answer: 2,
    explain: "100 / 6 = 16.7 ≈ 17 USG. (Jet fuel is heavier, about 6.7 lb/USG.)",
    reference: "TP 12881 Section 2 — Fuel Consumption and Conversions",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Directly over a DME station at 6 000 ft AGL, the DME reads approximately",
    options: [
      "0.0 NM.",
      "1.0 NM.",
      "6.0 NM.",
      "It shows no reading.",
    ],
    answer: 1,
    explain:
      "DME measures slant range. 6 000 ft is about 1 NM, so the readout won't go below ~1 NM overhead. Slant-range error is largest close to the station and at high altitude.",
    reference: "TP 12881 Section 2 — Other Radio Aids (DME)",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "True heading 095°, variation 12°W. The magnetic heading is",
    options: ["083°.", "095°.", "107°.", "119°."],
    answer: 2,
    explain: "Variation west, magnetic best: add westerly variation. 095 + 12 = 107°M.",
    reference: "TP 12881 Section 2 — Variation/Deviation",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Over the ground, a heading of 270°T gives a track made good of 275°T. The drift is",
    options: [
      "5° right.",
      "5° left.",
      "10° right.",
      "Zero; the wind is a tailwind.",
    ],
    answer: 0,
    explain:
      "Track 275° is to the right of heading 270°, so the aircraft is drifting 5° right. The wind is from the left (southerly component).",
    reference: "TP 12881 Section 2 — Track Made Good / Drift",
  },
];
