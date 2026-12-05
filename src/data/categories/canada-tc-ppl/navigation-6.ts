import type { Question } from "../../../types";

// Canada TC PPL -- Navigation and Radio Aids, batch 6.
// All numerical answers computed exactly before being written.
const SYSTEM = "Navigation and Radio Aids";

export const CANADA_TC_PPL_NAVIGATION_6_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Track 150° (true), TAS 90 kt, wind from 090° at 20 kt. The true heading and ground speed are about",
    options: [
      "161° and 78 kt.",
      "139° and 102 kt.",
      "139° and 78 kt.",
      "150° and 70 kt.",
    ],
    answer: 2,
    explain:
      "The wind is 60° to the left of the track and ahead, so the heading turns left (about 11°, to 139°) and ground speed drops to about 78 kt.",
    reference: "Navigation theory: triangle of velocities",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Track 300° (true), TAS 130 kt, wind from 340° at 35 kt. The true heading and ground speed are about",
    options: [
      "310° and 101 kt.",
      "290° and 101 kt.",
      "310° and 159 kt.",
      "300° and 95 kt.",
    ],
    answer: 0,
    explain:
      "The wind is 40° to the right of the track and ahead, so the heading turns right (about 10°, to 310°) and ground speed drops to about 101 kt.",
    reference: "Navigation theory: triangle of velocities",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "100 litres of fuel is about",
    options: [
      "38 US gal.",
      "22 US gal.",
      "26 US gal.",
      "45 US gal.",
    ],
    answer: 2,
    explain:
      "100 ÷ 3.785 ≈ 26.4 US gal. (In imperial gallons it would be about 22, a common mix-up.)",
    reference: "TP 12880 Navigation: fuel conversions",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "100 km is about",
    options: [
      "54 NM.",
      "62 NM.",
      "185 NM.",
      "86 NM.",
    ],
    answer: 0,
    explain:
      "1 NM = 1.852 km, so 100 ÷ 1.852 ≈ 54 NM. 62 is the figure in statute miles.",
    reference: "TP 12880 Navigation: units of measurement and conversion",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "An older airspeed indicator reads in mph. An indication of 120 mph is about",
    options: [
      "138 kt.",
      "120 kt.",
      "104 kt.",
      "96 kt.",
    ],
    answer: 2,
    explain:
      "1 kt = 1.15 mph, so 120 ÷ 1.15 ≈ 104 kt. Mixing up mph and knots on an older aircraft can put the approach speed dangerously close to the stall.",
    reference: "TP 12880 Navigation: units of measurement and conversion",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "An aircraft at a ground speed of 136 kt travels for 17 minutes. The distance covered is about",
    options: [
      "23 NM.",
      "39 NM.",
      "45 NM.",
      "80 NM.",
    ],
    answer: 1,
    explain:
      "Distance = ground speed × time (in hours): 136 × 17 ÷ 60 ≈ 38.5 NM, about 39 NM. A quick check: 136 kt is about 2.3 NM per minute, and 2.3 × 17 ≈ 39. 23 NM would take only about 10 minutes, and 80 NM about 35 minutes.",
    reference: "Navigation theory: time, speed and distance",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "An aircraft covers 95 NM in 52 minutes. The ground speed is about",
    options: [
      "95 kt.",
      "120 kt.",
      "100 kt.",
      "110 kt.",
    ],
    answer: 3,
    explain:
      "95 ÷ 52 × 60 ≈ 110 kt. On the flight computer, set 52 minutes under 95 NM and read the speed at the 60 index.",
    reference: "Navigation theory: time, speed and distance",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "At a ground speed of 120 kt on a true track of 090°, 25 minutes after passing a known point A, the DR position is",
    options: [
      "50 NM east of A.",
      "25 NM east of A.",
      "50 NM west of A.",
      "30 NM east of A.",
    ],
    answer: 0,
    explain:
      "Distance = 120 × 25 ÷ 60 = 50 NM along a true track of 090° (east). Plot it from the last fix along the track made good.",
    reference: "TP 12880 Navigation: dead reckoning",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "A diversion to an alternate 40 NM away at a ground speed of 100 kt, burning 8 US gal/h, needs at least how much fuel for a day VFR flight (ignoring taxi)?",
    options: [
      "3.2 US gal.",
      "4.0 US gal.",
      "10.0 US gal.",
      "7.2 US gal.",
    ],
    answer: 3,
    explain:
      "Time = 40 ÷ 100 = 0.4 h (24 min). Add the 30-minute day reserve: 0.9 h × 8 = 7.2 US gal. 3.2 gal forgets the reserve. Check the fuel before committing to a diversion.",
    reference: "CAR 602.88; TP 12880 Navigation: diversion to alternate",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "5 000 ft is about",
    options: [
      "1 524 m.",
      "1 000 m.",
      "16 400 m.",
      "3 048 m.",
    ],
    answer: 0,
    explain:
      "1 ft = 0.3048 m, so 5 000 ft ≈ 1 524 m. 16 400 is what you get by multiplying by 3.28 the wrong way. Some foreign charts and documents give heights in metres.",
    reference: "TP 12880 Navigation: units of measurement and conversion",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A pilot who is lost and running low on fuel should consider",
    options: [
      "searching until the fuel is completely used up.",
      "a precautionary landing while power is available.",
      "turning off the radio to save the battery.",
      "climbing as high as possible, whatever the fuel.",
    ],
    answer: 1,
    explain:
      "A precautionary landing with power, at a site you have chosen and inspected, is far safer than a forced landing after fuel exhaustion. Use 121.5 MHz, ATS and the transponder (7700 if in distress) for help early.",
    reference: "TP 12880 Navigation: procedures when lost",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A VTA chart differs from a VNC in that a VTA",
    options: [
      "covers all of Canada at a small scale.",
      "shows only IFR routes and fixes.",
      "covers terminal areas at 1:250 000.",
      "does not show airspace at all.",
    ],
    answer: 2,
    explain:
      "VTAs (VFR Terminal Area charts) cover busy terminal areas at 1:250 000, twice the scale of VNCs, with more detail on airspace, VFR routes and call-up points. Use them around major airports.",
    reference: "TP 12880 Navigation: VTA, transverse Mercator projection",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Departing an aerodrome near a busy terminal area, the pilot should use the VTA to find",
    options: [
      "the upper winds for the area.",
      "the aircraft's weight and balance.",
      "fuel prices at nearby airports.",
      "VFR routes, call-up points and airspace.",
    ],
    answer: 3,
    explain:
      "VTAs show VFR routes, VFR call-up points, terminal and control zone boundaries and frequencies. They help VFR traffic stay out of controlled airspace or get the right clearance.",
    reference: "TP 12880 Navigation: use of aeronautical charts",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A NOTAM warns of GNSS interference testing in an area. A VFR pilot planning to rely on GPS should",
    options: [
      "ignore it, since VFR flights are not affected.",
      "navigate by chart and DR; distrust the GPS.",
      "switch to a different brand of GPS receiver.",
      "fly higher to get above the interference.",
    ],
    answer: 1,
    explain:
      "GNSS interference (testing or jamming) can make positions jump or fail. Plan the route with chart, map reading and DR, and treat GPS indications in that area with suspicion.",
    reference: "TP 12880 Navigation: GNSS basic principles, use and limitations",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "When ATC gives a VFR aircraft vectors, the pilot",
    options: [
      "is no longer responsible for terrain or cloud clearance.",
      "must fly the heading even if it leads into cloud.",
      "remains responsible for VMC and terrain clearance.",
      "can stop navigating for the rest of the flight.",
    ],
    answer: 2,
    explain:
      "VFR pilots remain responsible for VMC, obstacle and terrain clearance, even when being vectored. If a vector would take you into cloud or toward terrain, tell ATC you are unable.",
    reference: "TC AIM RAC 1.5.4",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "When flying from a region of easterly variation into one of westerly variation, the difference between true and magnetic headings",
    options: [
      "changes sign as the agonic line is crossed.",
      "stays exactly the same throughout.",
      "becomes zero everywhere along the route.",
      "only changes in the northern domestic airspace.",
    ],
    answer: 0,
    explain:
      "With easterly variation, magnetic headings are less than true ('east is least'); with westerly variation, they are greater. Crossing the agonic line reverses the correction, so update the variation on long legs.",
    reference: "TP 12880 Navigation: variation, agonic line",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Ground speed checks show the aircraft is slower than planned. Over the remaining 90 NM at 90 kt instead of the planned 110 kt, the extra time needed is about",
    options: [
      "5 minutes.",
      "11 minutes.",
      "20 minutes.",
      "2 minutes.",
    ],
    answer: 1,
    explain:
      "At 110 kt, 90 NM takes about 49 minutes; at 90 kt it takes 60 minutes. The difference is about 11 minutes, which comes straight out of the fuel reserve unless you plan for it.",
    reference: "TP 12880 Navigation: ground speed checks and ETA revisions",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Over featureless terrain (snow-covered lakes or forest), the most reliable navigation method is",
    options: [
      "looking for small landmarks every few miles.",
      "following any road or trail you see.",
      "flying as low as possible to see detail.",
      "accurate DR, cross-checked with GNSS.",
    ],
    answer: 3,
    explain:
      "Where landmarks are few or look alike, careful DR (holding an accurate heading and timing each leg) is the backbone of navigation, cross-checked with GNSS and any reliable features like large rivers or shorelines.",
    reference: "TP 12880 Navigation: dead reckoning",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "50°F is equal to",
    options: [
      "18°C.",
      "10°C.",
      "−10°C.",
      "28°C.",
    ],
    answer: 1,
    explain:
      "°C = (°F − 32) × 5/9 = 18 × 5/9 = 10°C. Some flight manuals and US weather sources use Fahrenheit.",
    reference: "TP 12880 Navigation: units of measurement and conversion",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "45 litres of fuel is about",
    options: [
      "9.9 imperial gal (11.9 US gal).",
      "17.0 imperial gallons.",
      "45 US gallons.",
      "5.0 imperial gallons.",
    ],
    answer: 0,
    explain:
      "45 ÷ 4.546 ≈ 9.9 imperial gal, and 45 ÷ 3.785 ≈ 11.9 US gal. Always confirm which gallon a fuel gauge or flight manual uses.",
    reference: "TP 12880 Navigation: fuel conversions",
  },
];
