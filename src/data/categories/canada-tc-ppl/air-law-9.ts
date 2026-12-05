import type { Question } from "../../../types";

const SYSTEM = "Air Law and Procedures";

// Canada TC PPL -- Air Law batch 9: conservation areas, airspace structure
// (low-level airways and air routes, transition areas, control area
// extensions, Class F and G), UNICOM and CARS, radio checks, wake
// turbulence spacing, and two airside sign diagrams. Original questions;
// facts from the TC AIM 2026-2 RAC and AGA.

export const CANADA_TC_PPL_AIR_LAW_9_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "The TC AIM asks pilots not to overfly national, provincial and municipal parks, reserves and refuges below",
    options: ["500 ft AGL.", "1 000 ft AGL.", "2 000 ft AGL.", "3 000 ft AGL."],
    answer: 2,
    explain:
      "Overflights of parks, reserves and refuges should not be conducted below 2 000 ft AGL; their boundaries are shown on the affected charts. Landing or taking off in a national park is allowed only at prescribed locations.",
    reference: "TC AIM RAC 1.10.3",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Near herds of wildlife or over charted wildlife refuges and bird sanctuaries, pilots must not fly lower than",
    options: ["1 000 ft AGL.", "2 000 ft AGL.", "500 ft AGL.", "5 000 ft AGL."],
    answer: 1,
    explain:
      "To protect caribou, moose, muskoxen, migratory birds and other wildlife, flights must stay at or above 2 000 ft AGL near herds and over refuges and sanctuaries shown on the charts. Landing in a bird sanctuary may need a permit.",
    reference: "TC AIM RAC 1.10.2",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Pylons or roofs painted with chrome-yellow and black stripes, sometimes with a red flag from February to May, mark",
    options: [
      "a fur farm.",
      "a private aerodrome with no runway lights.",
      "an obstacle more than 300 ft above ground level.",
      "a mine.",
    ],
    answer: 0,
    explain:
      "These markings identify fur farms. Low-flying aircraft can cause animals such as foxes to abandon or kill their young, especially in the whelping season (February–May). Avoid them, and poultry farms, below 2 000 ft AGL.",
    reference: "TC AIM RAC 1.10.1",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Low-level airways (controlled airspace) extend upward from",
    options: [
      "the surface.",
      "700 ft AGL.",
      "1 200 ft AGL.",
      "2 200 ft AGL.",
    ],
    answer: 3,
    explain:
      "Low-level airways are controlled airspace from 2 200 ft AGL up to, but not including, 18 000 ft ASL. A VHF/UHF airway is normally 4 NM each side of the centreline.",
    reference: "TC AIM RAC 2.7.1",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A low-level air route differs from a low-level airway in that an air route",
    options: [
      "is Class G, from the surface up.",
      "begins at 2 200 ft AGL, like the airway above it.",
      "is reserved for aircraft operating under IFR only.",
      "is twice as wide as an airway between the same aids.",
    ],
    answer: 0,
    explain:
      "Low-level air routes have the same lateral dimensions as airways, but they are in Class G airspace, extend up from the surface, and ATC provides no separation to IFR or VFR aircraft on them.",
    reference: "TC AIM RAC 2.8.7",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A transition area around an aerodrome normally has a floor of",
    options: [
      "the surface, 5 NM.",
      "700 ft AGL, about 15 NM out.",
      "the surface, with a radius of about 7 NM.",
      "2 200 ft AGL, with a radius of about 25 NM.",
    ],
    answer: 1,
    explain:
      "Transition areas contain IFR operations. They are based at 700 ft AGL unless otherwise specified (never lower) and normally cover a 15 NM radius, enough to contain the published instrument approaches.",
    reference: "TC AIM RAC 2.7.5",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A VFR flight at 1 000 ft AGL, 10 NM from an aerodrome with a transition area, is",
    options: [
      "in Class G airspace.",
      "inside the control zone.",
      "in controlled airspace.",
      "in Class F airspace.",
    ],
    answer: 2,
    explain:
      "A transition area is controlled airspace from 700 ft AGL, normally out to 15 NM. At 1 000 ft AGL, 10 NM out, the aircraft is inside it, so controlled-airspace VFR weather minima apply.",
    reference: "TC AIM RAC 2.7.5",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A control area extension is established mainly to",
    options: [
      "give IFR traffic more controlled airspace.",
      "keep VFR aircraft out of the area around the airport.",
      "protect military low-level flying training routes.",
      "mark the boundary between two flight information regions.",
    ],
    answer: 0,
    explain:
      "Control area extensions add controlled airspace where the control zone and airways aren't enough to separate IFR arrivals and departures, or to connect a control zone with the en route structure. VFR flight is permitted, subject to the class.",
    reference: "TC AIM RAC 2.7.2",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Unless otherwise specified, the rules that apply inside a Class F advisory area are",
    options: [
      "Class A rules.",
      "those of the surrounding airspace.",
      "set each day by the user agency named on the chart.",
      "None of the above; no rules apply inside it.",
    ],
    answer: 1,
    explain:
      "Class F confines activities such as training or soaring. Unless otherwise specified, the rules of the surrounding airspace apply. An advisory area can have its floor in uncontrolled airspace and its top in controlled airspace, so the weather minima can change inside it.",
    reference: "TC AIM RAC 2.8.6",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "In Class G airspace, ATS units",
    options: [
      "provide separation between VFR aircraft on request.",
      "provide no services of any kind to aircraft.",
      "All of the above.",
      "give information and alerting.",
    ],
    answer: 3,
    explain:
      "ATC has neither the authority nor the responsibility to control traffic in Class G, but ATS provides flight information and alerting. The alerting service triggers SAR when an aircraft becomes overdue on its flight plan or itinerary.",
    reference: "TC AIM RAC 2.8.7",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Low-level airspace in Canada is all domestic airspace",
    options: [
      "below 12 500 ft ASL.",
      "below 18 000 ft ASL.",
      "below 10 000 ft ASL.",
      "below FL 230.",
    ],
    answer: 1,
    explain:
      "Low-level airspace is below 18 000 ft ASL; high-level airspace is at and above 18 000 ft. In the southern domestic airspace, high-level controlled airspace from 18 000 ft is Class A.",
    reference: "TC AIM RAC 2.3",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Information from a UNICOM station is",
    options: [
      "a clearance.",
      "at the pilot's discretion.",
      "equivalent to an advisory from a flight service station.",
      "intended only for aircraft flying under IFR.",
    ],
    answer: 1,
    explain:
      "A UNICOM is a private air-ground station at an uncontrolled aerodrome. Using its information is entirely at the pilot's discretion, and TC takes no responsibility for it. A UNICOM marked '(AU)' may provide an altimeter setting for an instrument approach.",
    reference: "TC AIM RAC 1.2.1",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "An airport radio (APRT RDO) station, normally run as a community aerodrome radio station (CARS), provides",
    options: [
      "ATC clearances into the control zone around the airport.",
      "weather and aerodrome information.",
      "radar vectors to final for arriving IFR traffic.",
      "None of the above; it only monitors the frequency.",
    ],
    answer: 1,
    explain:
      "Observer-communicators at CARS take aviation weather observations and pass wind, altimeter, runway and aerodrome information to pilots. They also respond to emergency calls by alerting a FIC and local authorities. They do not give ATC clearances.",
    reference: "TC AIM RAC 1.2.2",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "If a radio check is needed, it should be requested",
    options: [
      "on 121.5 MHz, which every facility monitors.",
      "on the busiest ATC frequency available at the time.",
      "off ATC frequencies where possible.",
      "only from the ground controller before taxi.",
    ],
    answer: 2,
    explain:
      "Request radio checks off ATC frequencies where possible. Normally, simply establishing two-way contact with a unit confirms that your radios work. 121.5 MHz is an emergency frequency, not for radio checks.",
    reference: "TC AIM RAC 4.2.3",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Without radar, ATC applies a separation of two minutes when an aircraft departs",
    options: [
      "behind a known heavy, from the same threshold.",
      "behind a medium aircraft, from any point on the runway.",
      "behind anyone.",
      "from a parallel runway that is more than 2 500 ft away.",
    ],
    answer: 0,
    explain:
      "Two minutes applies behind a known heavy from the threshold of the same runway, or of a parallel runway less than 2 500 ft away. It isn't applied to a light behind a medium in those cases, but ATC issues a wake turbulence advisory.",
    reference: "TC AIM RAC 4.1.1",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A light aircraft is taking off from an intersection behind a medium aircraft that used the full runway. ATC will normally apply a wake turbulence interval of",
    options: ["1 minute.", "3 minutes.", "2 minutes.", "None of the above."],
    answer: 1,
    explain:
      "Three minutes applies when a light follows a medium (or any aircraft follows a heavy) and starts its takeoff from an intersection or further down the runway, because the follower may be airborne where the leader's vortices are.",
    reference: "TC AIM RAC 4.1.1",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Using surveillance (radar), ATC separates a light aircraft behind a heavy aircraft by",
    options: ["3 mi.", "4 mi.", "6 mi.", "10 mi."],
    answer: 2,
    explain:
      "Radar wake separation minima: light behind a heavy 6 mi, behind a super heavy 8 mi, and behind a medium 4 mi. A light aircraft is 7 000 kg or less, such as a C172.",
    reference: "TC AIM RAC 4.1.1",
  },
  {
    id: 18,
    system: SYSTEM,
    diagram: "/diagrams/ppl-sign-array-b.svg",
    q: "While taxiing, a pilot sees the sign array shown. The aircraft is",
    options: [
      "on taxiway C.",
      "approaching taxiway B.",
      "on taxiway B.",
      "on taxiway D.",
    ],
    answer: 2,
    explain:
      "The yellow-on-black sign with a yellow border is a location sign: it shows the taxiway you're on, B. The black-on-yellow signs with arrows are direction signs for the intersecting taxiways.",
    reference: "TC AIM AGA 5.8.2",
  },
  {
    id: 19,
    system: SYSTEM,
    diagram: "/diagrams/ppl-sign-array-b.svg",
    q: "Using the sign array shown, to reach taxiway D the pilot should turn",
    options: [
      "left.",
      "right.",
      "around, and backtrack to the previous intersection.",
      "onto C first, then follow the signs from there.",
    ],
    answer: 1,
    explain:
      "Direction signs to the right of the location sign show taxiways that turn off to the right, and the arrow confirms it: D is to the right. C turns off to the left.",
    reference: "TC AIM AGA 5.8.2",
  },
  {
    id: 20,
    system: SYSTEM,
    diagram: "/diagrams/ppl-sign-mandatory-16-34.svg",
    q: "At a controlled airport, a pilot taxiing reaches the sign shown. The pilot",
    options: [
      "may cross, because it is only an information sign.",
      "must hold unless cleared by ATC.",
      "may cross if no aircraft is on final for runway 16.",
      "must hold there only at night or in low visibility.",
    ],
    answer: 1,
    explain:
      "White on red is a mandatory instruction sign: here, a runway holding position for runway 16-34. At a controlled aerodrome you need an ATC clearance to proceed; at an uncontrolled one, hold until you're sure there's no conflict.",
    reference: "TC AIM AGA 5.8.3",
  },
  {
    id: 21,
    system: SYSTEM,
    diagram: "/diagrams/ppl-sign-mandatory-16-34.svg",
    q: "The '16-34' on the sign shown means that, from where the aircraft holds,",
    options: [
      "the threshold of runway 16 is to the left and the threshold of runway 34 is to the right.",
      "the threshold of runway 16 is to the right and the threshold of runway 34 is to the left.",
      "the runway is 1 634 m long.",
      "runways 16 and 34 are both closed.",
    ],
    answer: 0,
    explain:
      "Runway designation signs at an intersection show both designators, arranged to match their direction from the sign: the one on the left is the threshold to the left. So the runway 16 threshold is to the left and the runway 34 threshold to the right.",
    reference: "TC AIM AGA 5.8.3",
  },
];
