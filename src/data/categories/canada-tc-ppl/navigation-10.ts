import type { Question } from "../../../types";

const SYSTEM = "Navigation and Radio Aids";

// Canada TC PPL -- Navigation batch 10: core facts and calculations asked
// a second way (reverse questions, new numbers, scenarios), the way TC
// tends to re-test the same knowledge. Numbers computed in Python.

export const CANADA_TC_PPL_NAVIGATION_10_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "The angle between magnetic north and the direction the compass actually points (compass north) is called",
    options: ["variation.", "deviation.", "dip.", "drift."],
    answer: 1,
    explain:
      "Deviation is the compass error caused by the aircraft's own magnetic fields (engine, radios, steel), shown on the compass correction card. Variation is the angle between true and magnetic north.",
    reference: "TP 12880 Navigation: compass deviation",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "The true track is 250° and the variation is 12° E. The magnetic track is",
    options: ["262°.", "238°.", "250°.", "226°."],
    answer: 1,
    explain:
      "East is least: subtract easterly variation. 250° − 12° = 238° M.",
    reference: "TP 12880 Navigation: variation",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "The magnetic heading is 200° and the deviation on that heading is 3° W. The compass heading to steer is",
    options: ["197°.", "200°.", "203°.", "206°."],
    answer: 2,
    explain:
      "Deviation is applied like variation: west is best, so add westerly deviation. 200° + 3° = 203° by compass.",
    reference: "TP 12880 Navigation: compass deviation",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "An aircraft holds a true heading of 088° and its track made good is 095°. The drift is",
    options: ["7° left.", "7° right.", "95° right.", "None of the above."],
    answer: 1,
    explain:
      "The track is 7° to the right of the heading, so the aircraft is drifting 7° right. The wind must be coming from the left (north side).",
    reference: "TP 12880 Navigation: drift",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "How long will it take to fly 140 NM at a ground speed of 105 kt?",
    options: ["1 h 08 min.", "1 h 33 min.", "1 h 20 min.", "1 h 40 min."],
    answer: 2,
    explain:
      "140 ÷ 105 = 1.33 h = 80 minutes = 1 h 20 min.",
    reference: "TP 12880 Navigation: time, speed and distance",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "An aircraft flies 63 NM in 27 minutes. Its ground speed is",
    options: ["117 kt.", "126 kt.", "152 kt.", "140 kt."],
    answer: 3,
    explain:
      "GS = distance ÷ time = 63 ÷ 27 × 60 = 140 kt (about 2.33 NM per minute).",
    reference: "TP 12880 Navigation: time, speed and distance",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "At a ground speed of 132 kt, the distance covered in 23 minutes is about",
    options: ["51 NM.", "44 NM.", "57 NM.", "30 NM."],
    answer: 0,
    explain:
      "132 kt = 2.2 NM per minute; 2.2 × 23 ≈ 51 NM.",
    reference: "TP 12880 Navigation: time, speed and distance",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Along a meridian, the distance from 50°00' N to 52°30' N is",
    options: ["150 NM.", "250 NM.", "130 NM.", "2.5 NM."],
    answer: 0,
    explain:
      "One degree of latitude is 60 NM (one minute = 1 NM). 2°30' = 150 minutes = 150 NM.",
    reference: "TP 12880 Navigation: latitude and longitude",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "On a VTA chart at a scale of 1:250 000, 1 cm on the chart represents",
    options: ["25 km.", "250 m.", "5 km.", "2.5 km."],
    answer: 3,
    explain:
      "1 cm × 250 000 = 250 000 cm = 2.5 km. A VNC at 1:500 000 shows 5 km per cm.",
    reference: "TP 12880 Navigation: charts and scales",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "An aircraft departs on a true track of 330°. To return directly along the same line, the true track is",
    options: ["030°.", "150°.", "210°.", "330°."],
    answer: 1,
    explain:
      "The reciprocal is the track ± 180°: 330° − 180° = 150°.",
    reference: "TP 12880 Navigation: reciprocal tracks",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A straight line drawn on a Lambert conformal (VNC) chart between two points far apart east–west crosses each meridian at a slightly different angle. The true track should therefore be measured",
    options: [
      "at the departure point.",
      "at the destination.",
      "at the meridian nearest the middle of the route.",
      "at any meridian; the answer is the same.",
    ],
    answer: 2,
    explain:
      "On a Lambert chart a straight line approximates a great circle, which crosses converging meridians at changing angles. Measuring at the mid-route meridian gives the average true track.",
    reference: "TP 12880 Navigation: charts and projections",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A passenger says they weigh 70 kg. For the weight and balance, that is about",
    options: ["32 lb.", "140 lb.", "154 lb.", "170 lb."],
    answer: 2,
    explain:
      "1 kg ≈ 2.2 lb, so 70 × 2.2 = 154 lb. 32 lb comes from dividing instead of multiplying.",
    reference: "TP 12880 Navigation: conversions",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A pilot adds 80 litres of fuel. That is about",
    options: ["21 US gal.", "18 imperial gal.", "30 US gal.", "Both 21 US gal and 18 imperial gal."],
    answer: 3,
    explain:
      "80 ÷ 3.785 ≈ 21.1 US gal; 80 ÷ 4.546 ≈ 17.6 imperial gal, so both are right. Know which gallon your POH uses.",
    reference: "TP 12880 Navigation: fuel conversions",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A NOTAM is valid '2612061230 TIL 2612061600'. Its period is",
    options: [
      "1230Z to 1600Z on 6 December 2026.",
      "12:30 local to 16:00 local on 6 December 2026.",
      "26 December from 0612 to 0616.",
      "1230Z on 6 December to 1600Z on 26 December 2026.",
    ],
    answer: 0,
    explain:
      "NOTAM times are YYMMDDhhmm in UTC: 26 12 06 1230 = 2026, December, 6th, 1230Z.",
    reference: "TP 12880 Navigation: NOTAM",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A METAR is issued at 1945Z. In Eastern Standard Time (UTC−5), that is",
    options: ["0045 EST.", "1445 EST.", "1545 EST.", "2445 EST."],
    answer: 1,
    explain:
      "Local = UTC − 5 in EST: 1945 − 5 h = 1445 EST. In summer (EDT, UTC−4) it would be 1545.",
    reference: "TP 12880 Navigation: time",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A pilot applies a variation of 8° W as if it were 8° E. After 120 NM, the aircraft will be about how far off track?",
    options: ["8 NM.", "16 NM.", "64 NM.", "32 NM."],
    answer: 3,
    explain:
      "Applying the variation the wrong way gives a heading error of twice the variation: 16°. By the 1-in-60 rule, 16° at 120 NM is 16 × 2 = 32 NM off track.",
    reference: "TP 12880 Navigation: variation, 1-in-60 rule",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "The wind is from the right of the planned track. To make good the track, the heading must be",
    options: [
      "to the left of the track.",
      "the same as the track.",
      "the reciprocal of the wind.",
      "to the right of the track.",
    ],
    answer: 3,
    explain:
      "Point the nose into the wind: with the wind from the right, steer to the right of the track so the drift carries the aircraft back onto it.",
    reference: "TP 12880 Navigation: wind correction",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "TAS 105 kt with a direct tailwind of 20 kt. The ground speed is",
    options: ["85 kt.", "105 kt.", "125 kt.", "145 kt."],
    answer: 2,
    explain:
      "With a direct tailwind, GS = TAS + wind = 105 + 20 = 125 kt. With a direct headwind it would be 85 kt.",
    reference: "TP 12880 Navigation: ground speed",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A handheld GPS displays an integrity (RAIM) warning during a VFR flight. The pilot should",
    options: [
      "keep relying on the GPS track line, since it is usually right.",
      "switch the unit off and on again to clear the warning message.",
      "climb higher until the warning goes away, then carry on.",
      "map read and use DR.",
    ],
    answer: 3,
    explain:
      "RAIM warns that the satellites in view can't guarantee the position's accuracy. Go back to map reading and dead reckoning and cross-check any GPS information.",
    reference: "TP 12880 Navigation: GNSS",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "ATC tells a VFR pilot 'squawk ident'. The pilot should",
    options: [
      "press IDENT once.",
      "select code 7700 until ATC confirms radar identification.",
      "change to code 1200 and then press the IDENT button.",
      "switch the transponder to standby, then back to ALT.",
    ],
    answer: 0,
    explain:
      "IDENT makes the aircraft's radar return stand out briefly. Press it only when asked, and leave the code alone.",
    reference: "TC AIM COM 8",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "On a VNC, an obstruction is labelled '2 140 (480)'. The ground elevation at its base is about",
    options: ["480 ft ASL.", "2 140 ft ASL.", "1 660 ft ASL.", "2 620 ft ASL."],
    answer: 2,
    explain:
      "The first number is the top of the obstruction ASL and the bracketed one its height AGL. Ground = 2 140 − 480 = 1 660 ft ASL.",
    reference: "TP 12880 Navigation: chart symbols",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "An aircraft is halfway between an isogonic line of 4° E and one of 2° W. The variation is about",
    options: ["1° E.", "3° E.", "1° W.", "2° E."],
    answer: 0,
    explain:
      "From 4° E to 2° W is a change of 6° (passing through 0°). Halfway is 3° from each: 4° E − 3° = 1° E.",
    reference: "TP 12880 Navigation: isogonic lines",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "50 nautical miles is about",
    options: ["43 statute miles.", "93 km.", "58 statute miles.", "Both 58 statute miles and 93 km."],
    answer: 3,
    explain:
      "1 NM ≈ 1.15 SM ≈ 1.852 km. 50 NM ≈ 57.5 SM and about 93 km. 43 is what you'd get converting the wrong way.",
    reference: "TP 12880 Navigation: conversions",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "An aircraft departs at 0950Z for a 155 NM flight at a ground speed of 124 kt. The ETA is",
    options: ["1105Z.", "1115Z.", "1125Z.", "1055Z."],
    answer: 0,
    explain:
      "155 ÷ 124 × 60 = 75 minutes. 0950Z + 1 h 15 min = 1105Z.",
    reference: "TP 12880 Navigation: time, speed and distance",
  },
];
