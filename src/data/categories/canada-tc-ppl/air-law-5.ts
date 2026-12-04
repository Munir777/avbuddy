import type { Question } from "../../../types";

// Canada TC PPL -- Air Law and Procedures, batch 5.
const SYSTEM = "Air Law and Procedures";

export const CANADA_TC_PPL_AIR_LAW_5_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Under CAR 202.13, a Canadian aircraft may be flown in Canada only if",
    options: [
      "it is registered, or exempted.",
      "it has flown within the last 12 months.",
      "its owner holds a valid pilot licence.",
      "it carries a working transponder.",
    ],
    answer: 0,
    explain:
      "Aircraft operated in Canada must be registered (in Canada or, under conditions, in another ICAO state) unless an exemption applies. The certificate of registration then has to be carried on board.",
    reference: "CAR 202.13",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Which of the following may be the registered owner of a Canadian civil aircraft?",
    options: [
      "Any foreign tourist on a visit to Canada.",
      "A Canadian citizen, permanent resident or qualified corporation.",
      "Only corporations incorporated in Canada.",
      "Only holders of a Canadian pilot licence.",
    ],
    answer: 1,
    explain:
      "CAR 202.15 lists qualified persons: Canadian citizens, permanent residents, and corporations incorporated in Canada that meet the requirements (with limited provisions for others). The owner does not need to be a pilot.",
    reference: "CAR 202.15",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "An intercepting aircraft makes an abrupt break-away manoeuvre (a climbing turn of 90° or more) without crossing your flight path. This means",
    options: [
      "land at the nearest aerodrome.",
      "follow me.",
      "you may proceed.",
      "you are in restricted airspace; descend immediately.",
    ],
    answer: 2,
    explain:
      "An abrupt break-away by the interceptor means 'you may proceed'. Rocking wings from ahead and to the left means 'follow me'. Lowering the landing gear and overflying a runway means 'land at this aerodrome'.",
    reference: "CAR 602.144; AIP Canada ENR 1.12",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "An intercepting aircraft lowers its landing gear and overflies the runway in the direction of landing. This means",
    options: [
      "you may proceed on your route.",
      "climb to a higher altitude.",
      "circle until the interceptor returns.",
      "land at this aerodrome.",
    ],
    answer: 3,
    explain:
      "Gear down and overflying the runway means 'land at this aerodrome'. The intercepted aircraft acknowledges by lowering its own gear (if fitted), following, and landing if the aerodrome is suitable.",
    reference: "CAR 602.144; AIP Canada ENR 1.12",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A parachute jump from a privately operated aircraft requires",
    options: [
      "no special approval if the jumper is experienced.",
      "only a NOTAM, filed by the jumper.",
      "authorization under the CARs (e.g. an SFOC).",
      "written approval from the local police.",
    ],
    answer: 2,
    explain:
      "CAR 602.26 prohibits parachute descents except as authorized (for example under a special flight operations certificate for parachuting) or in emergencies. Parachute operations are also notified to other traffic, for example by NOTAM or advisory airspace.",
    reference: "CAR 602.26",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Under CAR 605.22, each person on board aged two years or older must",
    options: [
      "share a seat with another passenger if needed.",
      "have a seat with a safety belt.",
      "sit in the front row.",
      "wear a shoulder harness at all times.",
    ],
    answer: 1,
    explain:
      "Each person who has reached two years of age must have a seat equipped with a safety belt. Infants under two may be held by an adult or secured in a child restraint system that meets the standards.",
    reference: "CAR 605.22; CAR 605.28",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Under the TSB Regulations, a 'serious injury' includes",
    options: [
      "a bruise on the arm or leg.",
      "a simple fracture of a finger.",
      "minor cuts needing a bandage.",
      "most bone fractures.",
    ],
    answer: 3,
    explain:
      "Serious injury includes most fractures (excluding simple fractures of fingers, toes or nose), lacerations causing severe bleeding or nerve/muscle/tendon damage, internal organ injury, significant burns, and injuries likely to need hospitalization.",
    reference: "TC AIM GEN 3.2",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "While taxiing, an aircraft must never enter an active runway",
    options: [
      "unless specifically authorized.",
      "at night.",
      "unless the pilot sees no traffic.",
      "without the landing light on.",
    ],
    answer: 0,
    explain:
      "Under no circumstances may a taxiing aircraft enter an active runway without specific authorization, even when crossing. A normal taxi clearance takes the aircraft to the holding position for the departure runway, not onto it.",
    reference: "TC AIM RAC 4.2.5",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "A pilot has lost two-way contact with ground control while taxiing at a controlled airport. The pilot should",
    options: [
      "continue to the runway and take off as planned.",
      "stop, cross no runway, and try the previous frequency.",
      "cross runways quickly to get back to the apron.",
      "switch to 126.7 MHz and continue taxiing.",
    ],
    answer: 1,
    explain:
      "Stop and don't cross any runway without explicit ATC authorization. Try to re-establish contact on the previous working frequency, and watch for light signals from the tower.",
    reference: "TC AIM RAC 4.4.5",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Two aircraft are on the water, converging, and aircraft A has aircraft B on its right. Under CAR 602.20,",
    options: [
      "B gives way.",
      "both turn left.",
      "the larger aircraft has the right-of-way.",
      "A gives way.",
    ],
    answer: 3,
    explain:
      "On the water, an aircraft that has another aircraft or vessel on its right gives way, the same principle as in the air. Head-on, both alter heading to the right. Float pilots must also follow the collision regulations for vessels.",
    reference: "CAR 602.20; TC AIM RAC 1.8",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A seaplane approaching another aircraft head-on on the water should",
    options: [
      "alter heading to the right.",
      "alter heading to the left.",
      "stop and wait.",
      "increase speed to pass quickly.",
    ],
    answer: 0,
    explain:
      "As in the air, when aircraft on the water approach head-on or nearly so, each alters heading to the right. An aircraft overtaking another on the water must also keep clear.",
    reference: "CAR 602.20",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "VFR flight in Class C airspace without a functioning transponder is",
    options: [
      "allowed at any time if the pilot has a radio.",
      "prohibited in all circumstances.",
      "possible by day in VMC with prior permission from ATC.",
      "allowed only above 3 000 ft AGL.",
    ],
    answer: 2,
    explain:
      "Class C normally requires a transponder with altitude reporting and two-way radio. An aircraft without that equipment may, during daylight in VMC, enter if it obtains permission from ATC before the flight.",
    reference: "TC AIM RAC 2.8.3",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Before taking off on a training flight in the circuit at an uncontrolled aerodrome, the pilot must report intentions",
    options: [
      "only after takeoff.",
      "only if another aircraft is heard.",
      "never, since circuits are local flights.",
      "before moving onto the take-off surface.",
    ],
    answer: 3,
    explain:
      "In an MF area, and as good practice at ATF aerodromes, departure intentions are reported before moving onto the take-off surface, and continuous circuit reports are then made on downwind, final and when clear.",
    reference: "CAR 602.100; CAR 602.102; TC AIM RAC 4.5.7",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Phraseology such as 'any traffic in the area, please advise' on an MF or ATF is",
    options: [
      "non-standard and should not be used.",
      "required on every arrival.",
      "the correct way to start a departure report.",
      "used only by ground vehicles.",
    ],
    answer: 0,
    explain:
      "The TC AIM says phrases like 'any traffic in the area, please advise' are not standard and should not be used. Other traffic should already be reporting; give your own position and intentions clearly.",
    reference: "TC AIM RAC 4.5.2",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Under CAR 602.31, after accepting an ATC clearance, the pilot-in-command",
    options: [
      "may deviate at any time without telling ATC.",
      "must comply, except in an emergency, then tell ATC.",
      "may ignore it if cockpit workload is high.",
      "need comply only when in Class A airspace.",
    ],
    answer: 1,
    explain:
      "A pilot who accepts a clearance must comply with it. Deviations are allowed for an emergency or to avoid a hazard (such as a TCAS RA), and ATC must be informed as soon as possible. If you can't comply, say so before accepting.",
    reference: "CAR 602.31",
  },
];
