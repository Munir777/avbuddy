import type { Question } from "../../../types";

// Canada TC PPL -- Navigation and Radio Aids, batch 3.
// Original questions. Numerical answers were computed before being written.
const SYSTEM = "Navigation and Radio Aids";

export const CANADA_TC_PPL_NAVIGATION_3_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Your position is halfway between isogonic lines of 12° W and 14° W. The variation to use is about",
    options: [
      "12° W.",
      "14° W.",
      "26° W.",
      "13° W.",
    ],
    answer: 3,
    explain:
      "Interpolate between isogonals: halfway between 12° W and 14° W is 13° W. Variation changes gradually across a chart, so on long legs measure it near the middle of the leg.",
    reference: "TP 12880 Navigation: variation, isogonals",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Using a density of about 0.72 kg per litre, 120 litres of AVGAS weighs about",
    options: [
      "167 kg (368 lb).",
      "86 kg (190 lb).",
      "120 kg (265 lb).",
      "54 kg (119 lb).",
    ],
    answer: 1,
    explain:
      "120 L × 0.72 kg/L ≈ 86 kg, and 86 × 2.2 ≈ 190 lb. Dividing by 0.72 instead of multiplying gives 167 kg, a classic error. Fuel weight matters for weight and balance and takeoff performance.",
    reference: "Navigation theory: fuel conversions",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "The planned track is 300° and the wind is from the left (south-west). Compared with the track, the heading will be",
    options: [
      "left of 300°, into the wind.",
      "right of 300°, away from the wind.",
      "exactly 300°, since wind only affects speed.",
      "the reciprocal, 120°, to cancel the wind.",
    ],
    answer: 0,
    explain:
      "To hold a track, turn the heading into the wind. A wind from the left pushes the aircraft right of track, so the heading must be to the left of 300°.",
    reference: "Navigation theory: triangle of velocities",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "With a 20 kt direct headwind and a TAS of 100 kt, flying a 60 NM leg takes",
    options: [
      "36 minutes.",
      "30 minutes.",
      "45 minutes.",
      "60 minutes.",
    ],
    answer: 2,
    explain:
      "Ground speed = 100 − 20 = 80 kt. Time = 60 ÷ 80 × 60 = 45 minutes. Using TAS instead of ground speed gives 36 minutes, an error that eats into the fuel reserve.",
    reference: "Navigation theory: time, speed and distance",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "At the same altitude and indicated airspeed, warmer-than-standard air makes the true airspeed",
    options: [
      "lower than in standard air.",
      "the same as in standard air.",
      "equal to the indicated airspeed.",
      "higher than in standard air.",
    ],
    answer: 3,
    explain:
      "Warm air is less dense, so a given IAS corresponds to a higher TAS. That is why the flight computer needs OAT as well as pressure altitude to find TAS.",
    reference: "TP 12880 Navigation: indicated, calibrated and true airspeed",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Lines drawn on the chart 10° either side of the planned track, starting at the departure point, are used to",
    options: [
      "mark the lateral edges of controlled airspace.",
      "estimate drift and track error by eye.",
      "show how far the 10-minute fuel reserve reaches.",
      "plot the isogonic lines between known points.",
    ],
    answer: 1,
    explain:
      "10° drift lines (fan lines) let the pilot estimate track error by eye from a pinpoint between the lines, without measuring. Combined with the 1-in-60 rule, they make corrections fast.",
    reference: "TP 12880 Navigation: determining drift by 10° lines",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "The 'visual alteration' method of regaining track means",
    options: [
      "fly to a feature on track ahead, then reset heading.",
      "turn 90° toward the planned track until it is regained.",
      "fly the reciprocal heading for 5 minutes, then try again.",
      "climb until the destination aerodrome comes into sight.",
    ],
    answer: 0,
    explain:
      "With good visibility, pick a recognizable feature on the planned track ahead, head for it, and on reaching it set a new heading with the drift correction learned from the error. Turning 90° wastes time and fuel.",
    reference: "TP 12880 Navigation: visual alteration method",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A GPS shows the aircraft's altitude. For maintaining assigned or cruising altitudes, the pilot should use",
    options: [
      "the GPS altitude, because it is more accurate.",
      "the average of the GPS and altimeter readings.",
      "the GPS altitude above 3 000 ft AGL only.",
      "the barometric altimeter, set as required.",
    ],
    answer: 3,
    explain:
      "Cruising altitudes, ATC assignments and traffic separation are all based on the barometric altimeter. GPS altitude is geometric and can differ by hundreds of feet from what other aircraft see on their altimeters.",
    reference: "TP 12880 Navigation: GNSS limitations",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Before relying on a portable GPS, the pilot should check that",
    options: [
      "its aeronautical database is current.",
      "it is set to show distances in statute miles.",
      "the ELT is switched off.",
      "the transponder is on standby.",
    ],
    answer: 0,
    explain:
      "An out-of-date database can show wrong frequencies, airspace boundaries or aerodrome data. Also check battery power, mounting and that it does not interfere with other equipment.",
    reference: "TP 12880 Navigation: GNSS use and limitations",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Lithium batteries in portable electronic devices are a concern in the cockpit mainly because they",
    options: [
      "interfere with the magnetic compass only.",
      "can overheat and catch fire (thermal runaway).",
      "make the aircraft too heavy.",
      "drain the aircraft's main battery.",
    ],
    answer: 1,
    explain:
      "Damaged or overcharged lithium batteries can go into thermal runaway, producing intense heat, smoke and fire. Keep devices where they can be watched and reached, avoid crushing them, and know how to deal with a battery fire.",
    reference: "TP 12880 Navigation: EFB and PEDs, fire hazards; AC 700-065",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Flying at 10 000 ft above the terrain, the approximate VHF reception range is",
    options: [
      "62 NM.",
      "250 NM.",
      "123 NM.",
      "1 000 NM.",
    ],
    answer: 2,
    explain:
      "VHF range ≈ 1.23 × √(height in ft) = 1.23 × 100 = 123 NM. Climbing is often the quickest way to reach a station or ATC unit you cannot hear.",
    reference: "TP 12880 Navigation: reception limitations",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A Mode S transponder differs from a Mode A/C transponder in that it",
    options: [
      "does not report pressure altitude to ATC.",
      "only works above 12 500 ft ASL.",
      "replaces the need for a VHF voice radio.",
      "has a unique address and can be selectively interrogated.",
    ],
    answer: 3,
    explain:
      "Mode S has a unique 24-bit address, can be interrogated selectively, and supports data link functions such as ADS-B and TCAS coordination. It still reports pressure altitude, and it does not replace voice radio.",
    reference: "TP 12880 Navigation: transponder",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Departing on a true track of 075°, the aircraft must return to the departure point. The return true track is",
    options: [
      "255°.",
      "075°.",
      "105°.",
      "345°.",
    ],
    answer: 0,
    explain:
      "Reciprocal track = 075° + 180° = 255°. The return heading will differ from 255° by the wind correction, which reverses side on the way back.",
    reference: "TP 12880 Navigation: return to departure point",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Variation differs from deviation in that variation",
    options: [
      "depends on the aircraft's heading.",
      "depends on geographic location.",
      "is shown on the compass correction card.",
      "is caused by the aircraft's electrical equipment.",
    ],
    answer: 1,
    explain:
      "Variation depends on where you are on the earth and is shown by isogonals on the chart. Deviation depends on the aircraft and its heading, is caused by its own magnetic fields, and is recorded on the compass card.",
    reference: "TP 12880 Navigation: variation and deviation",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Air position, as used in dead reckoning, is",
    options: [
      "the position over the ground after allowing for the wind.",
      "the aircraft's altitude above mean sea level.",
      "the still-air position from heading, TAS and time.",
      "the position reported by ATC from surveillance radar.",
    ],
    answer: 2,
    explain:
      "Air position is where the aircraft would be after flying a given heading at TAS for a given time in still air. Applying the wind's effect for the same time gives the DR ground position.",
    reference: "TP 12880 Navigation: definitions, air position and ground position",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Before departure, the pilot learns that the wind at cruising altitude is much stronger than forecast and on the nose. The most important planning check is",
    options: [
      "whether fuel still covers the flight plus the reserve.",
      "whether the transponder code needs to be changed.",
      "whether the ELT battery is still within its date.",
      "whether the aircraft is still within its CG limits.",
    ],
    answer: 0,
    explain:
      "A stronger headwind lowers ground speed and raises fuel used. Re-check the time en route and fuel against the legal reserve (30 minutes by day, 45 at night), and plan a fuel stop if needed.",
    reference: "TP 12880 Navigation: fuel requirements; CAR 602.88",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "The Canada Flight Supplement aerodrome entry gives runway lengths in",
    options: [
      "metres only.",
      "nautical miles.",
      "feet.",
      "kilometres.",
    ],
    answer: 2,
    explain:
      "CFS runway dimensions are given in feet, which is what Canadian aircraft performance charts and the TC AIM use. Always compare takeoff and landing distances from the flight manual with the available runway.",
    reference: "TP 12880 Navigation: use of the Canada Flight Supplement",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "When should a pilot check NOTAMs?",
    options: [
      "Only when the flight will enter controlled airspace.",
      "About once a week, since NOTAMs rarely change.",
      "Only for the destination, not the departure aerodrome.",
      "Before every flight, for the whole route and alternates.",
    ],
    answer: 3,
    explain:
      "NOTAMs announce changes that may not be on charts or in the CFS: closed runways, unserviceable navaids, restricted airspace, forest fire areas, obstacles. They can be issued at any time, so check them before every flight.",
    reference: "TP 12880 Navigation: pre-flight preparation, NOTAM",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "When choosing a route for a VFR cross-country flight, a key consideration is",
    options: [
      "terrain, weather, airspace and landing options en route.",
      "picking the straightest possible line on the chart.",
      "avoiding all lakes, whatever the other alternatives.",
      "flying the route that passes over the most VORs.",
    ],
    answer: 0,
    explain:
      "A good VFR route balances distance against terrain and obstacle height, expected weather, airspace (and any clearances needed), good checkpoints, and places to divert or land in an emergency. The direct line is not always the best.",
    reference: "TP 12880 Navigation: factors affecting choice of route",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "An aircraft flies 64 NM in 32 minutes, then still has 112 NM to go. At the same ground speed, the remaining time is",
    options: [
      "56 minutes.",
      "64 minutes.",
      "44 minutes.",
      "72 minutes.",
    ],
    answer: 0,
    explain:
      "Ground speed = 64 NM in 32 min = 2 NM/min (120 kt). Remaining time = 112 ÷ 2 = 56 minutes. NM-per-minute is the quickest mental method in flight.",
    reference: "TP 12880 Navigation: in-flight log and mental calculations",
  },
];
