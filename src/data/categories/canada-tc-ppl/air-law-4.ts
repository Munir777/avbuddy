import type { Question } from "../../../types";

// Canada TC PPL -- Air Law and Procedures, batch 4.
const SYSTEM = "Air Law and Procedures";

export const CANADA_TC_PPL_AIR_LAW_4_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "An aerodrome uses ARCAL (aircraft radio control of aerodrome lighting). To find the keying sequence and frequency, the pilot should check",
    options: [
      "the VNC chart legend for the area.",
      "the GFA for the region.",
      "the CFS entry for that aerodrome.",
      "the TC AIM, which lists one sequence for all.",
    ],
    answer: 2,
    explain:
      "ARCAL frequencies, keying sequences and intensity settings vary by installation, so the CFS must be consulted for each aerodrome. The lights normally stay on for about 15 minutes per activation.",
    reference: "TC AIM AGA 7.14",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Arriving at night at an aerodrome with ARCAL whose lights are already on, the pilot should",
    options: [
      "key the sequence again on starting the approach.",
      "leave them alone, since keying again switches them off.",
      "call the nearest FSS to keep the lights switched on.",
      "land quickly, as they stay on for only 2 minutes.",
    ],
    answer: 0,
    explain:
      "The TC AIM advises keying the sequence when beginning the approach, even if the lights are on. That restarts the roughly 15-minute cycle so the lights do not go out on short final.",
    reference: "TC AIM AGA 7.14",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "ARCAL lighting can normally be activated when the aircraft is within",
    options: [
      "3 NM of the aerodrome.",
      "50 NM of the aerodrome.",
      "sight of the runway only.",
      "15 NM of the aerodrome.",
    ],
    answer: 3,
    explain:
      "ARCAL systems should be controllable from within about 15 NM, using a VHF frequency between 118 and 136 MHz. Activating early lets you find and identify the aerodrome.",
    reference: "TC AIM AGA 7.14",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "A VFR flight plan includes a short intermediate stop for fuel. If no separate flight plans are filed, SAR action is based on",
    options: [
      "the ETA at the intermediate fuel stop.",
      "the ETA at the final destination.",
      "the departure time plus 24 hours.",
      "a check-in call from the pilot at each stop.",
    ],
    answer: 1,
    explain:
      "With intermediate stops in one VFR flight plan, SAR starts at the SAR time or 60 minutes after the ETA at the final destination. A forced landing on the first leg might not be noticed for hours, so pilots who want SAR coverage per leg should file one flight plan per leg.",
    reference: "TC AIM RAC 3.9",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A VFR flight from Canada to the United States requires",
    options: [
      "a flight itinerary with a responsible person.",
      "no flight plan if the flight is under 25 NM.",
      "a flight plan.",
      "a flight plan only if it crosses the ADIZ.",
    ],
    answer: 2,
    explain:
      "A flight plan is required for any flight between Canada and a foreign state, whatever the distance. Customs and border requirements must also be met at both ends.",
    reference: "CAR 602.73; TC AIM RAC 3.5.1",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "VFR flight in Class A airspace is",
    options: [
      "not permitted.",
      "permitted with a clearance.",
      "permitted above 12 500 ft.",
      "permitted by day only.",
    ],
    answer: 0,
    explain:
      "Class A is designated to exclude VFR aircraft: all flight is IFR under ATC clearance. In Canada it normally starts at 18 000 ft ASL in the south.",
    reference: "TC AIM RAC 2.8.1",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A VFR pilot in Class B airspace realizes VMC cannot be maintained along the cleared route. The pilot should first",
    options: [
      "continue on the route, climbing above the cloud.",
      "squawk 7700 and descend below the cloud.",
      "switch off the transponder and leave the airspace.",
      "ask ATC for a clearance that keeps it in VMC.",
    ],
    answer: 3,
    explain:
      "In Class B, VFR flight must be in VMC at all times. If that won't be possible, the pilot requests a clearance that keeps the aircraft in VMC, an IFR clearance if rated, or SVFR in a control zone. If none of that works, leave the airspace by the safest, shortest route in VMC and tell ATC.",
    reference: "TC AIM RAC 2.8.2",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Class F advisory airspace (CYA) may be entered by a VFR pilot",
    options: [
      "only with permission from the user agency.",
      "without permission, but with extra caution.",
      "only by military or government aircraft.",
      "only at night, when activity has stopped.",
    ],
    answer: 1,
    explain:
      "Advisory airspace (CYA) warns of activity such as training, parachuting or gliding. Entry is not prohibited, but pilots should avoid it or keep a sharp lookout. Restricted airspace (CYR) requires permission.",
    reference: "TC AIM RAC 2.8.6",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Taxiing toward a runway, a pilot reaches a marking of two solid and two dashed yellow lines across the taxiway, with the solid lines on the pilot's side. The pilot must",
    options: [
      "stop before the solid lines unless cleared.",
      "cross without stopping; dashed lines face the runway.",
      "stop there only at night, when traffic is hard to see.",
      "stop only if an aircraft is visible on final.",
    ],
    answer: 0,
    explain:
      "This is a runway holding position marking. Coming from the solid-line side, hold short unless cleared to enter or cross the runway. From the dashed side (leaving the runway), you may cross it to clear the runway.",
    reference: "TP 12880 Air Law: procedures for the prevention of runway incursion",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Special VFR may be authorized",
    options: [
      "in any controlled airspace.",
      "in Class G airspace.",
      "only within a control zone.",
      "only above 3 000 ft AGL.",
    ],
    answer: 2,
    explain:
      "SVFR is a control-zone procedure that lets VFR aircraft operate when the zone is below VFR minima but at least 1 mile (aeroplanes). It is not available in other controlled airspace, and it must be requested by the pilot.",
    reference: "CAR 602.117; TC AIM RAC 2.7.3",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "For VFR over-the-top between two cloud layers, the layers must be at least",
    options: [
      "1 000 ft apart.",
      "2 000 ft apart.",
      "3 000 ft apart.",
      "5 000 ft apart.",
    ],
    answer: 3,
    explain:
      "When flying VFR OTT between layers, the layers must be at least 5 000 ft apart, with at least 1 000 ft vertical clearance from cloud and 5 miles flight visibility.",
    reference: "CAR 602.116; TC AIM RAC 2.7.4",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "VFR over-the-top is permitted",
    options: [
      "day or night, if the destination is clear.",
      "by day only, and only in the cruise portion of flight.",
      "at night only, when cloud tops are easier to see.",
      "only in uncontrolled airspace.",
    ],
    answer: 1,
    explain:
      "VFR OTT is restricted to day operations and the cruise portion of the flight. The pilot must hold the rating, and the destination weather must meet the conditions.",
    reference: "CAR 602.116; TC AIM RAC 2.7.4",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A pilot planning a flight finds a noise abatement procedure in the CFS for the departure aerodrome. The pilot should",
    options: [
      "follow it unless safety requires otherwise.",
      "ignore it, since such procedures apply only to jets.",
      "follow it only when passengers are on board.",
      "follow it only when the control tower is open.",
    ],
    answer: 0,
    explain:
      "CAR 602.105 requires pilots to comply with noise operating criteria and procedures published for the aerodrome, unless doing so would compromise safety. Many apply to light aircraft too.",
    reference: "CAR 602.105",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A receiver-only (RONLY) aircraft operating in an MF area must",
    options: [
      "transmit position reports blind on 121.5 MHz.",
      "remain outside the MF area.",
      "keep a listening watch on the MF.",
      "fly only straight-in approaches.",
    ],
    answer: 2,
    explain:
      "An aircraft able to receive on the MF must keep a listening watch while on the manoeuvring area or in the MF area. Like NORDO aircraft, it needs prior arrangements with the ground station where one is required.",
    reference: "TC AIM RAC 4.5.8.3",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A NORDO aircraft may operate within an MF area at an uncontrolled aerodrome if",
    options: [
      "it stays below 500 ft AGL for the whole time it is there.",
      "it flies straight-in approaches only.",
      "the pilot holds a commercial pilot licence.",
      "a ground station operates and prior arrangements exist.",
    ],
    answer: 3,
    explain:
      "Aircraft without a functioning two-way radio may operate in the MF area only if an FSS, CARS or RAAS ground station is located and operating there, and prior arrangements (by phone or in person) have been made.",
    reference: "TC AIM RAC 4.5.8.1",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "At an uncontrolled aerodrome with an ATF but no ground station operating, reports are made",
    options: [
      "in broadcast format, to traffic in the area.",
      "to the nearest control tower on its frequency.",
      "on 121.5 MHz, the emergency frequency.",
      "only by aircraft that carry a transponder.",
    ],
    answer: 0,
    explain:
      "With no ground station, reports are broadcast on the ATF ('Smithville traffic, this is …'). Where a UNICOM or vehicle operator is present, directed calls can be made, but the broadcast format is always available.",
    reference: "TC AIM RAC 4.5.6",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "A student pilot permit holder under 40 must have a medical certificate valid for",
    options: [
      "12 months.",
      "24 months.",
      "60 months.",
      "36 months.",
    ],
    answer: 2,
    explain:
      "The TC AIM table gives 60 months for a student pilot permit at any age. The PPL is 60 months under 40 and 24 months at 40 or older.",
    reference: "TC AIM LRA 1.9, Table 1.8",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Portable electronic devices on board may be prohibited by the pilot-in-command when",
    options: [
      "they are worth more than $500.",
      "they could interfere with aircraft systems.",
      "the flight is in uncontrolled airspace.",
      "the passenger using them is under 18.",
    ],
    answer: 1,
    explain:
      "CAR 602.08 lets the operator and PIC prohibit the use of portable electronic devices that may impair the functioning of the aircraft's systems or equipment.",
    reference: "CAR 602.08",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Operating near or at an aerodrome, CAR 602.96 requires the pilot to",
    options: [
      "always fly a straight-in approach to land.",
      "contact ATC, even at uncontrolled aerodromes.",
      "watch traffic and conform to or avoid the circuit.",
      "land only on the longest runway available.",
    ],
    answer: 2,
    explain:
      "Before taking off, landing or otherwise operating at or near an aerodrome, the PIC must observe traffic, conform to or avoid the circuit pattern, and make all turns to the left unless right turns are specified.",
    reference: "CAR 602.96; TC AIM RAC 4.5.2",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "An arrival report for a flight itinerary must include",
    options: [
      "registration, plan type, departure and arrival aerodromes, and date/time.",
      "the fuel remaining on landing and the flight time only.",
      "the full names of all passengers carried on board.",
      "a signed copy of the journey log entry for the flight.",
    ],
    answer: 0,
    explain:
      "CAR 602.78 lists the arrival report contents: aircraft registration or call sign, the type of flight plan or itinerary, the departure aerodrome, the arrival aerodrome, and the date and time of arrival. Make clear that you want it closed.",
    reference: "CAR 602.78; TC AIM RAC 3.11.1",
  },
];
