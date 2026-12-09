import type { Question } from "../../../types";

const SYSTEM = "Air Law and Procedures";

// Canada TC CPL -- Air Law batch 1. Commercial-level material from TP 12881
// (CPAER guide): Part VII air taxi rules, CAR 605 equipment at night and for
// commercial operations, Class B/C/F airspace, ELT and journey log, plus the
// Canadian figures that FAA-trained pilots most often get wrong.
// Facts checked against the CARs (Justice Laws, current to 2026) and the
// TC AIM 2026-2 (effective 1 Oct 2026).

export const CANADA_TC_CPL_AIR_LAW_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Low-level controlled airspace above 12 500 ft ASL (or above the MEA, if higher) up to but not including 18 000 ft ASL is classified as",
    options: [
      "Class A.",
      "Class B.",
      "Class C.",
      "Class E.",
    ],
    answer: 1,
    explain:
      "This layer is Class B. VFR is allowed there only as controlled VFR (CVFR), and ATC separates all aircraft. It has no FAA equivalent: the same altitudes in the US would normally be Class E, which is why US-trained pilots miss it.",
    reference: "TC AIM RAC 2.8.2",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Class A airspace in Canada extends upward to",
    options: [
      "FL 450.",
      "FL 600, not inclusive.",
      "FL 600 inclusive.",
      "the upper limit of the Northern Domestic Airspace.",
    ],
    answer: 2,
    explain:
      "Class A runs from the base of high-level controlled airspace (or 700 ft AGL, whichever is higher) up to and including FL 600. All flight there is IFR, with a transponder, altitude reporting and ADS-B.",
    reference: "TC AIM RAC 2.8.1",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Before entering Class C airspace, the pilot of a VFR aircraft must",
    options: [
      "establish two-way communication with the ATC unit.",
      "file a flight plan.",
      "only monitor the appropriate frequency.",
      "obtain a clearance from ATC.",
    ],
    answer: 3,
    explain:
      "VFR aircraft need an ATC clearance to enter Class C. Class D is the one where establishing two-way communication before entering is enough. That difference gets tested often.",
    reference: "TC AIM RAC 2.8.3, 2.8.4",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "In Class C airspace, ATC provides separation",
    options: [
      "between IFR aircraft, plus IFR–VFR conflict resolution when necessary.",
      "between all aircraft, IFR and VFR alike, at all times and all levels.",
      "between VFR aircraft only, with traffic information for IFR.",
      "to no aircraft; only traffic information is provided.",
    ],
    answer: 0,
    explain:
      "Class C: IFR is separated from IFR. Conflicts between IFR and VFR are resolved when necessary, and between VFR aircraft on request. All aircraft get traffic information. Separating all aircraft is the Class B service.",
    reference: "TC AIM RAC 2.8.3",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "The tower at an airport with a Class D control zone closes for the night. The control zone becomes",
    options: [
      "Class G airspace.",
      "Class F advisory airspace.",
      "Class C airspace.",
      "Class E airspace.",
    ],
    answer: 3,
    explain:
      "Class C and D airspace becomes Class E when the ATC unit isn't operating. It is still controlled airspace, so the controlled-airspace and control-zone VFR minima still apply.",
    reference: "TC AIM RAC 2.8.3, 2.8.4",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "An aircraft without a working radio may enter Class C airspace VFR",
    options: [
      "at no time; a working radio is mandatory everywhere in Class C.",
      "by day or night, if the transponder is squawking 7600.",
      "in daylight and VMC, with ATC permission obtained beforehand.",
      "only when landing at the aerodrome within the zone.",
    ],
    answer: 2,
    explain:
      "An aircraft without working radio and transponder may enter Class C VFR in daylight hours and VMC if ATC permission is obtained before the operation. Class D has the same daylight/VMC/prior-permission provision for NORDO aircraft.",
    reference: "TC AIM RAC 2.8.3",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "The airspace identifier CYA113(A) denotes",
    options: [
      "a restricted area used by manufacturers for aircraft test flights.",
      "a danger area located in the province of Alberta.",
      "an advisory area used for parachute descents.",
      "an advisory area where acrobatic flying takes place.",
    ],
    answer: 3,
    explain:
      "CY = Canada, A = advisory (R restricted, D danger), 113 = area number, (A) = acrobatic. The other activity letters are F aircraft test, H hang gliding, M military, P parachuting, S soaring and T training.",
    reference: "TC AIM RAC 2.8.6",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Unless otherwise specified, the rules that apply inside Class F advisory airspace are",
    options: [
      "the rules of the surrounding airspace, active or not.",
      "Class G rules at all times, whatever the airspace around it.",
      "Class E rules, but only while the area is active.",
      "only the rules published by the user agency.",
    ],
    answer: 0,
    explain:
      "The surrounding airspace's rules apply whether the area is active or not. An advisory area may have its floor in uncontrolled airspace and its ceiling in controlled airspace, so the VFR weather minima can change inside it.",
    reference: "TC AIM RAC 2.8.6",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "An air operator may carry passengers in a single-engined aircraft at night under VFR",
    options: [
      "never; CAR 703.22 has no provision allowing it.",
      "whenever the pilot holds a valid instrument rating.",
      "if the flight stays within 25 NM of the departure aerodrome.",
      "only if its AOC authorizes it and it meets the Standards.",
    ],
    answer: 3,
    explain:
      "CAR 703.22 prohibits passengers in single-engined aircraft in IFR or night VFR flight unless the operator's AOC authorizes it and the operator complies with the Standards (aircraft equipment, pilot experience and so on). A pilot's instrument rating alone does not satisfy it.",
    reference: "CAR 703.22; Standard 723.22",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Under CAR 703.24, the most passengers an air taxi operator may carry in a single-engined aeroplane is",
    options: [
      "Six.",
      "Eight.",
      "Nine.",
      "Twelve.",
    ],
    answer: 2,
    explain:
      "More than nine passengers in a single-engined aircraft is allowed only in a transport category helicopter, with AOC authorization and compliance with the Standards. A single-engined aeroplane is therefore limited to nine.",
    reference: "CAR 703.24",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Except during takeoff and landing, an air taxi land aeroplane may fly over water beyond the point where it could reach shore after an engine failure",
    options: [
      "only if every passenger wears a life preserver throughout.",
      "only if its AOC authorizes it and it meets the Standards.",
      "only by day and in VMC, with a flight itinerary filed.",
      "at any time, provided life rafts are carried on board.",
    ],
    answer: 1,
    explain:
      "CAR 703.23 limits a land aircraft to gliding distance from shore unless the AOC authorizes more and the Standards are met. Life preservers and rafts come from other rules (602.62/602.63) and do not on their own grant the authority.",
    reference: "CAR 703.23",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "With passengers or cargo on board, a commercial pilot may simulate an engine failure",
    options: [
      "never, if it could affect the flight characteristics.",
      "only above 3 000 ft AGL and clear of populated areas.",
      "only after the passengers have been briefed on it.",
      "only on training flights approved by the chief pilot.",
    ],
    answer: 0,
    explain:
      "CAR 703.26 prohibits simulating emergency situations that could affect the aircraft's flight characteristics when passengers or cargo are on board. Neither a briefing nor altitude makes it acceptable.",
    reference: "CAR 703.26",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "At night under VFR, an air taxi aeroplane (except during takeoff and landing) must be flown at least",
    options: [
      "1 000 ft above the highest obstacle within 3 miles of the route.",
      "500 ft above the highest obstacle within 1 mile of the route.",
      "2 000 ft above the highest obstacle within 5 miles of the route.",
      "1 000 ft AGL only.",
    ],
    answer: 0,
    explain:
      "CAR 703.27 sets the night VFR obstacle clearance for air taxi at 1 000 ft above the highest obstacle within 3 miles of the route. Day VFR rules are separate (300 ft AGL and 300 ft from obstacles for aeroplanes).",
    reference: "CAR 703.27",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "An air taxi aeroplane on a day VFR flight below 1 000 ft AGL in uncontrolled airspace may fly with less than 2 miles flight visibility",
    options: [
      "if it remains clear of cloud and in sight of the surface.",
      "never; 2 miles is the absolute minimum by day.",
      "if authorized in its AOC and meeting the Standards.",
      "only when operating on floats over open water.",
    ],
    answer: 2,
    explain:
      "CAR 703.28 (and 602.115 Note 1): below 2 miles by day requires AOC authorization and compliance with the Standards. Without it, the uncontrolled-airspace minimum below 1 000 ft AGL by day is 2 miles, clear of cloud.",
    reference: "CAR 703.28; TC AIM RAC 2.7.3",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Before starting a commercial VFR flight under Subpart 703, the pilot must ensure that",
    options: [
      "a VFR flight plan has been filed with an FIC for the whole route.",
      "the destination aerodrome has a current TAF showing VFR conditions.",
      "ceilings everywhere along the route are forecast at 1 000 ft AGL or more, all day.",
      "reports and forecasts, if obtainable, show VFR is possible en route and at destination.",
    ],
    answer: 3,
    explain:
      "CAR 703.29: a VFR flight must not begin unless current reports and forecasts, where obtainable, show VFR conditions along the route and at destination. A TAF is not mandatory, since many bush destinations have none.",
    reference: "CAR 703.29",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "For night VFR under Subpart 703, CAR 605.16(4) requires which instruments in addition to the basic night VFR equipment?",
    options: [
      "a DME, an ADF and a second VHF communication radio for backup.",
      "a radar altimeter and an IFR-approved GPS receiver.",
      "attitude indicator, VSI, pitot icing protection and an OAT gauge.",
      "nothing beyond the basic 605.16(1) night VFR list.",
    ],
    answer: 2,
    explain:
      "For night VFR under Subpart 4 or Part VII Subparts 2 to 5, 605.16(4) adds an attitude indicator, a VSI, a means of preventing airspeed indicating system malfunction from icing, and an OAT gauge.",
    reference: "CAR 605.16(4)",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "For night VFR, an aircraft has 8 fuses of one rating installed where the pilot can reach them in flight. The minimum number of spares of that rating is",
    options: [
      "2.",
      "4.",
      "8.",
      "None, if circuit breakers are also fitted.",
    ],
    answer: 1,
    explain:
      "605.16(1)(e): spares equal to at least 50% of the installed accessible fuses of each rating. 50% of 8 = 4.",
    reference: "CAR 605.16(1)(e)",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Night VFR with passengers requires",
    options: [
      "two landing lights.",
      "a landing light only in controlled airspace.",
      "a landing light.",
      "a taxi light only.",
    ],
    answer: 2,
    explain: "605.16(1)(j): a landing light is required for night VFR when carrying passengers.",
    reference: "CAR 605.16(1)(j)",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "For night VFR within the Northern Domestic Airspace, 605.16 requires",
    options: [
      "a means of establishing direction that is not magnetic.",
      "a second magnetic compass mounted well away from the first.",
      "an IFR-approved GPS with a moving-map display.",
      "a radio altimeter with an audible height alert.",
    ],
    answer: 0,
    explain:
      "Close to the north magnetic pole the magnetic compass is unreliable, so night VFR (and VFR OTT) in the NDA needs a non-magnetic means of establishing direction, e.g. a gyro heading indicator set by true reference or a GNSS.",
    reference: "CAR 605.16(1)(g), 605.15(1)(g)",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Day VFR in uncontrolled airspace requires",
    options: [
      "a sensitive altimeter adjustable for barometric pressure.",
      "an encoding altimeter.",
      "no altimeter.",
      "an altimeter.",
    ],
    answer: 3,
    explain:
      "605.14(a): a plain altimeter is enough in uncontrolled airspace. A sensitive altimeter adjustable for barometric pressure is required in controlled airspace (605.14(b)) and always for night VFR (605.16(1)(b)).",
    reference: "CAR 605.14",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Position and anti-collision lights must be on",
    options: [
      "only in flight at night, not while taxiing on the ground.",
      "at night, airborne or on the ground, and on water sunset to sunrise.",
      "only inside controlled airspace, by day or by night.",
      "from engine start to shutdown, day or night, at all times on every flight.",
    ],
    answer: 1,
    explain:
      "605.17(1). The PIC may turn the anti-collision lights off when that is in the interest of aviation safety, such as strobes reflecting in cloud or snow.",
    reference: "CAR 605.17",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "With no approved MEL, an aircraft whose ELT is unserviceable may continue to operate for up to",
    options: [
      "10 days, after which the aircraft must be grounded.",
      "90 days, provided the journey log records the defect and the date.",
      "no time at all; the aircraft is grounded immediately.",
      "30 days, if the ELT is removed, sent for repair and placarded.",
    ],
    answer: 3,
    explain:
      "Up to 30 days, provided the ELT is removed at the first aerodrome where that can be done, promptly sent to a maintenance facility, and a cockpit placard records the removal and its date.",
    reference: "CAR 605.39; TC AIM SAR 3.9",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Which aircraft is exempt from carrying an ELT?",
    options: [
      "an air taxi aeroplane on any flight of less than 30 minutes' duration.",
      "any aircraft operating day VFR in controlled airspace.",
      "an FTU aircraft training within 25 NM of the departure aerodrome.",
      "any aircraft carrying a satellite tracking device instead.",
    ],
    answer: 2,
    explain:
      "Gliders, balloons, airships, ultralights and gyroplanes are exempt. So are FTU aircraft engaged in flight training within 25 NM of the departure aerodrome. Other exemptions are listed in CAR 605.38.",
    reference: "TC AIM SAR 3.9; CAR 605.38",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "A defect in the aircraft becomes apparent during flight. The PIC must record it",
    options: [
      "in the journey log.",
      "in the pilot's personal log.",
      "in a report to TC within 24 hours, instead of a log entry.",
      "only if it makes the aircraft unserviceable.",
    ],
    answer: 0,
    explain:
      "CAR 605.94: the PIC enters in the journey log any abnormal occurrence and any defect that becomes apparent during flight, as set out in Schedule I.",
    reference: "CAR 605.94; TC AIM LRA 5",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "At a cabin-pressure altitude between 10 000 and 13 000 ft ASL, crew members must use supplemental oxygen",
    options: [
      "at all times while at those cabin altitudes, however brief the time spent.",
      "only at night, when hypoxia is hardest to notice.",
      "only once the cabin altitude exceeds 12 500 ft.",
      "for any part of the flight at those altitudes over 30 minutes.",
    ],
    answer: 3,
    explain:
      "CAR 605.32(1): above 10 000 ft and up to 13 000 ft, crew must use oxygen for any part of the flight at those altitudes beyond 30 minutes. Above 13 000 ft, everyone on board uses it for the whole time (605.32(2)). The FAA figures (12 500/14 000/15 000) are different, so don't mix them up.",
    reference: "CAR 605.32",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "A VFR flight plan was filed with no SAR time. The arrival report must be filed no later than",
    options: [
      "30 minutes after the last reported ETA.",
      "24 hours after the last reported ETA.",
      "1 hour after the last reported ETA.",
      "the ETA.",
    ],
    answer: 2,
    explain:
      "Flight plan, no SAR time: 1 hour after the last reported ETA. A flight itinerary with no SAR time allows 24 hours. When a SAR time is specified, it becomes the deadline for both.",
    reference: "CAR 602.77; TC AIM RAC 3.12",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "Arriving at an uncontrolled aerodrome inside an MF area, the pilot should make the initial report",
    options: [
      "10 NM from the aerodrome, regardless of the aircraft's speed or altitude.",
      "before entering the MF area, at least 5 minutes before if possible.",
      "on joining the circuit, giving position in the circuit only.",
      "exactly 3 minutes before reaching the MF area boundary.",
    ],
    answer: 1,
    explain:
      "CAR 602.101: report before entering the MF area, at least 5 minutes before where circumstances permit, with position, altitude, estimated time of landing and arrival intentions. Then report joining the circuit, downwind (if applicable), final, and clear of the landing surface.",
    reference: "CAR 602.101; TC AIM RAC 4.5.7",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "The minimum VFR fuel reserve for an aeroplane flying at night is enough to fly to destination and then for",
    options: [
      "30 minutes at normal cruising speed.",
      "45 minutes at holding speed plus 10% of trip fuel.",
      "20 minutes at normal cruising speed.",
      "45 minutes at normal cruising speed.",
    ],
    answer: 3,
    explain:
      "CAR 602.88: day 30 minutes, night 45 minutes at normal cruise (20 minutes for helicopters), plus allowances for taxi, foreseeable delays, weather and other foreseeable conditions.",
    reference: "CAR 602.88; TC AIM RAC 3.12.1",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "Special VFR in a control zone in an aeroplane requires a flight visibility (ground visibility when reported) of at least",
    options: [
      "1/2 mile.",
      "1 mile.",
      "2 miles.",
      "3 miles.",
    ],
    answer: 1,
    explain:
      "CAR 602.117: aeroplanes 1 mile, helicopters 1/2 mile, clear of cloud and in sight of the surface, with ATC authorization and two-way radio. At night, an aeroplane gets SVFR only to land at the destination aerodrome.",
    reference: "CAR 602.117; TC AIM RAC 2.7.3, Table 2.3",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "A VFR flight in Class B airspace finds that VMC can't be maintained on the cleared route. The pilot, who has no instrument rating and is not in a control zone, should",
    options: [
      "ask ATC for a clearance that keeps the aircraft in VMC.",
      "continue as cleared and advise ATC after landing.",
      "request special VFR so as to continue in the same Class B airspace.",
      "descend below the Class B base without informing ATC.",
    ],
    answer: 0,
    explain:
      "In Class B, VFR must stay in VMC. The options are a clearance that keeps the aircraft in VMC, an IFR clearance if instrument-rated, or SVFR if the Class B is a control zone. If none is possible, leave by the safest, shortest route and inform ATC as soon as possible.",
    reference: "TC AIM RAC 2.8.2",
  },
];
