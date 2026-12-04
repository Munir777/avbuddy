import type { Question } from "../../../types";

// Canada TC PPL -- Air Law and Procedures, batch 6.
const SYSTEM = "Air Law and Procedures";

export const CANADA_TC_PPL_AIR_LAW_6_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Under CAR 101.01, an 'aerodrome' is",
    options: [
      "only an airport certified by Transport Canada.",
      "any surface used for aircraft arrival and departure.",
      "only a paved and lighted runway.",
      "only an aerodrome with a control tower.",
    ],
    answer: 1,
    explain:
      "An aerodrome is any area (land, water, ice, structure) designed, prepared, equipped or set apart for aircraft arrivals, departures and movement. An airport is an aerodrome with an airport certificate. Many aerodromes are not airports.",
    reference: "CAR 101.01; CAR 300.01",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "An 'airport' under the CARs is",
    options: [
      "any field where an aircraft has landed.",
      "only an international airport.",
      "an aerodrome with an airport certificate.",
      "any aerodrome listed in the CFS.",
    ],
    answer: 2,
    explain:
      "An airport is an aerodrome holding an airport certificate, which means it meets TC standards for operations such as scheduled passenger service. Registered aerodromes and unregistered ones are not airports.",
    reference: "CAR 101.01; CAR 302",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "A pilot in distress (grave and imminent danger, needing immediate help) should begin the radio call with",
    options: [
      "'MAYDAY, MAYDAY, MAYDAY'.",
      "'PAN PAN, PAN PAN, PAN PAN'.",
      "'SECURITE' three times.",
      "'EMERGENCY' once.",
    ],
    answer: 0,
    explain:
      "MAYDAY (three times) is the distress call for grave and imminent danger. PAN PAN (three times) is the urgency call, for a situation that needs attention but is not immediately life-threatening. Also squawk 7700 where appropriate.",
    reference: "TC AIM SAR 4.1",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "A pilot with a rough-running engine who is not yet in immediate danger should declare",
    options: [
      "a MAYDAY, three times.",
      "nothing until the engine stops.",
      "a SECURITE message to all stations.",
      "urgency: 'PAN PAN' three times.",
    ],
    answer: 3,
    explain:
      "PAN PAN signals urgency: a condition affecting safety that does not need immediate assistance. If the situation gets worse, upgrade to MAYDAY. Declaring early gets help and priority sooner.",
    reference: "TC AIM SAR 4.1",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "When a pilot's fuel is such that any delay could make it necessary to declare an emergency, the correct phrase to tell ATC is",
    options: [
      "'MAYDAY FUEL'.",
      "'MINIMUM FUEL'.",
      "'LOW FUEL, PLEASE HURRY'.",
      "'FUEL CRITICAL, REQUEST PRIORITY'.",
    ],
    answer: 1,
    explain:
      "'MINIMUM FUEL' tells ATC that any delay could lead to an emergency, but it is not an emergency and does not give priority. When the fuel situation becomes an emergency, declare 'MAYDAY MAYDAY MAYDAY FUEL'.",
    reference: "TC AIM RAC 1.7.3",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A pilot realizes after landing that the ELT has been transmitting inadvertently. The pilot should",
    options: [
      "switch it off and report it to ATS.",
      "switch it off and say nothing.",
      "leave it on until searchers arrive.",
      "remove the battery from the unit.",
    ],
    answer: 0,
    explain:
      "Switch the ELT to ARM or off as appropriate and report the activation to ATS so SAR resources are not launched or can be stood down. Check 121.5 MHz after landing to catch inadvertent activations.",
    reference: "TC AIM SAR 3",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A flight service station (FSS) at an uncontrolled aerodrome provides",
    options: [
      "air traffic control clearances for VFR traffic.",
      "separation between VFR aircraft in the circuit.",
      "advisories: weather, runway and known traffic.",
      "landing clearances for arriving aircraft.",
    ],
    answer: 2,
    explain:
      "FSS specialists give information and advisories (wind, altimeter, runway, known traffic, weather) but do not control traffic or issue clearances, except relaying ATC clearances. Pilots stay responsible for separation.",
    reference: "TC AIM RAC 1.1; RAC 4.5",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "ATC issues a 'CAUTION WAKE TURBULENCE' advisory. This means",
    options: [
      "ATC guarantees wake turbulence separation.",
      "the pilot should allow for wake and adjust.",
      "takeoff is prohibited for 5 minutes.",
      "the pilot must hold until cleared again.",
    ],
    answer: 1,
    explain:
      "The advisory warns of possible wake turbulence; responsibility for avoiding it rests with the pilot (for VFR). Adjust the flight path (above the preceding aircraft's path, land beyond its touchdown point) or request a delay.",
    reference: "TC AIM AIR 2.9",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "A pilot is not sure of an ATC instruction. The pilot should",
    options: [
      "do what seems most likely.",
      "ignore it and continue.",
      "follow the aircraft ahead.",
      "ask ATC to confirm first.",
    ],
    answer: 3,
    explain:
      "Never guess at a clearance or instruction. Ask ATC to 'say again' or confirm. Misunderstood instructions are a common cause of runway incursions and airspace conflicts.",
    reference: "TC AIM RAC 1",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Under the CARs, the pilot-in-command",
    options: [
      "shares responsibility equally with all passengers.",
      "is responsible for the aircraft's operation and safety.",
      "is responsible only when the autopilot is off.",
      "hands all responsibility to ATC in controlled airspace.",
    ],
    answer: 1,
    explain:
      "The PIC has final authority over and responsibility for the operation and safety of the aircraft and everyone on board, including in controlled airspace and when following ATC instructions.",
    reference: "CAR 101.01; TP 12880 AGK: pilot-in-command responsibilities",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Landing at night on a runway at an aerodrome,",
    options: [
      "any field may be used if the moon is bright.",
      "the aircraft's landing lights are always enough.",
      "lighting must meet the standards.",
      "a flare path of car headlights is always fine.",
    ],
    answer: 2,
    explain:
      "CAR 602.40 restricts night takeoffs and landings to aerodromes with lighting that meets the standards (with limited exceptions). Check the CFS for lighting type and ARCAL details before a night flight.",
    reference: "CAR 602.40; CAR 301.07",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Before entering an MF area, an IFR aircraft operating in VMC is",
    options: [
      "exempt from MF reporting procedures.",
      "only required to report on final.",
      "required to make the same MF reports.",
      "allowed to use 126.7 MHz instead.",
    ],
    answer: 2,
    explain:
      "MF reporting procedures (CARs 602.97 to 602.103) apply to all aircraft operating in the MF area, IFR or VFR, so that everyone on the frequency knows where everyone else is.",
    reference: "CAR 602.97; TC AIM RAC 4.5.4",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A seaplane pilot taxiing on a lake must also respect",
    options: [
      "only the CARs, never any marine rules.",
      "the vessel collision rules as well.",
      "no rules, since lakes are uncontrolled.",
      "ATC instructions only, where available.",
    ],
    answer: 1,
    explain:
      "On the water, seaplanes are subject to the CARs right-of-way rules and must also respect the collision regulations that apply to vessels, keeping clear of boats and swimmers.",
    reference: "CAR 602.20",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A pilot exercising the privileges of a licence while taking a new prescription medication that causes drowsiness",
    options: [
      "permitted, since a doctor prescribed it.",
      "permitted if another pilot is on board.",
      "permitted for short local flights only.",
      "contravening the CARs if it impairs the pilot.",
    ],
    answer: 3,
    explain:
      "CAR 602.03 and 404.06 prohibit flying while using any drug that impairs one's faculties, and a prescription doesn't change that. Ask a Civil Aviation Medical Examiner about any new medication.",
    reference: "CAR 602.03; CAR 404.06",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "When a flight crosses from the altimeter-setting region into the standard pressure region in cruise, the altimeter is set to 29.92",
    options: [
      "after landing at the destination.",
      "just before reaching the cruising flight level.",
      "only when ATC asks the pilot to do so.",
      "at the halfway point of the flight.",
    ],
    answer: 1,
    explain:
      "In the standard pressure region, altimeters are set to 29.92 in Hg (1013.2 hPa). Climbing into it, set 29.92 just before reaching the cruising flight level. Descending into the altimeter-setting region, set the local altimeter setting before descending below the lowest flight level.",
    reference: "CAR 602.36; CAR 602.37; TC AIM RAC 2.11",
  },
];
