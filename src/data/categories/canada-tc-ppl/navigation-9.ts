import type { Question } from "../../../types";

const SYSTEM = "Navigation and Radio Aids";

// Canada TC PPL -- Navigation batch 9: departure along a parallel of
// latitude, maximum drift rule, VOR/DME off-track distance, TAS and density
// altitude by computer, time and UTC conversions, variation east, pilotage
// and DR technique. Original questions; numbers computed in Python.

export const CANADA_TC_PPL_NAVIGATION_9_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "At latitude 60°N, one degree of longitude measures about",
    options: ["60 NM.", "30 NM.", "15 NM.", "45 NM."],
    answer: 1,
    explain:
      "Meridians converge toward the poles, so a degree of longitude is 60 NM × cos(latitude). At 60°N: 60 × 0.5 = 30 NM. A degree of latitude is always 60 NM.",
    reference: "TP 12880 Navigation: latitude and longitude",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "At latitude 49°N, an aircraft flies due east through 1° of longitude. It covers about",
    options: ["39 NM.", "60 NM.", "49 NM.", "30 NM."],
    answer: 0,
    explain:
      "60 × cos 49° ≈ 60 × 0.656 ≈ 39 NM. The further from the equator, the shorter a degree of longitude becomes.",
    reference: "TP 12880 Navigation: latitude and longitude",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "A quick way to estimate the maximum possible drift is: wind speed ÷ TAS × 60. With a 20 kt wind and a TAS of 100 kt, the maximum drift is about",
    options: ["6°.", "20°.", "12°.", "2°."],
    answer: 2,
    explain:
      "20 ÷ 100 × 60 = 12°. That's the drift for a wind at 90° to the track; for other angles, take a fraction (roughly the sine of the angle between the wind and the track).",
    reference: "TP 12880 Navigation: wind correction, rules of thumb",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "The DME reads 30 NM and the VOR needle shows about 4° off the selected radial. The aircraft is about how far off the radial?",
    options: ["4 NM.", "0.5 NM.", "8 NM.", "2 NM."],
    answer: 3,
    explain:
      "By the 1-in-60 rule, 1° at 60 NM is 1 NM, so at 30 NM it's 0.5 NM per degree. 4° × 0.5 ≈ 2 NM (2.1 NM exactly).",
    reference: "TP 12880 Navigation: VOR and DME, 1-in-60 rule",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Pressure altitude 4 000 ft, OAT +15°C, CAS 105 kt. The TAS is about",
    options: ["105 kt.", "113 kt.", "125 kt.", "98 kt."],
    answer: 1,
    explain:
      "On the computer, 4 000 ft at +15°C gives a TAS of about 113 kt. ISA at 4 000 ft is +7°C, close to the 2%-per-1 000-ft estimate (105 × 1.08 ≈ 113 kt).",
    reference: "TP 12880 Navigation: navigation computer, TAS",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Pressure altitude 8 000 ft, OAT −5°C, CAS 120 kt. The TAS is about",
    options: ["120 kt.", "144 kt.", "106 kt.", "134 kt."],
    answer: 3,
    explain:
      "On the computer, 8 000 ft at −5°C gives a TAS of about 134 kt for 120 kt CAS. ISA at 8 000 ft is −1°C, so the air is slightly colder (denser) than standard and the TAS is a little below the 2%-per-1 000-ft estimate.",
    reference: "TP 12880 Navigation: navigation computer, TAS",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Pressure altitude 7 000 ft, OAT +20°C. The density altitude is about",
    options: ["7 000 ft.", "9 300 ft.", "4 700 ft.", "11 000 ft."],
    answer: 1,
    explain:
      "ISA at 7 000 ft is 15 − 14 = +1°C. The air is 19°C warmer: 19 × 120 ≈ 2 280 ft. DA ≈ 7 000 + 2 280 ≈ 9 300 ft, where a light aircraft's climb rate is badly reduced.",
    reference: "TP 12880 Navigation: density altitude",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A flight of 150 NM at a ground speed of 125 kt will take",
    options: ["1 h 12 min.", "1 h 20 min.", "1 h 02 min.", "1 h 30 min."],
    answer: 0,
    explain:
      "150 ÷ 125 = 1.2 h = 72 min = 1 h 12 min. A common slip is to read 1.2 h as 1 h 20 min.",
    reference: "TP 12880 Navigation: time, speed and distance",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "A flight departs Toronto at 1800 Eastern Daylight Time (UTC−4). In UTC, that is",
    options: ["1400Z.", "2300Z.", "2200Z.", "0200Z."],
    answer: 2,
    explain:
      "UTC = local + 4 h in EDT: 1800 + 4 = 2200Z. In winter (EST, UTC−5) the same local time would be 2300Z.",
    reference: "TP 12880 Navigation: time",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "True heading 090°, variation 15°E. The magnetic heading is",
    options: ["105°.", "075°.", "090°.", "060°."],
    answer: 1,
    explain:
      "East is least: subtract easterly variation. 090° − 15° = 075° M. With 15°W it would be 105° M.",
    reference: "TP 12880 Navigation: variation",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Runway 06 is in use and the wind is 120° at 25 kt. The crosswind component is about",
    options: ["25 kt.", "12 kt.", "8 kt.", "22 kt."],
    answer: 3,
    explain:
      "The wind is 60° off the runway (060° vs 120°). Crosswind = 25 × sin 60° ≈ 22 kt; headwind = 25 × cos 60° ≈ 12 kt.",
    reference: "TP 12880 Navigation: wind components",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Dead reckoning (DR) navigation is",
    options: [
      "navigating only by reference to visible landmarks.",
      "computing position from heading, speed, wind and time.",
      "navigating only with a GPS and its moving map.",
      "following a radio beam straight to a station.",
    ],
    answer: 1,
    explain:
      "DR uses known heading, airspeed, wind and time to work out where you should be. Pilotage (map reading) confirms or corrects the DR position against landmarks; good VFR navigation uses both.",
    reference: "TP 12880 Navigation: dead reckoning",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "The best checkpoints for VFR map reading are",
    options: [
      "small lakes in an area with hundreds of similar lakes.",
      "unique, easily identified features.",
      "All of the above.",
      "None of the above; checkpoints are not needed with GPS.",
    ],
    answer: 1,
    explain:
      "Choose features that can't be confused with anything nearby, ideally with confirming features around them. In much of Canada, small lakes all look alike; use the shape of big features and line features (rivers, roads, railways, power lines).",
    reference: "TP 12880 Navigation: pilotage",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "When map reading, the map should normally be held",
    options: [
      "north up.",
      "turned to match the track.",
      "upside down, but only for a southerly track.",
      "folded so that only the destination area shows.",
    ],
    answer: 1,
    explain:
      "Turning the map so the track points ahead makes features on the left of the aircraft appear on the left of the map. Read from the map to the ground (anticipate) rather than ground to map.",
    reference: "TP 12880 Navigation: pilotage",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A pilot expects a checkpoint at 1432 but it doesn't appear. The best first action is to",
    options: [
      "turn around immediately and fly back to the last fix.",
      "hold heading, check the HI, keep looking.",
      "descend to get a better view of the ground below.",
      "pick a new heading toward the nearest large town.",
    ],
    answer: 1,
    explain:
      "A few minutes' difference in ground speed is common. Hold heading, check the heading indicator is aligned with the compass, and look for the checkpoint and other features. If still unsure, use the lost procedures (climb, communicate, conserve fuel).",
    reference: "TP 12880 Navigation: pilotage, uncertainty of position",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "120 litres of AVGAS is about",
    options: [
      "32 US gal, weighing about 190 lb.",
      "26 US gal, weighing about 160 lb.",
      "45 US gal, weighing about 270 lb.",
      "32 US gal, weighing about 240 lb.",
    ],
    answer: 0,
    explain:
      "120 ÷ 3.785 ≈ 31.7 US gal. At about 6 lb per US gal, that's about 190 lb (or 120 × 0.72 ≈ 86 kg).",
    reference: "TP 12880 Navigation: fuel conversions",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Heading 010° (magnetic), the ADF shows a relative bearing of 350°. The aircraft is",
    options: [
      "heading straight for the station on a 360° bearing.",
      "abeam the station, with it off the left wingtip.",
      "flying away from the station on the 010° bearing.",
      "heading 10° right of the station.",
    ],
    answer: 3,
    explain:
      "MB to the station = MH + RB = 010° + 350° = 360°. The station is 10° left of the nose, so the aircraft is heading 10° right of the direct bearing.",
    reference: "TP 12880 Navigation: ADF",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Before a cross-country flight, the pilot draws 10 NM marks along the track line on the chart. The main purpose is to",
    options: [
      "TC requires it.",
      "check distance and ground speed quickly.",
      "show where the controlled airspace boundaries are.",
      "mark the points at which to change fuel tanks.",
    ],
    answer: 1,
    explain:
      "Distance marks (and often time marks) let you see at a glance how far you've come, check the ground speed and revise ETAs without measuring in the air.",
    reference: "TP 12880 Navigation: flight preparation",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "An aircraft covers 18 NM between two checkpoints in 8 minutes. Its ground speed is",
    options: ["135 kt.", "144 kt.", "126 kt.", "112 kt."],
    answer: 0,
    explain:
      "GS = distance ÷ time = 18 NM ÷ 8 min × 60 = 135 kt. Equivalent: 18 ÷ 8 = 2.25 NM per minute.",
    reference: "TP 12880 Navigation: time, speed and distance",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "With a ground speed of 135 kt, the remaining 63 NM to the destination will take about",
    options: ["47 min.", "28 min.", "35 min.", "42 min."],
    answer: 1,
    explain:
      "135 kt = 2.25 NM per minute. 63 ÷ 2.25 = 28 minutes.",
    reference: "TP 12880 Navigation: time, speed and distance",
  },
];
