import type { Question } from "../../../types";

const SYSTEM = "Navigation and Radio Aids";

// Canada TC CPL -- Navigation batch 2. More computer work at CPAER speed:
// wind triangles (incl. finding the wind), TAS, pressure/density/true
// altitude, fuel and endurance, ETA revisions, climb gradients, unit
// conversions, ADF/VOR geometry, charts and GNSS. Every number computed
// by script before being written.

export const CANADA_TC_CPL_NAVIGATION_2_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "True course 225°, TAS 105 kt, wind 180°T at 20 kt. The true heading and ground speed are closest to",
    options: ["217° and 90 kt.", "233° and 90 kt.", "217° and 120 kt.", "225° and 85 kt."],
    answer: 0,
    explain:
      "The wind is 45° to the left of the nose, from ahead. Crab left (heading below 225°) and lose ground speed. Solving: WCA ≈ −8°, so heading ≈ 217°, GS ≈ 90 kt.",
    reference: "TP 12881 Section 2 — Triangle of Velocities",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "True course 135°, TAS 150 kt, wind 300°T at 35 kt. The ground speed is closest to",
    options: ["115 kt.", "150 kt.", "184 kt.", "200 kt."],
    answer: 2,
    explain:
      "300° is almost directly behind a 135° course (165° off the nose), so nearly the full 35 kt is tailwind. Solved: heading ≈ 138°, GS ≈ 184 kt.",
    reference: "TP 12881 Section 2 — Triangle of Velocities",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "True course 045°, TAS 95 kt, wind 045°T at 15 kt. The heading and ground speed are",
    options: [
      "045° and 110 kt.",
      "045° and 80 kt.",
      "030° and 80 kt.",
      "060° and 95 kt.",
    ],
    answer: 1,
    explain: "A direct headwind needs no wind correction angle: heading = course = 045°, GS = 95 − 15 = 80 kt.",
    reference: "TP 12881 Section 2 — Triangle of Velocities",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "True course 310°, TAS 130 kt, wind 250°T at 30 kt. The true heading is closest to",
    options: ["298°.", "310°.", "322°.", "330°."],
    answer: 0,
    explain:
      "The wind is from 60° left of the nose, so crab left into it. WCA = arcsin(30 × sin 60° / 130) ≈ 11.5°, giving a heading of about 298° and a GS of about 112 kt.",
    reference: "TP 12881 Section 2 — Applying the Wind",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Holding a true heading of 090° at TAS 120 kt, you make good a track of 098°T at a ground speed of 110 kt. The wind is approximately",
    options: [
      "from 216° at 19 kt.",
      "from 098° at 10 kt.",
      "from 360° at 30 kt.",
      "from 036° at 19 kt.",
    ],
    answer: 3,
    explain:
      "Track right of heading means the wind blows from the left. GS below TAS means a headwind component. Subtracting the air vector from the ground vector gives a wind from about 036° at 19 kt.",
    reference: "TP 12881 Section 2 — Navigation Computers (finding the wind)",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Heading 360°T, TAS 100 kt; track made good 355°T at a ground speed of 115 kt. Which describes the wind?",
    options: [
      "From about 325° at 18 kt, giving a headwind component.",
      "From 090° at 10 kt, a pure crosswind from the right.",
      "From about 145° at 18 kt, giving a tailwind component.",
      "From 270° at 15 kt, a pure crosswind from the left.",
    ],
    answer: 2,
    explain:
      "Track left of heading means the wind is from the right (east side). GS above TAS means a tailwind. Solving gives about 145° at 18 kt.",
    reference: "TP 12881 Section 2 — Navigation Computers (finding the wind)",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "CAS 140 kt, pressure altitude 10 000 ft, OAT −10 °C. The TAS is closest to",
    options: ["140 kt.", "150 kt.", "161 kt.", "175 kt."],
    answer: 2,
    explain:
      "ISA at 10 000 ft is −5 °C, so the air is 5° colder than standard. The density ratio gives TAS ≈ 161 kt (the 2%-per-1 000 ft rule of thumb gives 168 kt, a little high in cold air).",
    reference: "TP 12881 Section 2 — Indicated/Calibrated/True Airspeed",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Field elevation 1 200 ft, altimeter setting 29.62 in. Hg. The pressure altitude is",
    options: ["900 ft.", "1 200 ft.", "1 500 ft.", "2 100 ft."],
    answer: 2,
    explain:
      "Pressure altitude uses 29.92. The setting is 0.30 in. below standard, and each 0.01 in. ≈ 10 ft, so add 300 ft: 1 200 + 300 = 1 500 ft. Low pressure means a higher pressure altitude.",
    reference: "TP 12881 Section 2 — Pressure/Density and True Altitudes",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Field elevation 3 500 ft, altimeter setting 30.22 in. Hg. The pressure altitude is",
    options: ["3 200 ft.", "3 500 ft.", "3 800 ft.", "4 400 ft."],
    answer: 0,
    explain: "30.22 is 0.30 above 29.92: subtract 300 ft. 3 500 − 300 = 3 200 ft.",
    reference: "TP 12881 Section 2 — Pressure/Density and True Altitudes",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Pressure altitude 2 000 ft, OAT +30 °C. The density altitude is approximately",
    options: ["2 000 ft.", "3 100 ft.", "4 300 ft.", "5 600 ft."],
    answer: 2,
    explain: "ISA at 2 000 ft = +11 °C. The deviation is +19 °C × 120 ft ≈ 2 280 ft, so DA ≈ 4 300 ft.",
    reference: "TP 12881 Section 2 — Pressure/Density and True Altitudes",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Pressure altitude 6 500 ft, OAT −10 °C. The density altitude is approximately",
    options: ["5 100 ft.", "6 500 ft.", "7 900 ft.", "8 300 ft."],
    answer: 0,
    explain:
      "ISA at 6 500 ft = +2 °C. The air is 12° colder than standard: 12 × 120 = 1 440 ft below the pressure altitude, so DA ≈ 5 060 ft. Cold air improves performance.",
    reference: "TP 12881 Section 2 — Pressure/Density and True Altitudes",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "The altimeter reads 9 000 ft with the correct local setting, but the air is about 20 °C colder than ISA. The true altitude is roughly",
    options: ["9 700 ft.", "9 000 ft.", "8 300 ft.", "7 200 ft."],
    answer: 2,
    explain:
      "Cold air is denser, so pressure levels sit lower and the altimeter over-reads. A rough rule is 4% of the indicated altitude per 10 °C below ISA: 9 000 × 8% ≈ 720 ft low, so ~8 300 ft. \"From high to low, or warm to cold, look out below.\"",
    reference: "TP 12881 Section 3 — Meteorological Aspects of Altimetry",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "You cover 62 NM at a ground speed of 118 kt. The time taken is closest to",
    options: [
      "26 minutes.",
      "38 minutes.",
      "53 minutes.",
      "32 minutes.",
    ],
    answer: 3,
    explain: "62 / 118 × 60 = 31.5 ≈ 32 minutes.",
    reference: "TP 12881 Section 2 — Time/Ground Speed/Distance",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Fuel burn is 14 USG/h. How much fuel is used in 1 hour 25 minutes?",
    options: ["14.0 USG.", "17.5 USG.", "19.8 USG.", "21.0 USG."],
    answer: 2,
    explain: "1 h 25 min = 1.417 h. 14 × 1.417 = 19.8 USG.",
    reference: "TP 12881 Section 2 — Fuel Consumption",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "With 48 USG usable at 9 USG/h, ignoring taxi and delays, how long can you fly by day under VFR and still land with the legal reserve?",
    options: ["About 4 h 35 min.", "About 5 h 20 min.", "About 4 h 50 min.", "About 3 h 45 min."],
    answer: 2,
    explain:
      "Total endurance = 48 / 9 = 5.33 h (5 h 20 min). Day VFR keeps 30 minutes at normal cruise: 5 h 20 − 30 min = 4 h 50 min. At night (45 min reserve) it would be 4 h 35 min. In practice, taxi and foreseeable delays come out of it too.",
    reference: "CAR 602.88; TP 12881 Section 2 — Fuel Requirements",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A departure requires 300 ft/NM. At a climb ground speed of 90 kt, the rate of climb required is",
    options: ["270 ft/min.", "450 ft/min.", "540 ft/min.", "900 ft/min."],
    answer: 1,
    explain: "Rate (ft/min) = gradient (ft/NM) × GS / 60 = 300 × 90 / 60 = 450 ft/min.",
    reference: "TP 12881 Section 2 — Climbs/Descents",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "You must lose 7 500 ft at 500 ft/min with a ground speed of 160 kt. How far before destination should the descent start?",
    options: ["15 NM.", "25 NM.", "40 NM.", "53 NM."],
    answer: 2,
    explain: "7 500 / 500 = 15 minutes. 160 × 15 / 60 = 40 NM.",
    reference: "TP 12881 Section 2 — Climbs/Descents",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "250 km is closest to",
    options: ["116 NM.", "135 NM.", "155 NM.", "463 NM."],
    answer: 1,
    explain: "1 NM = 1.852 km, so 250 / 1.852 ≈ 135 NM.",
    reference: "TP 12881 Section 2 — Navigation Computers (conversions)",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "70 statute miles is closest to",
    options: ["53 NM.", "61 NM.", "70 NM.", "81 NM."],
    answer: 1,
    explain: "1 SM ≈ 0.869 NM, so 70 × 0.869 ≈ 61 NM.",
    reference: "TP 12881 Section 2 — Navigation Computers (conversions)",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Two pinpoints 34 NM apart are crossed 16 minutes apart. With 85 NM still to go, the revised time to destination is",
    options: ["about 34 minutes.", "about 40 minutes.", "about 48 minutes.", "about 52 minutes."],
    answer: 1,
    explain: "GS = 34 / 16 × 60 = 127.5 kt. 85 / 127.5 × 60 = 40 minutes.",
    reference: "TP 12881 Section 2 — Ground Speed Checks and ETA Revisions",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "After 45 NM you are 3 NM right of track, with 75 NM to go. To fly directly to destination, alter heading",
    options: ["4° left.", "6.4° left.", "6.4° right.", "2.4° left."],
    answer: 1,
    explain:
      "Opening angle = 3/45 × 60 = 4°. Closing angle = 3/75 × 60 = 2.4°. Total ≈ 6.4°, toward track. You are right of track, so turn left.",
    reference: "TP 12881 Section 2 — Sum of Opening and Closing Angles",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Magnetic heading 330°, ADF relative bearing 045°. The magnetic bearing to the station is",
    options: ["015°.", "045°.", "195°.", "285°."],
    answer: 0,
    explain: "MB = MH + RB = 330 + 045 = 375, minus 360 = 015°.",
    reference: "TP 12881 Section 2 — Relative Bearings",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Magnetic heading 200°, ADF relative bearing 300°. The magnetic bearing FROM the station is",
    options: ["140°.", "320°.", "100°.", "280°."],
    answer: 1,
    explain:
      "MB to station = 200 + 300 = 500 − 360 = 140°. The bearing from the station is the reciprocal: 320°. This is the position line you would plot.",
    reference: "TP 12881 Section 2 — Relative Bearings; Position Lines",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Flying at right angles to the bearing, an NDB's relative bearing changes 15° in 4 minutes. The time to the station is approximately",
    options: ["4 minutes.", "16 minutes.", "26 minutes.", "60 minutes."],
    answer: 1,
    explain: "Time to station = minutes × 60 / degrees = 4 × 60 / 15 = 16 minutes.",
    reference: "TP 12881 Section 2 — ADF Time and Distance Formula",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "The VNC (1:500 000) is drawn on which projection?",
    options: ["Mercator.", "Transverse Mercator.", "Lambert Conformal Conic.", "Polar stereographic."],
    answer: 2,
    explain:
      "VNCs use the Lambert Conformal Conic, on which a straight line is very close to a great circle and scale is nearly constant. VTAs use the Transverse Mercator.",
    reference: "TP 12881 Section 2 — Maps and Charts",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "On a Lambert Conformal Conic chart, a straight line drawn between two points",
    options: [
      "is a rhumb line of constant true track.",
      "crosses every meridian at exactly 90°.",
      "is longer than the real distance flown.",
      "approximates a great circle.",
    ],
    answer: 3,
    explain:
      "On the Lambert, a straight line approximates a great circle. Because the meridians converge, its true track changes slightly along the way, so measure it near the mid-meridian. A rhumb line is straight on a Mercator chart.",
    reference: "TP 12881 Section 2 — Characteristics of Projections",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "VOR signals are limited mainly by",
    options: [
      "line of sight, so range increases with altitude.",
      "night effect and refraction along coastlines.",
      "static from thunderstorms in the area.",
      "the station's local magnetic variation.",
    ],
    answer: 0,
    explain:
      "VOR uses VHF (108–117.95 MHz), which travels in straight lines, so range depends on line of sight and therefore altitude. Night effect, coastal refraction and thunderstorm static are the LF/MF (NDB) limitations.",
    reference: "TP 12881 Section 2 — Radio Theory; VOR",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "An NDB needle fluctuating toward nearby thunderstorms, rather than pointing at the station, shows",
    options: ["night effect.", "thunderstorm effect.", "quadrantal error.", "coastal refraction."],
    answer: 1,
    explain:
      "LF/MF ADF needles can swing toward lightning discharges. Night effect comes from sky waves around dusk and dawn. Coastal refraction bends signals crossing a shoreline at a shallow angle.",
    reference: "TP 12881 Section 2 — ADF Inaccuracies/Limitations",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "Before relying on a VFR GNSS receiver for navigation, the pilot should",
    options: [
      "switch RAIM off to reduce workload en route.",
      "use it in place of a chart, since GNSS can't fail.",
      "set the receiver's magnetic variation to zero.",
      "check database currency and cross-check other aids.",
    ],
    answer: 3,
    explain:
      "GNSS can lose integrity or be degraded or jammed, and databases go out of date. Check currency and integrity (RAIM) and keep cross-checking against charts and other aids. Keep basic pilotage and DR skills current.",
    reference: "TP 12881 Section 2 — GNSS; TC AIM COM 5",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "A standard-rate turn (3°/s) at TAS 120 kt has a radius of about",
    options: ["0.3 NM.", "0.6 NM.", "1.2 NM.", "2 NM."],
    answer: 1,
    explain:
      "A rate-one turn takes 2 minutes for 360°. At 120 kt that is 4 NM of circumference, so radius = 4 / 2π ≈ 0.64 NM. Radius grows with the square of speed at a fixed bank, but only linearly at a fixed rate of turn.",
    reference: "TP 12881 Section 7 — Bank/Speed vs Rate/Radius of Turn",
  },
];
