import type { Question } from "../../../types";

// Canada TC PPL -- Navigation and Radio Aids, batch 5.
// Includes a two-leg route chart and a drift-line diagram (original SVGs,
// public/diagrams/ppl-nav-*.svg). Every numerical answer was computed from
// the drawn geometry or by exact calculation before being written.
const SYSTEM = "Navigation and Radio Aids";

export const CANADA_TC_PPL_NAVIGATION_5_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-route-abc.svg",
    q: "On the route chart shown, the true track of the first leg, A to B, is about",
    options: [
      "036°.",
      "054°.",
      "234°.",
      "126°.",
    ],
    answer: 1,
    explain:
      "B is up and to the right of A, so the track is north-easterly: about 054° measured from a meridian. 234° is the reciprocal, and 036° comes from measuring from the wrong reference line.",
    reference: "TP 12880 Navigation: measurement of track and distance",
  },
  {
    id: 2,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-route-abc.svg",
    q: "On the route chart shown, the true track of the second leg, B to C, is about",
    options: [
      "070°.",
      "290°.",
      "110°.",
      "200°.",
    ],
    answer: 2,
    explain:
      "From B, C is to the right and a little below, so the track is east-south-east: about 110°. 290° is the reciprocal. A track just south of east is a little more than 090°.",
    reference: "TP 12880 Navigation: measurement of track and distance",
  },
  {
    id: 3,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-route-abc.svg",
    q: "Using the 10°E isogonic line on the route chart shown, the magnetic track of leg A to B is about",
    options: [
      "044°.",
      "064°.",
      "054°.",
      "224°.",
    ],
    answer: 0,
    explain:
      "East is least: subtract easterly variation. 054° T − 10° = 044° M. Adding it (064°) is the most common error.",
    reference: "TP 12880 Navigation: variation, true and magnetic track",
  },
  {
    id: 4,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-route-abc.svg",
    q: "Using the scale on the route chart shown, the total distance A–B–C is about",
    options: [
      "75 NM.",
      "88 NM.",
      "120 NM.",
      "101 NM.",
    ],
    answer: 3,
    explain:
      "Leg A–B is about 54 NM and leg B–C about 47 NM, for a total of about 101 NM. Measure each leg separately; the straight line A to C would be shorter than the route.",
    reference: "TP 12880 Navigation: measurement of track and distance",
  },
  {
    id: 5,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-route-abc.svg",
    q: "For the route on the chart shown (about 101 NM) at a ground speed of 120 kt and 8 US gal/h, the minimum fuel for a day VFR flight (ignoring taxi) is about",
    options: [
      "6.7 US gal.",
      "10.7 US gal.",
      "12.7 US gal.",
      "8.0 US gal.",
    ],
    answer: 1,
    explain:
      "Flight time = 101 ÷ 120 ≈ 0.84 h (about 51 min). Add the 30-minute day reserve: 1.34 h × 8 = 10.7 US gal. 6.7 gal forgets the reserve, and 12.7 gal uses the 45-minute night reserve.",
    reference: "CAR 602.88; TP 12880 Navigation: fuel requirements",
  },
  {
    id: 6,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-drift-lines.svg",
    q: "On the drift-line diagram shown, the aircraft pinpoints itself at P, 30 NM along the planned track. The track error is",
    options: [
      "5° left.",
      "10° right.",
      "5° right.",
      "2.6° right.",
    ],
    answer: 2,
    explain:
      "P lies on the 5° R drift line, so the track made good is 5° right of the planned track. No measuring is needed, which is the point of drift lines. 2.6 is the distance off track in NM, not degrees.",
    reference: "TP 12880 Navigation: determining drift by 10° lines",
  },
  {
    id: 7,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-drift-lines.svg",
    q: "Using the drift-line diagram shown, P is about 2.6 NM right of track with 50 NM to go to D. To fly directly to D, the heading should be changed by about",
    options: [
      "5° left.",
      "3° left.",
      "8° right.",
      "8° left.",
    ],
    answer: 3,
    explain:
      "Opening angle (track error) = 5°. Closing angle = 2.6 × 60 ÷ 50 ≈ 3°. Total = 8°, and since the aircraft is right of track, turn left. Correcting only 5° would parallel the track.",
    reference: "TP 12880 Navigation: opening and closing angles method",
  },
  {
    id: 8,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-drift-lines.svg",
    q: "On the drift-line diagram shown, the pilot had been flying a true heading of 090°. To parallel the planned track from P (not regain it), the new true heading is",
    options: [
      "085°.",
      "095°.",
      "082°.",
      "090°.",
    ],
    answer: 0,
    explain:
      "The wind has been pushing the aircraft 5° right, so turning 5° left (085°) cancels the drift and parallels the planned track. Turning 8° left (082°) would head to D.",
    reference: "TP 12880 Navigation: drift, correcting to track",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Track 360° (true), TAS 120 kt, wind from 300° at 20 kt. The true heading and ground speed are about",
    options: [
      "352° and 109 kt.",
      "008° and 109 kt.",
      "352° and 131 kt.",
      "360° and 100 kt.",
    ],
    answer: 0,
    explain:
      "The wind is from the left front, so the heading turns left into it (about 8°) and ground speed drops to about 109 kt. 008° corrects the wrong way.",
    reference: "Navigation theory: triangle of velocities",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Track 225° (true), TAS 105 kt, wind from 180° at 30 kt. The true heading and ground speed are about",
    options: [
      "237° and 82 kt.",
      "213° and 126 kt.",
      "225° and 75 kt.",
      "213° and 82 kt.",
    ],
    answer: 3,
    explain:
      "The wind is 45° to the left of the track and ahead, so the heading turns left (about 12°, to 213°) and ground speed drops to about 82 kt.",
    reference: "Navigation theory: triangle of velocities",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Track 010° (true), TAS 115 kt, wind from 190° at 25 kt. The ground speed is",
    options: [
      "90 kt.",
      "140 kt.",
      "115 kt.",
      "118 kt.",
    ],
    answer: 1,
    explain:
      "A wind from 190° on a 010° track is a direct tailwind: no drift, and ground speed = 115 + 25 = 140 kt.",
    reference: "Navigation theory: headwind and tailwind components",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Holding a true heading of 090° at 100 kt TAS, the aircraft makes good a track of 095° at a ground speed of 95 kt. The wind is about",
    options: [
      "from 033° at 10 kt.",
      "from 213° at 10 kt.",
      "from 095° at 5 kt.",
      "from 270° at 15 kt.",
    ],
    answer: 0,
    explain:
      "Drifting right (track 095° vs heading 090°) means a wind from the left, and a slower ground speed means a headwind component: a wind from the north-east. Solving the triangle gives about 033° at 10 kt. On a flight computer this is the 'find the wind' problem.",
    reference: "TP 12880 Navigation: navigation computers, heading and ground speed",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "The wind is 40° off the runway heading at 25 kt. The crosswind component is about",
    options: [
      "10 kt.",
      "19 kt.",
      "25 kt.",
      "16 kt.",
    ],
    answer: 3,
    explain:
      "Crosswind = 25 × sin 40° ≈ 16 kt; headwind = 25 × cos 40° ≈ 19 kt. A rule of thumb: at 40° off, the crosswind is about two-thirds of the wind speed.",
    reference: "TP 12880 AGK: crosswind charts; navigation theory",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "An aircraft burns 9.5 US gal/h. With 38 US gal usable and a day VFR reserve, the maximum time available to reach the destination is",
    options: [
      "4 hours.",
      "3 hours 30 minutes.",
      "3 hours 45 minutes.",
      "3 hours 15 minutes.",
    ],
    answer: 1,
    explain:
      "Endurance = 38 ÷ 9.5 = 4 hours. Subtract the 30-minute day reserve: 3 hours 30 minutes. In practice, also allow for taxi, climb and any forecast headwind.",
    reference: "CAR 602.88; TP 12880 Navigation: fuel calculations",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "An aircraft climbs from sea level to 5 500 ft at 500 ft/min and 80 kt ground speed. The horizontal distance covered in the climb is about",
    options: [
      "11 NM.",
      "15 NM.",
      "7 NM.",
      "22 NM.",
    ],
    answer: 1,
    explain:
      "Climb time = 5 500 ÷ 500 = 11 minutes. At 80 kt (1.33 NM/min), 11 minutes covers about 15 NM. Climb and descent distances matter when planning around terrain or airspace.",
    reference: "TP 12880 Navigation: in-flight log and mental calculations",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "To descend from 6 500 ft to a circuit height of 1 500 ft at 500 ft/min and 120 kt ground speed, the descent should start about",
    options: [
      "10 NM before the aerodrome.",
      "40 NM before the aerodrome.",
      "5 NM before the aerodrome.",
      "20 NM before the aerodrome.",
    ],
    answer: 3,
    explain:
      "Height to lose = 5 000 ft. At 500 ft/min, that takes 10 minutes; at 120 kt (2 NM/min), the aircraft covers 20 NM. Start down about 20 NM out, plus a margin to be level before joining.",
    reference: "TP 12880 Navigation: in-flight log and mental calculations",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "A NOTAM for an aerodrome reads 'RWY 15/33 CLSD'. This means",
    options: [
      "runway 15/33 is closed.",
      "runway 15/33 is cleared of snow.",
      "runway 15/33 has a displaced threshold.",
      "runway 15/33 is for circuits only.",
    ],
    answer: 0,
    explain:
      "CLSD is the standard abbreviation for closed. NOTAMs use abbreviations defined in the MANAB / ICAO lists; if you meet an unfamiliar one, look it up before relying on a guess.",
    reference: "TP 12880 Navigation: pre-flight preparation, NOTAM",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "A NOTAM reads 'ARCAL U/S'. This means",
    options: [
      "the ARCAL frequency has changed.",
      "the radio-controlled lighting is unserviceable.",
      "ARCAL is available to US aircraft only.",
      "ARCAL works only during daylight.",
    ],
    answer: 1,
    explain:
      "U/S means unserviceable. With ARCAL out, the runway lights may not come on at night, which may make a night arrival impossible unless another lighting arrangement exists.",
    reference: "TP 12880 Navigation: NOTAM; TC AIM AGA 7.14",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A NOTAM gives a validity of '2612051400 TIL 2612052200'. The NOTAM is in effect",
    options: [
      "from 1400 local time on 5 Dec until 2200 local time.",
      "every day from 1400Z to 2200Z indefinitely.",
      "from 1400Z to 2200Z on 5 December 2026.",
      "from 26 December at 1205Z.",
    ],
    answer: 2,
    explain:
      "NOTAM times are year, month, day, hour and minute in UTC (YYMMDDHHMM): 2612051400 is 5 December 2026 at 1400Z. Always convert to local time when planning.",
    reference: "TP 12880 Navigation: NOTAM",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "In the CFS, an aerodrome entry shows 'PPR'. This means",
    options: [
      "public parking reserved.",
      "precision runway.",
      "pilot position report required every 5 minutes.",
      "prior permission required before using the aerodrome.",
    ],
    answer: 3,
    explain:
      "PPR (prior permission required) means you must contact the operator before landing. Many private and some public aerodromes require it; the CFS entry gives the contact details.",
    reference: "TP 12880 Navigation: use of Canada Flight Supplement",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A pilot finds the CFS runway entry '15/33 3 200 x 75 ASPH'. This describes",
    options: [
      "a 3 200 ft by 75 ft asphalt runway.",
      "a 3 200 m by 75 m gravel runway.",
      "runway 15/33 with 75 aircraft parking spots.",
      "a runway closed to aircraft over 3 200 lb.",
    ],
    answer: 0,
    explain:
      "CFS runway data give length and width in feet, then the surface type: 3 200 ft long, 75 ft wide, asphalt. Compare the length with your flight manual's takeoff and landing distances, corrected for conditions.",
    reference: "TP 12880 Navigation: use of Canada Flight Supplement",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Flight planning to an unfamiliar aerodrome, which documents give the most complete picture?",
    options: [
      "Only the VNC chart for the area.",
      "The CFS, current NOTAMs and the VNC/VTA.",
      "Only the GFA and the latest METARs.",
      "Only the aircraft flight manual.",
    ],
    answer: 1,
    explain:
      "The CFS gives the aerodrome details, NOTAMs give current changes, and the charts show terrain, airspace and route features. Add weather (METAR, TAF, GFA) and the flight manual for performance.",
    reference: "TP 12880 Navigation: pre-flight preparation",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "When preparing a VFR navigation chart for a flight, a useful technique is to",
    options: [
      "draw only the departure and destination points.",
      "avoid marking the chart at all, to keep it clean.",
      "highlight over the terrain elevation figures.",
      "draw the track with distance ticks and checkpoints.",
    ],
    answer: 3,
    explain:
      "Tick marks along the track let you judge progress and ground speed at a glance; marked checkpoints and drift lines make in-flight corrections quick. Don't obscure important chart detail such as terrain and obstacle heights.",
    reference: "TP 12880 Navigation: map preparation; selection of checkpoints",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "The 'visual angle of departure' technique means",
    options: [
      "climbing straight ahead until reaching cruising altitude.",
      "setting heading on a distant feature on the track line.",
      "departing in whichever direction the windsock points.",
      "always departing on the runway heading, then turning.",
    ],
    answer: 1,
    explain:
      "Setting heading by picking a feature on the track, seen from overhead the departure point, gets the aircraft on track immediately. Note the time as you set heading; it starts your timing for the leg.",
    reference: "TP 12880 Navigation: setting heading, visual angle of departure",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Calibrated airspeed is 95 kt at a pressure altitude of 8 000 ft with an OAT of −1°C (standard). The TAS is about",
    options: [
      "95 kt.",
      "107 kt.",
      "83 kt.",
      "130 kt.",
    ],
    answer: 1,
    explain:
      "At 8 000 ft in standard conditions, TAS works out to about 107 kt (roughly 13% above CAS). The 2%-per-1 000-ft rule gives about 110 kt, a reasonable cross-check.",
    reference: "TP 12880 Navigation: indicated, calibrated and true airspeed",
  },
];
