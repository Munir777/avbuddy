import type { Question } from "../../../types";

// Canada TC PPL -- Air Law and Procedures, batch 3.
// Original questions on syllabus items not covered in batches 1 and 2.
const SYSTEM = "Air Law and Procedures";

export const CANADA_TC_PPL_AIR_LAW_3_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "A peace officer or Transport Canada inspector asks a pilot to produce the pilot's licence and the aircraft documents. The pilot",
    options: [
      "must produce them, as required by CAR 103.02.",
      "may refuse unless the request is made in writing.",
      "needs to produce them only after a TSB investigation is opened.",
      "may delay until the next annual airworthiness report.",
    ],
    answer: 0,
    explain:
      "CAR 103.02 requires the documents to be produced on request to a peace officer, immigration officer or person authorized by the Minister. That is one reason licences, medicals and aircraft documents must be carried.",
    reference: "CAR 103.02",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "The nationality mark on a Canadian-registered civil aircraft begins with",
    options: [
      "N.",
      "CA-.",
      "C-.",
      "CF only, for every aircraft.",
    ],
    answer: 2,
    explain:
      "Canadian registration marks start with C, followed by a hyphen and four letters (for example C-GABC or C-FXYZ). N is the United States. The marks must be displayed as specified in CAR 202.01 and its standards.",
    reference: "CAR 202.01",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Under CAR 401.08, a pilot must keep",
    options: [
      "only the aircraft journey log; a personal log is optional for private pilots.",
      "a personal log of their own flight time and experience.",
      "a personal log only while flying on a student pilot permit.",
      "a copy of every flight plan or itinerary filed in the past five years.",
    ],
    answer: 1,
    explain:
      "Every flight crew member must keep a personal log of their flight time and experience. It is what proves recency, licence and rating requirements. The aircraft journey log is a separate record that stays with the aircraft.",
    reference: "CAR 401.08",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "To fly VFR over-the-top, a private pilot must hold",
    options: [
      "a VFR over-the-top rating or an instrument rating.",
      "a night rating only.",
      "no additional rating if the flight is under 100 NM.",
      "a commercial pilot licence.",
    ],
    answer: 0,
    explain:
      "VFR OTT privileges require a VFR OTT rating (CAR 401.45) or an instrument rating. Even with the rating, OTT is day only, in cruise only, with the weather and equipment conditions of CARs 602.116 and 605.15.",
    reference: "CAR 401.45; CAR 602.116",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A private pilot licence (aeroplane) holder without a night rating",
    options: [
      "may fly at night if no passengers are carried.",
      "may fly at night within 25 NM of the departure aerodrome.",
      "may fly at night if accompanied by another private pilot.",
      "may not act as pilot-in-command at night.",
    ],
    answer: 3,
    explain:
      "PPL privileges at night require a night rating. Without it, the pilot may act as PIC by day only. Night flying brings illusions, fewer forced-landing options and different regulations, which the rating training covers.",
    reference: "CAR 401.26",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Under CAR 602.07, a pilot must operate the aircraft",
    options: [
      "within the flight manual limits, markings and placards.",
      "within whatever limits the pilot judges safe, even beyond the manual.",
      "within the flight manual limits only when passengers are on board.",
      "within the limits recorded in the pilot's own notes for that type.",
    ],
    answer: 0,
    explain:
      "No person may operate an aircraft except in accordance with the operating limitations in the flight manual, or shown on markings and placards. The flight manual (or equivalent) must be on board under CAR 605.04.",
    reference: "CAR 602.07; CAR 605.04",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Refuelling an aircraft while its engine is running is",
    options: [
      "allowed if a fire extinguisher is held ready beside the aircraft.",
      "allowed at uncontrolled aerodromes, but not at controlled airports.",
      "allowed for piston aircraft, but not for turbine-powered aircraft.",
      "prohibited, except as permitted by the standards.",
    ],
    answer: 3,
    explain:
      "CAR 602.09 prohibits fuelling with engines running except where specific conditions in the standards are met (in practice, certain commercial operations with procedures and training). For private flying, shut down before fuelling.",
    reference: "CAR 602.09",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Under CAR 602.15, an aircraft may fly lower than the normal minimum altitudes when",
    options: [
      "the pilot wants a better look at a friend's property or cottage.",
      "it is saving life, firefighting or air ambulance work.",
      "it is a dual training flight with an instructor on board.",
      "the weather forces the aircraft below 500 ft AGL en route.",
    ],
    answer: 1,
    explain:
      "CAR 602.15 permits low flight to the extent needed for purposes such as saving human life, firefighting, air ambulance, and certain government operations, and for some authorized work like aerial application. Personal sightseeing is not one of them.",
    reference: "CAR 602.15; TC AIM RAC 5.4",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "For flights over land, the survival equipment required by CAR 602.61 must allow the people on board to",
    options: [
      "start a fire, make shelter, get or purify water, and signal.",
      "walk out to the nearest road or settlement within 24 hours.",
      "communicate by satellite phone with the nearest FSS or FIC.",
      "survive for 30 days without any outside help or rescue.",
    ],
    answer: 0,
    explain:
      "The equipment must be suitable for the geographical area, season and expected climate, and must provide the means of starting a fire, providing shelter, providing or purifying water, and visually signalling distress.",
    reference: "CAR 602.61",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Before a flight, CAR 602.72 requires the PIC to be familiar with",
    options: [
      "the current weather at the departure aerodrome, and nothing more.",
      "the forecast weather at the destination aerodrome only.",
      "the weather for departure, route, destination and alternates.",
      "weather information, but only if the flight exceeds 25 NM.",
    ],
    answer: 2,
    explain:
      "The PIC must be familiar with the available weather information appropriate to the intended flight, which includes the route, destination and alternates. Local flights are not exempt.",
    reference: "CAR 602.72",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Aeronautical radiocommunications in Canada must be conducted in",
    options: [
      "English only.",
      "English or French.",
      "any language understood by both stations.",
      "French only, in Quebec.",
    ],
    answer: 1,
    explain:
      "CAR 602.133 provides for aeronautical radiocommunications in English or French, with French service available at designated units. ICAO standard phraseology helps both sides understand each other.",
    reference: "CAR 602.133",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "ESCAT is a plan that allows",
    options: [
      "pilots to leave restricted airspace by the shortest route after a radio failure.",
      "ATC to separate VFR traffic from IFR traffic in Class E airspace.",
      "pilots to file a single flight plan covering several intermediate stops.",
      "authorities to restrict air traffic in a national security emergency.",
    ],
    answer: 3,
    explain:
      "The Emergency Security Control of Air Traffic (ESCAT) plan lets authorities control, restrict or ground air traffic in a national security emergency. Pilots would receive ESCAT instructions through ATS and NOTAMs.",
    reference: "CAR 602.146",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Which document must be on board, under CAR 605.03, for the aircraft to be flown?",
    options: [
      "A flight authority, such as a C of A.",
      "Copies of the last five maintenance invoices.",
      "The pilot's own personal logbook of flight time.",
      "The bill of sale from the previous owner.",
    ],
    answer: 0,
    explain:
      "An aircraft may not be flown unless a flight authority (C of A, special C of A, or flight permit) is in effect and carried on board. Along with it go the certificate of registration, journey log, proof of insurance, and the flight manual where required.",
    reference: "CAR 605.03",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A non-required item of equipment, such as a second radio, becomes unserviceable. Under CAR 605.08, the aircraft may be flown if",
    options: [
      "it is marked inoperative (or removed) and safety isn't affected.",
      "the pilot can still use the equipment partly, at their discretion.",
      "the flight will last less than one hour and stays in daylight.",
      "an AME first issues a new certificate of airworthiness for it.",
    ],
    answer: 0,
    explain:
      "Equipment that is not required may be unserviceable provided it is marked inoperative (or removed) and the aircraft is still safe to fly. Required equipment must be serviceable, unless the flight is covered by an approved minimum equipment list or other allowance.",
    reference: "CAR 605.08",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "ELTs are not required for aircraft operated by a flight training unit, engaged in flight training, when they stay within",
    options: [
      "10 NM of the departure aerodrome.",
      "25 NM of the departure aerodrome.",
      "50 NM of the departure aerodrome.",
      "sight of the departure aerodrome.",
    ],
    answer: 1,
    explain:
      "The TC AIM schedule lists exemptions from the ELT requirement, including aircraft of a flight training unit engaged in flight training within 25 NM of the departure aerodrome. Gliders, balloons, airships, ultralights and gyroplanes are also exempt. Other exemptions are in CAR 605.38.",
    reference: "CAR 605.38; TC AIM SAR 3.9",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A 406 MHz ELT must be",
    options: [
      "tested by activating it for 30 seconds every month.",
      "switched off for every flight to save the battery.",
      "registered in the Canadian Beacon Registry.",
      "used only on flights over water.",
    ],
    answer: 2,
    explain:
      "406 MHz beacons carry a unique identity that is linked to the owner's registration, so SAR can call the owner or emergency contacts within minutes. An unregistered beacon delays the response. Test 406 MHz ELTs only with the manufacturer's self-test.",
    reference: "TC AIM SAR 3.8",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Under CAR 605.88, an aircraft must be inspected before further flight after",
    options: [
      "every flight longer than three hours, whatever happened.",
      "an abnormal event such as a hard landing or lightning strike.",
      "any flight through light turbulence or light chop.",
      "carrying a passenger for the first time since its last annual.",
    ],
    answer: 1,
    explain:
      "After an abnormal occurrence, such as a hard or overweight landing, a lightning strike, severe turbulence, or exceeding a flight manual limit, the aircraft must be inspected before it flies again. Record the occurrence in the journey log.",
    reference: "CAR 605.88",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "The owner of a Canadian aircraft (other than an ultralight) must submit, each year,",
    options: [
      "a new certificate of registration from Transport Canada.",
      "a copy of the pilot's current medical certificate.",
      "a copy of every journey log entry made that year.",
      "an Annual Airworthiness Information Report.",
    ],
    answer: 3,
    explain:
      "CAR 501.01 requires owners to submit an Annual Airworthiness Information Report, online or on Form 24-0059. Not receiving a reminder notice does not remove the obligation.",
    reference: "CAR 501.01; TC AIM LRA 5.5",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "When an aircraft is sold, its technical records, including the journey log,",
    options: [
      "must be transferred to the new owner.",
      "remain the property of the previous owner.",
      "must be sent to Transport Canada.",
      "may be destroyed once the sale is final.",
    ],
    answer: 0,
    explain:
      "CAR 605.97 requires the technical records to be transferred with the aircraft. They contain its maintenance history, defects and modifications, which the new owner and future maintainers need.",
    reference: "CAR 605.97",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "A privately operated Canadian aeroplane must carry liability insurance that",
    options: [
      "covers only damage to the aircraft itself, not third parties.",
      "is needed only on flights that carry passengers.",
      "covers public (and passenger) liability, with proof carried.",
      "is required only for flights that leave Canadian airspace.",
    ],
    answer: 2,
    explain:
      "CAR 606.02 requires liability insurance covering risks of public liability and, where passengers are carried, passenger liability, at minimum amounts set by the regulation. Proof of that insurance must be carried on board.",
    reference: "CAR 606.02",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A pilot involved in an incident in a light private aircraft (under 2 250 kg) with no injuries and minor damage",
    options: [
      "must report it to the TSB within one hour, in every case.",
      "need not report it as mandatory, but may report it voluntarily.",
      "must report it to the RCMP before moving the aircraft.",
      "must keep the aircraft grounded for 30 days afterward.",
    ],
    answer: 1,
    explain:
      "The mandatory reportable incident list applies to aircraft over 2 250 kg MCTOW or those operated under an air operator certificate. Accidents (serious injury, death, significant structural damage, missing aircraft) must always be reported. Other occurrences can be reported voluntarily to help safety.",
    reference: "TC AIM GEN 3.3",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "After the initial report of an accident to the TSB, any remaining required information must be sent",
    options: [
      "within 24 hours of the occurrence.",
      "within 7 days of the occurrence.",
      "within one year of the occurrence.",
      "within 30 days of the occurrence.",
    ],
    answer: 3,
    explain:
      "The initial report goes to the TSB as soon as possible by the quickest means, with all information available at the time. The rest must be sent as soon as it becomes available, within 30 days after the occurrence.",
    reference: "TC AIM GEN 3.3.3",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "When a pilot receives the clearance 'cleared to the circuit' from a tower, the pilot is expected to",
    options: [
      "join the circuit on the downwind leg at circuit height.",
      "fly directly to a straight-in final for the active runway.",
      "overfly the field at 2 000 ft AGL before joining anywhere.",
      "hold over the field until the tower calls with a sequence.",
    ],
    answer: 0,
    explain:
      "'Cleared to the circuit' means join on the downwind leg at circuit height. Depending on the direction of arrival, it may be necessary to cross over and join crosswind first. Other clearances, such as 'cleared straight-in', must be given explicitly.",
    reference: "TC AIM RAC 4.4.4",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "If a pilot in a controlled circuit has not received a landing clearance by short final, the pilot should",
    options: [
      "land, since being in the circuit implies a clearance.",
      "land and call the tower after vacating the runway.",
      "pull up and make another circuit, except in an emergency.",
      "switch to the ATF and land as at an uncontrolled aerodrome.",
    ],
    answer: 2,
    explain:
      "Landing clearance is normally given on final. If it has not been received, the pilot must pull up and go around unless there is an emergency. The tower may withhold clearance when the runway is occupied or traffic ahead has not landed.",
    reference: "TC AIM RAC 4.4.4",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "A NORDO pilot who has made prior arrangements to operate in a control zone should approach the circuit",
    options: [
      "straight in to final, to spend as little time as possible in the zone.",
      "from the non-active side, crosswind at circuit height, then downwind.",
      "by overflying the tower at circuit height while rocking the wings.",
      "at 2 000 ft above circuit height, then descending steeply on final.",
    ],
    answer: 1,
    explain:
      "NORDO and RONLY aircraft should approach from the non-active side, join crosswind at circuit height, and then join downwind, staying alert for light signals from the tower. Below 3 000 ft AGL within 10 NM of a controlled aerodrome, speed is limited to 200 KIAS.",
    reference: "TC AIM RAC 4.4.4; RAC 4.4.5",
  },
];
