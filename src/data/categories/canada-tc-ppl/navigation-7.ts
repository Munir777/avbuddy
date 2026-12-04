import type { Question } from "../../../types";

const SYSTEM = "Navigation and Radio Aids";

// Canada TC PPL -- Navigation batch 7: ADF relative-bearing arithmetic,
// time to station, station passage, DME slant range, NDB errors and thunderstorm static.
// Original questions; facts from TP 12880 and standard navigation theory.

export const CANADA_TC_PPL_NAVIGATION_7_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "An aircraft is on a magnetic heading of 060°, and the ADF shows a relative bearing of 090°. The magnetic bearing TO the NDB is",
    options: ["330°.", "150°.", "030°.", "090°."],
    answer: 1,
    explain:
      "Magnetic bearing to the station = magnetic heading + relative bearing = 060° + 090° = 150°. 330° is the reciprocal (the bearing from the station), and 030° comes from subtracting instead of adding.",
    reference: "TP 12880 Navigation: ADF, relative and magnetic bearings",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "On a magnetic heading of 300° the ADF shows a relative bearing of 045°. What is the magnetic bearing FROM the NDB to the aircraft?",
    options: ["345°.", "255°.", "075°.", "165°."],
    answer: 3,
    explain:
      "MH + RB = 300° + 045° = 345°, the bearing TO the station. The bearing FROM the station is the reciprocal: 345° − 180° = 165°. That's the radial-style bearing you would plot from the NDB on the chart.",
    reference: "TP 12880 Navigation: ADF, relative and magnetic bearings",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "On a magnetic heading of 270° the ADF needle points to 315° relative. The magnetic bearing TO the station is",
    options: ["225°.", "045°.", "315°.", "255°."],
    answer: 0,
    explain:
      "270° + 315° = 585°; subtract 360° to get 225°. A relative bearing of 315° means the station is 45° left of the nose, and 270° − 45° = 225° confirms it.",
    reference: "TP 12880 Navigation: ADF, relative and magnetic bearings",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "With the NDB off the wingtip, the relative bearing changes by 10° in 2 minutes. The time to the station is about",
    options: ["5 minutes.", "20 minutes.", "12 minutes.", "10 minutes."],
    answer: 2,
    explain:
      "Time to station (min) = time for the bearing change (min) × 60 ÷ degrees of change = 2 × 60 ÷ 10 = 12 minutes. The same 1-in-60 relation is behind the formula.",
    reference: "TP 12880 Navigation: radio aids, time and distance to a station",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "With thunderstorms in the area, the ADF needle may",
    options: [
      "lock firmly onto the NDB and ignore all interference.",
      "swing toward lightning discharges.",
      "reverse-sense.",
      "only be affected if the storm is overhead the NDB.",
    ],
    answer: 1,
    explain:
      "NDBs use low and medium frequencies, which pick up static from electrical discharges. In thunderstorm areas the ADF needle can swing toward the lightning, making bearings unreliable.",
    reference: "TP 12880 Navigation: ADF errors",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Flying directly over an NDB, station passage is shown when the ADF needle",
    options: [
      "stops moving and points to 090° or 270°.",
      "swings from the nose to the tail.",
      "stays on the nose.",
      "becomes unstable and then points to the nearest wingtip.",
    ],
    answer: 1,
    explain:
      "Inbound, the needle points to the nose (0° relative). Passing over the station it swings through to the tail (180° relative). Close to the station it may become sensitive and wander first, so wait for a definite reversal.",
    reference: "TP 12880 Navigation: ADF, station passage",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "An aircraft passes directly over a DME station at 6 000 ft AGL. The DME will show about",
    options: [
      "0 NM.",
      "1 NM.",
      "6 NM.",
      "no reading until the aircraft is clear of the station.",
    ],
    answer: 1,
    explain:
      "DME measures slant range, the straight-line distance from the aircraft to the station. Directly overhead, that's the height: 6 000 ft is about 1 NM (1 NM ≈ 6 080 ft).",
    reference: "TP 12880 Navigation: DME, slant range",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "The difference between DME slant range and the actual ground distance is greatest when the aircraft is",
    options: [
      "far from the station at a low altitude, on any bearing.",
      "flying directly away from the station at any speed.",
      "close to the station and high.",
      "low, below line of sight.",
    ],
    answer: 2,
    explain:
      "The error comes from the height component of the slant range. Close in and high, the height is a large part of the distance. Far out and low, slant range and ground distance are almost the same.",
    reference: "TP 12880 Navigation: DME, slant range",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "In a crosswind, a pilot 'homes' to an NDB by keeping the ADF needle on the nose. The aircraft will follow",
    options: [
      "a straight track directly to the station.",
      "a track that crosses to the far side of the station first.",
      "a curved track, ending into wind.",
      "a track that stays parallel to the planned course.",
    ],
    answer: 2,
    explain:
      "Homing points the nose at the station but doesn't correct for drift, so the aircraft is blown downwind and keeps turning. The path curves and ends up heading into the wind near the station. To fly a straight track you must track: hold a wind-correction angle.",
    reference: "TP 12880 Navigation: ADF, homing and tracking",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Coastal refraction of an NDB signal is least when the signal crosses the coastline",
    options: [
      "at right angles.",
      "at a shallow angle.",
      "parallel to the shore.",
      "at night.",
    ],
    answer: 0,
    explain:
      "Signals bend as they pass from land to water, and the bending is greatest when they cross the coast at a shallow angle. Bearings taken from signals that cross the coast at or near 90° are the most reliable.",
    reference: "TP 12880 Navigation: ADF errors",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "ADF bearings taken in a turn are unreliable mainly because",
    options: [
      "the NDB signal is weaker at low elevation angles in a turn.",
      "night effect becomes strongest whenever the aircraft is banked.",
      "the tilted antenna causes dip error.",
      "the heading indicator precesses in turns, giving false bearings.",
    ],
    answer: 2,
    explain:
      "When the aircraft banks, the loop antenna tilts and the ADF bearing is distorted (dip error). Read bearings with the wings level. Night effect depends on the time of day (dusk and dawn), not on bank.",
    reference: "TP 12880 Navigation: ADF errors",
  },
];
