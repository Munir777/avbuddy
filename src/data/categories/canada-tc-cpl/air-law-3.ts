import type { Question } from "../../../types";

const SYSTEM = "Air Law and Procedures";

// Canada TC CPL -- Air Law batch 3. VFR OTT minima (602.116), flight plans
// and itineraries (602.73), cruising altitudes and the NDA (602.34), alcohol
// (602.03), ADIZ (602.145), TSB reportable occurrences, TCA floors,
// over-water equipment, MF procedures and NORDO.
// Sources: TC AIM 2026-2 (RAC 2.2, 2.7.4, 2.8, 3.5, 3.8, 4.5.7; GEN 3.3;
// AIR 2.11; reproduced CARs), checked against the CARs.

export const CANADA_TC_CPL_AIR_LAW_3_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Under CAR 602.116, VFR over-the-top is permitted",
    options: [
      "by day or night, in any phase of the flight.",
      "by day only, and only in the cruise portion.",
      "at night only, if the pilot is instrument-rated.",
      "only below 12 500 ft ASL, by day or night.",
    ],
    answer: 1,
    explain: "VFR OTT is allowed by day only, and only during the cruise portion of the flight.",
    reference: "CAR 602.116; TC AIM RAC 2.7.4",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "During VFR OTT, the minimum vertical distance from cloud is",
    options: ["500 ft.", "1 000 ft.", "2 000 ft.", "5 000 ft."],
    answer: 1,
    explain: "VFR OTT: at least 1 000 ft vertically from cloud, and at least 5 mi flight visibility at cruising altitude.",
    reference: "CAR 602.116; TC AIM RAC 2.7.4",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Flying VFR OTT between two cloud layers is permitted only if the layers are at least",
    options: ["1 000 ft apart.", "2 000 ft apart.", "3 000 ft apart.", "5 000 ft apart."],
    answer: 3,
    explain: "Between layers, the layers must be at least 5 000 ft apart.",
    reference: "CAR 602.116; TC AIM RAC 2.7.4",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "For VFR OTT, the forecast weather at destination must show",
    options: [
      "SCT or clear, 5 mi visibility, no precipitation, fog, TS or BLSN.",
      "a ceiling of at least 3 000 ft AGL and 3 mi ground visibility.",
      "broken cloud at or above 5 000 ft AGL with good visibility.",
      "VMC at the ETA only, with any sky condition at all.",
    ],
    answer: 0,
    explain:
      "Destination: sky scattered or clear, ground visibility 5 mi or more, with no forecast of precipitation, fog, thunderstorms or blowing snow, valid for the ETA (with a margin before and after per 602.116).",
    reference: "CAR 602.116; TC AIM RAC 2.7.4",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A VFR flight plan or flight itinerary is NOT required when the flight",
    options: [
      "is shorter than one hour.",
      "is conducted within 50 NM of the departure aerodrome.",
      "stays in uncontrolled airspace.",
      "is conducted within 25 NM of the departure aerodrome.",
    ],
    answer: 3,
    explain: "CAR 602.73: a VFR flight plan or itinerary is required except for flights within 25 NM of the departure aerodrome.",
    reference: "CAR 602.73; TC AIM RAC 3.5.1",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A pilot may file an IFR flight itinerary instead of an IFR flight plan when",
    options: [
      "the whole flight is within Class B controlled airspace.",
      "the destination aerodrome has an operating control tower.",
      "the flight is partly or wholly outside controlled airspace.",
      "the flight continues from Canada into the United States.",
    ],
    answer: 2,
    explain:
      "An IFR itinerary is allowed when the flight is partly or wholly outside controlled airspace, or when facilities can't relay flight plan information. Flights between Canada and a foreign state always require a flight plan.",
    reference: "CAR 602.73; TC AIM RAC 3.5.1",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A VFR flight from Canada to the United States requires",
    options: [
      "a flight itinerary.",
      "no filing if VFR.",
      "a flight plan.",
      "a flight plan only if over water.",
    ],
    answer: 2,
    explain: "Whatever else applies, a flight plan is required for any flight between Canada and a foreign state.",
    reference: "CAR 602.73; TC AIM RAC 3.5.1",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "In the Northern Domestic Airspace, the cruising altitude for direction of flight is based on",
    options: [
      "magnetic track.",
      "magnetic heading.",
      "true track.",
      "true heading.",
    ],
    answer: 2,
    explain:
      "In the NDA, runway headings and the track used for cruising altitudes are true, because the magnetic compass becomes unreliable near the north magnetic pole. In the SDA, magnetic track is used.",
    reference: "CAR 602.34; TC AIM RAC 2.2.1",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "In controlled airspace between 18 000 ft ASL and FL 600, flight must be",
    options: [
      "VFR or IFR at the pilot's discretion, with a clearance.",
      "IFR only above FL 290; CVFR is allowed below that.",
      "IFR, unless the Minister authorizes otherwise in writing.",
      "controlled VFR (CVFR), with a clearance from ATC.",
    ],
    answer: 2,
    explain: "CAR 602.34: within controlled airspace from 18 000 ft ASL to FL 600 inclusive, aircraft must be operated IFR unless the Minister authorizes otherwise in writing.",
    reference: "CAR 602.34; TC AIM RAC 2.2",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "In the SDA, VFR at more than 3 000 ft AGL on a magnetic track of 095°, the correct cruising altitudes are",
    options: [
      "even thousands plus 500 ft (e.g. 4 500, 6 500).",
      "odd thousands (e.g. 5 000, 7 000).",
      "odd thousands plus 500 ft (e.g. 5 500, 7 500).",
      "any altitude in Class G airspace.",
    ],
    answer: 2,
    explain:
      "VFR above 3 000 ft AGL: tracks 000–179° fly odd thousands + 500 ft; tracks 180–359° fly even thousands + 500 ft. IFR uses the thousands themselves (odd eastbound, even westbound).",
    reference: "CAR 602.34",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A pilot drank one beer at 2100. Under CAR 602.03, the earliest time they may act as a crew member is",
    options: ["0100 the next day.", "0500 the next day.", "0900 the next day.", "2100 the next day."],
    answer: 2,
    explain:
      "602.03: no person may act as a crew member within 12 hours of consuming an alcoholic beverage (2100 + 12 h = 0900), nor while under the influence. Many operators set stricter limits.",
    reference: "CAR 602.03",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A VFR aircraft departing from outside the ADIZ and planning to enter it must",
    options: [
      "file a defence plan or itinerary and report after takeoff.",
      "simply squawk 1200 and monitor 121.5 MHz throughout.",
      "obtain an ATC clearance to enter before reaching it.",
      "fly IFR for the whole time spent within the ADIZ.",
    ],
    answer: 0,
    explain:
      "602.145: file a defence flight plan or defence flight itinerary before takeoff, showing the estimated time and point of ADIZ entry. As soon as possible after takeoff, radio a position report (location, altitude, departure aerodrome, ADIZ entry estimate) to an ATC unit, FSS or CARS.",
    reference: "CAR 602.145; TC AIM RAC 3.8",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "An air taxi aeroplane has a precautionary engine shutdown in flight and lands safely. Under the TSB regulations, this is",
    options: [
      "not reportable, since no one was injured.",
      "a reportable incident.",
      "reportable only if the aircraft was damaged.",
      "reportable only to the operator.",
    ],
    answer: 1,
    explain:
      "For aircraft over 2 250 kg MCTOW, or any aircraft operated under a Part VII AOC, an engine failure or precautionary shutdown is a mandatory reportable incident.",
    reference: "TSB Regulations; TC AIM GEN 3.3.2",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Which of these is a mandatory reportable incident for an aircraft operated under an AOC?",
    options: [
      "A late arrival caused by stronger headwinds than forecast.",
      "The aircraft is refuelled with the wrong type of fuel.",
      "A passenger feels airsick during a turbulent descent.",
      "A bird is sighted near the runway, with no strike.",
    ],
    answer: 1,
    explain:
      "Reportable incidents include engine failure or precautionary shutdown, smoke or fire, control difficulties, runway excursions and gear-up landings, crew incapacitation, depressurization requiring emergency descent, fuel shortage requiring diversion or priority, wrong or contaminated fuel, risk of collision, declared emergencies, unintended slung-load release, and dangerous goods release.",
    reference: "TC AIM GEN 3.3.2",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Under the TSB definitions, which injury is NOT a \"serious injury\"?",
    options: [
      "A fractured arm.",
      "Second-degree burns over 6% of the body.",
      "A simple fracture of a finger.",
      "An injury likely to require hospitalization.",
    ],
    answer: 2,
    explain:
      "Serious injury includes any bone fracture except simple fractures of fingers, toes or nose; severe lacerations; internal organ injury; 2nd/3rd-degree burns or burns over 5% of the body; verified exposure to infectious substances or radiation; or an injury likely to need hospitalization.",
    reference: "TSB Regulations; TC AIM GEN 3.3",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Who must report an aviation occurrence to the TSB?",
    options: [
      "Only the air operator's safety officer, after review.",
      "Owner, operator, PIC, crew and ATS staff with direct knowledge.",
      "Only the pilot-in-command, and nobody else on board.",
      "Only Transport Canada inspectors who learn of it.",
    ],
    answer: 1,
    explain: "The owner, operator, PIC, any crew member, and any person providing ATS who has direct knowledge of the occurrence must report it.",
    reference: "TC AIM GEN 3.3",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "A fuel shortage forces a commercial flight to request priority to land at destination. This is",
    options: [
      "a mandatory reportable incident.",
      "a routine event that needn't be reported.",
      "reportable only if the engine stopped.",
      "reportable only to NAV CANADA.",
    ],
    answer: 0,
    explain: "A fuel shortage requiring a diversion, or approach and landing priority at destination, is a mandatory reportable incident.",
    reference: "TC AIM GEN 3.3.2(h)",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "The floor of a terminal control area (TCA) may not be lower than",
    options: ["500 ft AGL.", "700 ft AGL.", "1 200 ft AGL.", "2 200 ft AGL."],
    answer: 1,
    explain: "The floor of a TCA, like a control area extension, shall not extend lower than 700 ft AGL. Control zones go to the surface.",
    reference: "TC AIM RAC 2.7.2, 2.7.6",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Life jackets for each person on board must be carried",
    options: [
      "on every flight in Canada, whatever the route.",
      "only on flights more than 100 NM from shore.",
      "for water takeoffs/landings, and single-engine beyond gliding range of shore.",
      "only on commercial flights that cross open water.",
    ],
    answer: 2,
    explain:
      "Life jackets (or flotation devices) are required on aircraft taking off from or landing on water, and on single-engine aircraft flown over water beyond gliding distance from shore. Rafts are required at greater distances (602.63).",
    reference: "CARs 602.62, 602.63; TC AIM AIR 2.11.3",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Under CAR 602.60, which item must be carried on board every power-driven aircraft?",
    options: [
      "A life raft.",
      "Supplemental oxygen.",
      "A first aid kit.",
      "A survival rifle.",
    ],
    answer: 2,
    explain:
      "CAR 602.60 requires (among other items) a first aid kit on board every power-driven aircraft. Life rafts, oxygen and survival equipment depend on the area and altitude of operation.",
    reference: "CAR 602.60; TC AIM AIR",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "At an uncontrolled aerodrome in an MF area, a NORDO arrival is included as traffic to others from",
    options: [
      "5 minutes before its ETA until 10 minutes after.",
      "the moment its flight plan is filed with the FIC.",
      "15 minutes before its ETA, and no longer.",
      "1 hour before until 1 hour after its ETA.",
    ],
    answer: 0,
    explain:
      "NORDO arrivals are announced from 5 minutes before the ETA until 10 minutes after. Departures: from just before departure until 10 minutes after, or until reported clear of the MF area.",
    reference: "TC AIM RAC 4.5.7 (NORDO)",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Departing from an uncontrolled aerodrome in an MF area, the pilot must report departure intentions",
    options: [
      "after takeoff only, once clear of the runway.",
      "before moving onto the takeoff surface.",
      "5 minutes before engine start, from the ramp.",
      "only if other traffic is heard on the frequency.",
    ],
    answer: 1,
    explain:
      "CAR 602.100: report intentions on the MF before moving onto the takeoff surface (rebroadcast if delayed), confirm no collision risk before takeoff, then report departing the circuit and keep a listening watch until clear.",
    reference: "CAR 602.100; TC AIM RAC 4.5.7",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "A VFR pilot flying through an MF area without landing should",
    options: [
      "remain silent unless intending to land there.",
      "report before entering and again when clear.",
      "squawk 7600 while within the MF area.",
      "report only on 126.7 MHz, not on the MF.",
    ],
    answer: 1,
    explain: "CAR 602.103: report position, altitude and intentions before entering, then report when clear. Better still, avoid MF areas when en route.",
    reference: "CAR 602.103; TC AIM RAC 4.5.7",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "VFR transponder code at or below 12 500 ft ASL in Canada is",
    options: ["1200.", "1400.", "2000.", "7000."],
    answer: 0,
    explain: "Mode A/C code 1200 at or below 12 500 ft ASL, 1400 above 12 500 ft (unless ATC assigns a code). 7000 is the European VFR code; 2000 is used when entering from non-radar airspace.",
    reference: "TC AIM COM 8.4",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "In Canada, a VFR aircraft above 12 500 ft ASL without an assigned code squawks",
    options: ["1200.", "1400.", "7700.", "0400."],
    answer: 1,
    explain: "1400 above 12 500 ft ASL. When descending through 12 500 ft, switch back to 1200.",
    reference: "TC AIM COM 8.4",
  },
];
