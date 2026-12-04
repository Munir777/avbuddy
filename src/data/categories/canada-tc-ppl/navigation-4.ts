import type { Question } from "../../../types";

// Canada TC PPL -- Navigation and Radio Aids, batch 4.
// Includes chart, compass-card and airspace questions that use original
// SVG illustrations (public/diagrams/ppl-*.svg). All numerical answers were
// computed from the drawn geometry or by calculation before being written.
const SYSTEM = "Navigation and Radio Aids";

export const CANADA_TC_PPL_NAVIGATION_4_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-chart-a-b.svg",
    q: "On the chart excerpt shown, the true track from A to B is about",
    options: [
      "238°.",
      "058°.",
      "032°.",
      "148°.",
    ],
    answer: 1,
    explain:
      "B is up and to the right of A, so the track is north-easterly. Measured from a meridian (true north) it is about 058°. 238° is the reciprocal (B to A), and 032° comes from measuring against a line of latitude instead of a meridian.",
    reference: "TP 12880 Navigation: measurement of track and distance",
  },
  {
    id: 2,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-chart-a-b.svg",
    q: "Using the scale on the chart excerpt shown, the distance from A to B is about",
    options: [
      "55 NM.",
      "40 NM.",
      "75 NM.",
      "100 NM.",
    ],
    answer: 2,
    explain:
      "Lay the distance against the scale bar: each 10 NM division is the same length, and A to B spans about 7½ of them, about 75 NM. Always use the scale for the chart in use; VNCs and VTAs have different scales.",
    reference: "TP 12880 Navigation: scale and units of measurement",
  },
  {
    id: 3,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-chart-a-b.svg",
    q: "Using the isogonic line on the chart excerpt shown, the magnetic track from A to B is about",
    options: [
      "043°.",
      "058°.",
      "238°.",
      "073°.",
    ],
    answer: 3,
    explain:
      "The isogonic line shows 15° W variation. West is best: 058° T + 15° = 073° M. Subtracting it (043°) is the usual sign error.",
    reference: "TP 12880 Navigation: variation, true track and magnetic track",
  },
  {
    id: 4,
    system: SYSTEM,
    diagram: "/diagrams/ppl-nav-chart-a-b.svg",
    q: "At a ground speed of 90 kt, the time from A to B on the chart excerpt shown is about",
    options: [
      "50 minutes.",
      "40 minutes.",
      "1 hour 15 minutes.",
      "35 minutes.",
    ],
    answer: 0,
    explain:
      "75 NM at 90 kt = 75 ÷ 90 × 60 = 50 minutes. At 1.5 NM per minute, 75 NM takes 50 minutes.",
    reference: "TP 12880 Navigation: time, ground speed and distance",
  },
  {
    id: 5,
    system: SYSTEM,
    diagram: "/diagrams/ppl-deviation-card.svg",
    q: "Using the compass correction card shown, to fly a magnetic heading of 090°, the compass heading to steer is",
    options: [
      "090°.",
      "093°.",
      "087°.",
      "081°.",
    ],
    answer: 2,
    explain:
      "Read across from FOR (magnetic) to STEER (compass): E (090°) → 087°. The deviation on that heading is 3° E. 093° applies it in the wrong direction.",
    reference: "TP 12880 Navigation: compass correction card; deviation",
  },
  {
    id: 6,
    system: SYSTEM,
    diagram: "/diagrams/ppl-deviation-card.svg",
    q: "Using the compass correction card shown, the true track is 255° and variation is 15° W (no wind). The compass heading to steer is",
    options: [
      "240°.",
      "272°.",
      "268°.",
      "270°.",
    ],
    answer: 1,
    explain:
      "True to magnetic: 255° + 15° W = 270° M. Then use the card: for W (270°), steer 272°. Stopping at the magnetic heading (270°) forgets the deviation, and 240° applies the variation the wrong way.",
    reference: "TP 12880 Navigation: true, magnetic and compass headings",
  },
  {
    id: 7,
    system: SYSTEM,
    diagram: "/diagrams/ppl-deviation-card.svg",
    q: "The note on the compass correction card shown says 'Radios ON'. This matters because",
    options: [
      "the magnetic compass only works with the radios switched on.",
      "operating the radios reduces the magnetic variation.",
      "the card applies only at night, when radios are in use.",
      "electrical equipment affects deviation.",
    ],
    answer: 3,
    explain:
      "Deviation comes from the aircraft's own magnetic fields, including electrical equipment. The card is made during a compass swing with the equipment configured as stated, and it is accurate only in that configuration.",
    reference: "TP 12880 Navigation: deviation; compass correction card",
  },
  {
    id: 8,
    system: SYSTEM,
    diagram: "/diagrams/ppl-airspace-xsection.svg",
    q: "On the airspace cross-section shown, an aircraft at point P (10 NM from the aerodrome, 3 000 ft ASL) is in",
    options: [
      "Class E airspace.",
      "Class G airspace.",
      "Class C airspace.",
      "the control zone.",
    ],
    answer: 2,
    explain:
      "Between 7 and 15 NM the Class C shelf starts at 2 500 ft ASL, so at 3 000 ft P is inside it. A VFR aircraft needs a clearance before entering. Below 2 500 ft ASL at that distance, the airspace is Class E.",
    reference: "TC AIM RAC 2.8.3; TP 12880 Navigation: use of aeronautical charts",
  },
  {
    id: 9,
    system: SYSTEM,
    diagram: "/diagrams/ppl-airspace-xsection.svg",
    q: "On the airspace cross-section shown, a VFR pilot without a clearance passing 10 NM from the aerodrome must stay",
    options: [
      "below 2 500 ft ASL, about 2 000 ft AGL there.",
      "below 3 500 ft ASL, the top of the control zone.",
      "above 2 500 ft ASL, to clear the Class E layer.",
      "below 12 500 ft ASL, the top of the Class C.",
    ],
    answer: 0,
    explain:
      "At 10 NM the Class C shelf starts at 2 500 ft ASL, so the pilot must stay below it to remain in Class E. With the ground at about 500 ft ASL, that is about 2 000 ft AGL. Leave a margin for altimeter error and terrain.",
    reference: "TC AIM RAC 2.8; TP 12880 Navigation: pre-flight preparation",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "An aircraft is 4 NM right of track after 40 NM, with 60 NM to go. To fly directly to the destination, the heading must be changed by about",
    options: [
      "6° left.",
      "10° right.",
      "10° left.",
      "4° left.",
    ],
    answer: 2,
    explain:
      "Opening angle = 4 × 60 ÷ 40 = 6°. Closing angle = 4 × 60 ÷ 60 = 4°. Total = 10°. Because the aircraft is right of track, turn left by 10°.",
    reference: "TP 12880 Navigation: opening and closing angles",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "After 30 NM, an aircraft is exactly on track but 3 minutes behind the planned time. The most likely cause is",
    options: [
      "more headwind than forecast.",
      "an error in the variation used.",
      "a stronger crosswind than forecast.",
      "a compass deviation error.",
    ],
    answer: 0,
    explain:
      "Being on track means heading and drift are correct; being late means ground speed is lower than planned, usually from more headwind than forecast. Revise ETA and check fuel.",
    reference: "TP 12880 Navigation: ground speed checks and ETA revisions",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "An aircraft is consistently drifting right of track while holding the planned heading. Compared with forecast, the wind is",
    options: [
      "more from the right than forecast.",
      "more from the left than forecast.",
      "a direct tailwind.",
      "exactly as forecast.",
    ],
    answer: 1,
    explain:
      "Drifting right means the wind is pushing from the left more than planned. Correct by turning left onto track, then hold a heading further left than planned to allow for the extra drift.",
    reference: "TP 12880 Navigation: drift, triangle of velocities",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "The fuel on board is 40 US gal. The burn rate is 8 US gal/h. For a day VFR flight, the maximum planned flight time to the destination is",
    options: [
      "5 hours.",
      "4 hours 30 minutes.",
      "4 hours 15 minutes.",
      "5 hours 30 minutes.",
    ],
    answer: 1,
    explain:
      "Endurance = 40 ÷ 8 = 5 hours. The day VFR reserve is 30 minutes at normal cruise, so the planned flight time can be at most 4 hours 30 minutes, before allowing for taxi and contingencies.",
    reference: "CAR 602.88; TP 12880 Navigation: fuel requirements",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Mountain Standard Time is UTC−7. A flight lands at 1645 MST. In UTC, this is",
    options: [
      "0945Z.",
      "2245Z.",
      "2345Z.",
      "2145Z.",
    ],
    answer: 2,
    explain:
      "Local to UTC: add the offset. 1645 + 7 h = 2345Z. Mountain Daylight Time (summer) is UTC−6, which would give 2245Z.",
    reference: "TP 12880 Navigation: conversion of UTC to local and vice versa",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A flight departs at 2230Z and lasts 2 hours 15 minutes. It arrives at",
    options: [
      "0045Z the next day.",
      "0045Z the same day.",
      "2445Z the same day.",
      "2015Z the same day.",
    ],
    answer: 0,
    explain:
      "2230 + 2 h 15 min = 2445, which becomes 0045Z on the following UTC day. Getting the date right matters in flight plans, TAF periods and NOTAM times.",
    reference: "TP 12880 Navigation: 24-hour system",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Calibrated airspeed is 100 kt and TAS is 112 kt. With a direct 15 kt tailwind, the ground speed is",
    options: [
      "115 kt.",
      "97 kt.",
      "112 kt.",
      "127 kt.",
    ],
    answer: 3,
    explain:
      "Ground speed comes from TAS, not CAS: 112 + 15 = 127 kt. Using CAS (115 kt) underestimates the ground speed.",
    reference: "TP 12880 Navigation: true airspeed and ground speed",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "On a Lambert conformal conic chart such as a VNC, a straight line between two points is",
    options: [
      "a rhumb line, crossing every meridian at the same angle.",
      "approximately a great circle.",
      "always the longest route between the points.",
      "a line of constant magnetic heading.",
    ],
    answer: 1,
    explain:
      "On a Lambert chart, a straight line closely approximates a great circle, the shortest route. Because meridians converge, its true track changes slightly along the way, which is why tracks are measured near the mid-point meridian.",
    reference: "TP 12880 Navigation: VNC, Lambert conformal conic projection",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "A pilot needs the frequencies, runway lengths and fuel availability for a destination aerodrome. The best source is",
    options: [
      "the VNC chart for the area.",
      "the GFA for the region.",
      "the Canada Flight Supplement.",
      "the TC AIM, RAC section.",
    ],
    answer: 2,
    explain:
      "The CFS aerodrome directory lists runways, lighting, frequencies, fuel, services and procedures for each aerodrome. Charts show some of this in summary, and the TC AIM explains general rules rather than individual aerodromes.",
    reference: "TP 12880 Navigation: use of Canada Flight Supplement",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Pressure altitude is 5 000 ft and OAT is −15°C. The density altitude is about",
    options: [
      "5 000 ft.",
      "7 400 ft.",
      "3 000 ft.",
      "2 600 ft.",
    ],
    answer: 3,
    explain:
      "ISA at 5 000 ft is 15 − 10 = 5°C, so the OAT is 20°C colder than standard. At about 120 ft per °C, DA ≈ 5 000 − (20 × 120) = 2 600 ft. Cold, dense air gives a density altitude below the pressure altitude, and better performance.",
    reference: "TP 12880 Navigation: pressure, density and true altitudes",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Fuel consumption is 32 litres per hour. Over a 2 hour 30 minute flight, the fuel used is about",
    options: [
      "21 US gal.",
      "80 US gal.",
      "12 US gal.",
      "30 US gal.",
    ],
    answer: 0,
    explain:
      "32 L/h × 2.5 h = 80 L. 80 ÷ 3.785 ≈ 21 US gal. The 80 option forgets to convert litres to gallons.",
    reference: "TP 12880 Navigation: fuel consumption and conversions",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "While uncertain of position, the pilot sees a large lake with a distinctive shape. The best technique is to",
    options: [
      "assume it is the lake closest to the planned track.",
      "match it ground-to-chart by shape, size and nearby features.",
      "ignore it and wait until a town comes into sight.",
      "descend low enough to read any signs on the shore.",
    ],
    answer: 1,
    explain:
      "When lost, work from ground to map: identify a large, distinctive feature by its shape and surrounding features, then find it on the chart within your area of probable position. Assuming it must be the expected lake is how pilots get more lost.",
    reference: "TP 12880 Navigation: procedures when lost; map reading",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "A position line from a known line feature (such as a straight railway) tells the pilot that the aircraft is",
    options: [
      "exactly over a particular point on the railway.",
      "somewhere along that line, but not exactly where.",
      "on the planned track.",
      "within 1 NM of the destination.",
    ],
    answer: 1,
    explain:
      "A single position line only tells you that you are somewhere along it. A second position line crossing it, such as a highway or a bearing, gives a fix.",
    reference: "TP 12880 Navigation: use of position lines to obtain a fix",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "GNSS approaches and receivers are often supplemented by WAAS, which",
    options: [
      "replaces the need for satellites with ground transmitters.",
      "is a backup VHF radio system for GPS receivers.",
      "only works when the aircraft is below 1 000 ft AGL.",
      "improves GPS accuracy and integrity.",
    ],
    answer: 3,
    explain:
      "The Wide Area Augmentation System uses ground reference stations and geostationary satellites to broadcast corrections and integrity information, improving accuracy and allowing vertical guidance on some approaches.",
    reference: "TP 12880 Navigation: GNSS basic principles",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Over a 150 NM leg, a pilot uses a variation of 10° E when the correct value is 10° W. If nothing else corrects it, the aircraft will be off track by roughly",
    options: [
      "10 NM.",
      "50 NM.",
      "5 NM.",
      "100 NM.",
    ],
    answer: 1,
    explain:
      "The heading will be 20° in error. By the 1-in-60 rule, 20° over 150 NM gives 150 × 20 ÷ 60 = 50 NM off track. That is why getting the sign of variation right matters so much.",
    reference: "TP 12880 Navigation: variation; 1-in-60 rule",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "The ADS-B Out equipment in an aircraft broadcasts",
    options: [
      "only the aircraft's four-digit transponder code.",
      "weather radar images to nearby aircraft and ATC.",
      "position, altitude, velocity and identity.",
      "the pilot's filed flight plan and route.",
    ],
    answer: 2,
    explain:
      "ADS-B Out broadcasts the aircraft's GNSS-derived position, pressure altitude, velocity and identity about once a second, received by ground or space-based stations and by ADS-B In-equipped aircraft.",
    reference: "TP 12880 Navigation: ADS-B",
  },
];
