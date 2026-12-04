import type { Question } from "../../../types";

// Canada TC PPL -- questions that need a picture: GFA-style panels, front
// symbols, isobars, approach slope indicators, runway markings and flight
// instruments. All diagrams are original SVG illustrations drawn for
// AvBuddy (public/diagrams/ppl-*.svg); none are copied from NAV CANADA or
// Transport Canada products. The GFA-style panels are simplified
// illustrations of how GFA charts present information, not real charts.

export const CANADA_TC_PPL_DIAGRAM_QUESTIONS: Question[] = [
  // ---- Meteorology: GFA-style clouds and weather panel ----
  {
    id: 1,
    system: "Meteorology",
    diagram: "/diagrams/ppl-gfa-clouds-weather.svg",
    q: "On the GFA-style clouds and weather panel shown, what cloud base is forecast at point X?",
    options: [
      "300 ft AGL.",
      "3 000 ft ASL.",
      "3 000 ft AGL.",
      "1 500 ft ASL.",
    ],
    answer: 1,
    explain:
      "X is inside the scalloped area, so the box applies: BKN CU 30 means broken cumulus with bases at 3 000 ft. GFA heights are in hundreds of feet ASL unless marked AGL. Reading '30' as 300 ft, or treating it as AGL, are the usual mistakes.",
    reference: "TC AIM MET 4 (GFA clouds and weather chart)",
  },
  {
    id: 2,
    system: "Meteorology",
    diagram: "/diagrams/ppl-gfa-clouds-weather.svg",
    q: "On the panel shown, the tops of the forecast cloud are at",
    options: [
      "1 200 ft ASL.",
      "12 000 ft AGL.",
      "12 000 ft ASL.",
      "120 ft above the cloud base.",
    ],
    answer: 2,
    explain:
      "'TOP 120' means tops at 12 000 ft ASL. Like other GFA heights, it is in hundreds of feet above sea level. Knowing the tops tells you whether VFR over the top is possible and how much cloud you would have to climb through.",
    reference: "TC AIM MET 4 (GFA clouds and weather chart)",
  },
  {
    id: 3,
    system: "Meteorology",
    diagram: "/diagrams/ppl-gfa-clouds-weather.svg",
    q: "In the panel shown, 'PTCHY CIG 15 AGL' means",
    options: [
      "patchy ceilings as low as 1 500 ft above ground level.",
      "ceilings everywhere at 1 500 ft above sea level.",
      "patchy cloud tops at 15 000 ft.",
      "patches of fog 15 ft thick over low ground.",
    ],
    answer: 0,
    explain:
      "This line is explicitly marked AGL: in patches, ceilings are as low as 1 500 ft above the ground. Forecasters add AGL to ceiling remarks because ASL heights over varied terrain would be misleading. For a VFR pilot, that is the line that matters most.",
    reference: "TC AIM MET 4 (GFA clouds and weather chart)",
  },
  {
    id: 4,
    system: "Meteorology",
    diagram: "/diagrams/ppl-gfa-clouds-weather.svg",
    q: "In the panel shown, 'OCNL 3SM -SHRA BR' means",
    options: [
      "visibility 3 SM throughout, in steady light rain and blowing snow.",
      "occasional visibility of 3 SM in light rain showers and mist.",
      "a 30% chance of light rain showers, with mist after 3 hours.",
      "occasional showers 3 SM from the shoreline only.",
    ],
    answer: 1,
    explain:
      "OCNL means occasional, 3SM is the visibility, -SHRA is light rain showers, and BR is mist. Outside those occasional showers, visibility is better than 3 SM. BR is mist, not blowing snow (BLSN).",
    reference: "TC AIM MET 4; MET 8.2 (weather abbreviations)",
  },
  {
    id: 5,
    system: "Meteorology",
    diagram: "/diagrams/ppl-gfa-clouds-weather.svg",
    q: "Point Y lies outside the scalloped area on the panel shown. This means",
    options: [
      "the same cloud and weather as in the box are forecast at Y.",
      "Y is forecast to be in fog, as it is near the shoreline.",
      "the conditions in the box are not forecast at Y.",
      "no forecast of any kind is available for point Y.",
    ],
    answer: 2,
    explain:
      "The scalloped line encloses the area to which the text box applies. Outside it, those conditions are not forecast, although the panel may describe other weather elsewhere and the general cloud amount may be lower. Always check which outline a box belongs to.",
    reference: "TC AIM MET 4 (GFA clouds and weather chart)",
  },

  // ---- Meteorology: GFA-style icing, turbulence and freezing level ----
  {
    id: 6,
    system: "Meteorology",
    diagram: "/diagrams/ppl-gfa-icing-frzlvl.svg",
    q: "On the GFA-style icing and freezing level panel shown, what is the freezing level at point P?",
    options: [
      "At the surface.",
      "2 500 ft ASL.",
      "7 500 ft ASL.",
      "5 000 ft ASL.",
    ],
    answer: 3,
    explain:
      "P sits on the dashed freezing-level line labelled 50, which means 5 000 ft ASL. Above that height the air is below 0°C, so cloud or precipitation there can produce icing.",
    reference: "TC AIM MET 4 (GFA icing, turbulence and freezing level chart)",
  },
  {
    id: 7,
    system: "Meteorology",
    diagram: "/diagrams/ppl-gfa-icing-frzlvl.svg",
    q: "The box 'MDT MX ICG 40-110' on the panel shown means",
    options: [
      "moderate mixed icing from 4 000 to 11 000 ft ASL in the area.",
      "moderate icing for the first 40 to 110 minutes after takeoff.",
      "mixed precipitation, 40% probability, up to 11 000 ft ASL.",
      "maximum icing at 4 000 ft, decreasing to nil by 11 000 ft.",
    ],
    answer: 0,
    explain:
      "MDT = moderate, MX = mixed (rime and clear), ICG = icing, 40-110 = from 4 000 to 11 000 ft ASL, within the outline. Moderate icing calls for ice protection or a diversion. A light aircraft without ice protection should not enter that area in cloud.",
    reference: "TC AIM MET 4; MET 2.2 (icing intensity)",
  },
  {
    id: 8,
    system: "Meteorology",
    diagram: "/diagrams/ppl-gfa-icing-frzlvl.svg",
    q: "Along the dashed line labelled 'SFC' on the panel shown, the freezing level is",
    options: [
      "at 1 000 ft ASL, the lowest level shown on any GFA.",
      "at the surface, so any precipitation may freeze.",
      "unknown, because SFC means 'surface data missing'.",
      "above the highest forecast cloud tops in the region.",
    ],
    answer: 1,
    explain:
      "SFC means the freezing level is at the surface: air temperatures are at or below 0°C from the ground up (unless there is an inversion). Watch for freezing precipitation, frost and airframe icing anywhere you meet visible moisture.",
    reference: "TC AIM MET 4 (GFA icing, turbulence and freezing level chart)",
  },

  // ---- Meteorology: fronts, isobars, wind sock ----
  {
    id: 9,
    system: "Meteorology",
    diagram: "/diagrams/ppl-front-symbols.svg",
    q: "On the diagram shown, which line represents a warm front?",
    options: [
      "Line A.",
      "Line B.",
      "Line C.",
      "Line D.",
    ],
    answer: 1,
    explain:
      "A warm front is drawn in red with semicircles on the side toward which it is moving (line B). A cold front is blue with triangles (A), a stationary front alternates blue triangles and red semicircles on opposite sides (C), and an occluded front is purple with both symbols on the same side (D).",
    reference: "TP 12880 Meteorology: weather maps, symbols and decoding",
  },
  {
    id: 10,
    system: "Meteorology",
    diagram: "/diagrams/ppl-front-symbols.svg",
    q: "On the diagram shown, which line represents an occluded front?",
    options: [
      "Line A.",
      "Line B.",
      "Line C.",
      "Line D.",
    ],
    answer: 3,
    explain:
      "An occluded front (line D) is drawn in purple with triangles and semicircles alternating on the same side. Line C also alternates symbols, but on opposite sides and in two colours, which is a stationary front.",
    reference: "TP 12880 Meteorology: weather maps, symbols and decoding",
  },
  {
    id: 11,
    system: "Meteorology",
    diagram: "/diagrams/ppl-front-symbols.svg",
    q: "Line C on the diagram shown is",
    options: [
      "a cold front moving south.",
      "a warm front moving north.",
      "a stationary front.",
      "a trough of low pressure.",
    ],
    answer: 2,
    explain:
      "Alternating blue triangles and red semicircles pointing in opposite directions show a stationary front: neither air mass is advancing. Its weather can persist over the same area for a long time.",
    reference: "TP 12880 Meteorology: fronts, types",
  },
  {
    id: 12,
    system: "Meteorology",
    diagram: "/diagrams/ppl-isobars-a-b.svg",
    q: "On the chart shown, where would you expect the stronger surface wind?",
    options: [
      "At B, because high pressure produces strong winds.",
      "At A, where the isobars are closely spaced.",
      "The same at A and B, since both are on an isobar.",
      "At B, because the isobars there are farther apart.",
    ],
    answer: 1,
    explain:
      "Wind strength depends on the pressure gradient, shown by the spacing of the isobars, not on whether pressure is high or low. The isobars around A are packed tightly, so the gradient and the wind are stronger there. Widely spaced isobars around B mean light winds.",
    reference: "TP 12880 Meteorology: isobars; pressure gradient",
  },
  {
    id: 13,
    system: "Meteorology",
    diagram: "/diagrams/ppl-windsock-east.svg",
    q: "The wind direction indicator is seen from above, with north at the top. The wind is blowing",
    options: [
      "from the east.",
      "from the north.",
      "from the south.",
      "from the west.",
    ],
    answer: 3,
    explain:
      "A wind sock streams downwind, away from where the wind comes from. Here it points east, so the wind is from the west. Wind direction is always named for where it comes from. A fully extended sock indicates a strong wind, about 15 kt or more.",
    reference: "CAR 301.06; TP 12880 Meteorology: wind",
  },

  // ---- Air Law: aerodrome markings ----
  {
    id: 14,
    system: "Air Law and Procedures",
    diagram: "/diagrams/ppl-runway-x.svg",
    q: "A runway is marked with large white X symbols, as shown. This means",
    options: [
      "the runway is closed.",
      "the runway is a crosswind runway only.",
      "the runway is for helicopter use only.",
      "the runway is under ATC control.",
    ],
    answer: 0,
    explain:
      "X markings on a runway or taxiway mean it is closed and must not be used. Check NOTAMs during flight planning: a closed runway may change which runways are available or make the aerodrome unusable for your aircraft.",
    reference: "CAR 301.04; TP 312 (aerodrome markings)",
  },

  // ---- Aeronautics - General Knowledge: approach slope indicators ----
  {
    id: 15,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-papi-wwwr.svg",
    q: "On final approach you see the PAPI shown: three white lights and one red. You are",
    options: [
      "on the correct approach slope.",
      "slightly below the approach slope.",
      "slightly above the approach slope.",
      "well below the approach slope.",
    ],
    answer: 2,
    explain:
      "Three white and one red means slightly high. Two white and two red is on slope, one white and three red is slightly low, four red is well below, and four white is well above.",
    reference: "TP 12880 AGK: VASIS, PAPI",
  },
  {
    id: 16,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-papi-wrrr.svg",
    q: "On final approach you see the PAPI shown: one white light and three red. You are",
    options: [
      "slightly below the approach slope.",
      "slightly above the approach slope.",
      "on the correct approach slope.",
      "well above the approach slope.",
    ],
    answer: 0,
    explain:
      "One white and three red means slightly low. Correct by reducing the rate of descent (usually with a little power) until two white and two red show. Don't wait for four reds.",
    reference: "TP 12880 AGK: VASIS, PAPI",
  },
  {
    id: 17,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-papi-rrrr.svg",
    q: "On final approach you see the PAPI shown: all four lights red. This means",
    options: [
      "you are slightly low, but within normal tolerance.",
      "you are well above the slope and should descend faster.",
      "the PAPI is switched off for maintenance work.",
      "you are well below the slope; obstacle clearance is not assured.",
    ],
    answer: 3,
    explain:
      "All four red means well below the approach slope, where obstacle clearance is no longer assured. Stop descending and climb back to the slope, or go around. 'Red over red, you're dead' sums up the danger.",
    reference: "TP 12880 AGK: VASIS, PAPI",
  },
  {
    id: 18,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-vasi-red-over-white.svg",
    q: "On final approach you see the two-bar VASI shown, with the far bar red and the near bar white. You are",
    options: [
      "too high.",
      "on the approach slope.",
      "too low.",
      "too far to the left of the centreline.",
    ],
    answer: 1,
    explain:
      "Red over white means on slope: you are above the near bar's beam (white) and below the far bar's beam (red). White over white is too high, and red over red is too low. A VASI gives vertical guidance only, not lateral.",
    reference: "TP 12880 AGK: VASIS, VASI",
  },
  {
    id: 19,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-vasi-white-over-white.svg",
    q: "On final approach you see the two-bar VASI shown, with both bars white. You should",
    options: [
      "continue, since white means you are on the approach slope.",
      "reduce your rate of descent, because you are too low.",
      "steepen your descent to regain the slope; you are high.",
      "go around, since the VASI must be unserviceable.",
    ],
    answer: 2,
    explain:
      "White over white means you are above the slope. Increase the descent rate (reduce power, or extend flap if appropriate) until you see red over white. Mixing up which colour means 'high' is the classic error: white = high, red = low.",
    reference: "TP 12880 AGK: VASIS, VASI",
  },

  // ---- Aeronautics - General Knowledge: runway markings ----
  {
    id: 20,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-runway-displaced-threshold.svg",
    q: "The runway shown has white arrows leading to a threshold bar. Landing in the direction shown, the pilot",
    options: [
      "may touch down on the arrows if the runway is short for the aircraft.",
      "must not use the arrowed area for any purpose, including takeoff.",
      "must hold short of the bar until cleared by ATC or the FSS.",
      "must touch down past the bar; arrows are usable for takeoff.",
    ],
    answer: 3,
    explain:
      "White arrows leading to a threshold bar mark a displaced threshold. Landing aircraft must touch down beyond it, often to give obstacle clearance on approach, but the area before it can be used for takeoff and for roll-out when landing from the other direction.",
    reference: "TP 12880 AGK: flight operations, displaced threshold",
  },
  {
    id: 21,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-runway-chevrons.svg",
    q: "The area before the runway threshold shown is marked with yellow chevrons. This area",
    options: [
      "is not for normal aircraft use: no taxi, takeoff or landing.",
      "is a displaced threshold area that may be used for takeoff.",
      "is a holding area for aircraft waiting for takeoff clearance.",
      "is a helicopter landing pad marked at the end of the runway.",
    ],
    answer: 0,
    explain:
      "Yellow chevrons mark a paved area before the threshold (such as a blast pad or stopway) that is not intended for normal aircraft use. Unlike a displaced threshold area with white arrows, it must not be used for taxi, takeoff or landing.",
    reference: "TP 12880 AGK: flight operations; TP 312 (aerodrome markings)",
  },

  // ---- Aeronautics - General Knowledge: airspeed indicator ----
  {
    id: 22,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-asi-arcs.svg",
    q: "Using the airspeed indicator shown, the maximum flap extended speed (Vfe) is",
    options: [
      "40 kt.",
      "85 kt.",
      "125 kt.",
      "160 kt.",
    ],
    answer: 1,
    explain:
      "Vfe is the top of the white arc: 85 kt. The bottom of the white arc (40 kt) is Vso, the top of the green arc (125 kt) is Vno, and the red line (160 kt) is Vne.",
    reference: "TP 12880 AGK: airspeed indicator markings",
  },
  {
    id: 23,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-asi-arcs.svg",
    q: "Using the airspeed indicator shown, the maximum structural cruising speed (Vno) is",
    options: [
      "85 kt.",
      "160 kt.",
      "125 kt.",
      "100 kt.",
    ],
    answer: 2,
    explain:
      "Vno is where the green arc ends and the yellow arc begins: 125 kt. Above Vno (the yellow caution range) the aircraft should be flown only in smooth air. 160 kt, the red line, is Vne.",
    reference: "TP 12880 AGK: airspeed indicator markings",
  },
  {
    id: 24,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-asi-arcs.svg",
    q: "Using the airspeed indicator shown, the stall speed in the clean configuration (Vs1) is about",
    options: [
      "48 kt.",
      "40 kt.",
      "85 kt.",
      "60 kt.",
    ],
    answer: 0,
    explain:
      "Vs1, the clean stall speed at maximum weight, is the bottom of the green arc, about 48 kt here. The bottom of the white arc (40 kt) is Vso, the stall speed in the landing configuration. Both are published for maximum weight; the stall speed is lower when lighter.",
    reference: "TP 12880 AGK: airspeed indicator markings",
  },

  // ---- Aeronautics - General Knowledge: turn coordinator ----
  {
    id: 25,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-tc-left-ball-left.svg",
    q: "In a left turn, the turn coordinator shows the indication in the diagram, with the ball displaced toward the low (left) wing. The aircraft is",
    options: [
      "in a coordinated standard-rate turn to the left.",
      "skidding; reduce left rudder to centre the ball.",
      "turning right with too much bank for the rate.",
      "slipping; add left rudder or reduce bank.",
    ],
    answer: 3,
    explain:
      "The miniature aircraft shows a left turn, and the ball has moved toward the low (left) wing: that is a slip, with not enough rudder for the bank. 'Step on the ball': add left rudder, or reduce the bank angle.",
    reference: "TP 12880 AGK: turn coordinator; slip and skid",
  },
  {
    id: 26,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-tc-left-ball-right.svg",
    q: "In a left turn, the turn coordinator shows the indication in the diagram, with the ball displaced to the right (outside of the turn). The aircraft is",
    options: [
      "slipping; add more left rudder to centre the ball.",
      "skidding; ease off the left rudder.",
      "in a coordinated turn, so no correction is needed.",
      "entering a spin to the right; apply full left rudder.",
    ],
    answer: 1,
    explain:
      "In a left turn with the ball to the right (outside of the turn), the aircraft is skidding: too much rudder for the bank. Ease off the left rudder. A skidding turn close to the ground, such as base to final, is especially dangerous because it can lead to a spin.",
    reference: "TP 12880 AGK: turn coordinator; slip and skid",
  },
];
