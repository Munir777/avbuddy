import type { Question } from "../../../types";

// Canada TC PPL -- Air Law and Procedures.
// Original questions written against the Transport Canada PPL written-exam
// syllabus (TP 12880, 6th ed.), the Canadian Aviation Regulations (CARs)
// and the TC AIM (October 2026 edition). Not transcribed or adapted from
// any commercial test-prep publisher.
//
// Distractors are deliberately written as real student mistakes (wrong
// airspace, day vs night, flight plan vs itinerary, neighbouring number)
// and kept close in length to the correct option.
const SYSTEM = "Air Law and Procedures";

export const CANADA_TC_PPL_AIR_LAW_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "An aeroplane is in VFR flight in controlled airspace outside any control zone. The minimum flight visibility and distance from cloud are",
    options: [
      "1 mile, 2 000 ft horizontally and 500 ft vertically from cloud.",
      "3 miles, 1 mile horizontally and 500 ft vertically from cloud.",
      "3 miles, 2 000 ft horizontally and 1 000 ft vertically from cloud.",
      "2 miles, clear of cloud, provided the aircraft remains in sight of the surface.",
    ],
    answer: 1,
    explain:
      "In all controlled airspace, VFR requires at least 3 miles flight visibility and 1 mile horizontal / 500 ft vertical separation from cloud. The 1 mile / 2 000 ft option is the uncontrolled-airspace rule at or above 1 000 ft AGL by day, and 2 miles clear of cloud is the uncontrolled rule below 1 000 ft AGL. Mixing up the controlled and uncontrolled tables is the classic error here.",
    reference: "CAR 602.114; TC AIM RAC 2.7.3, Table 2.2",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "By day, in uncontrolled airspace at 1 500 ft AGL, the VFR minima for an aeroplane are",
    options: [
      "flight visibility 1 mile; 2 000 ft horizontally and 500 ft vertically from cloud.",
      "flight visibility 2 miles; clear of cloud and in continuous sight of the surface.",
      "flight visibility 3 miles; 1 mile horizontally and 500 ft vertically from cloud.",
      "flight visibility 1 mile; 1 mile horizontally and 1 000 ft vertically from cloud.",
    ],
    answer: 0,
    explain:
      "At or above 1 000 ft AGL in uncontrolled airspace by day, the minima are 1 mile flight visibility with 2 000 ft horizontal and 500 ft vertical distance from cloud. The 2 miles / clear of cloud option only applies below 1 000 ft AGL, and the 3-mile / 1-mile figures belong to controlled airspace.",
    reference: "CAR 602.115; TC AIM RAC 2.7.3, Table 2.2",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "By day, an aeroplane is flying VFR at 700 ft AGL in uncontrolled airspace. The minimum flight visibility and cloud requirement are",
    options: [
      "1 mile flight visibility; remain 500 ft below cloud.",
      "3 miles flight visibility; remain clear of cloud.",
      "2 miles flight visibility; remain clear of cloud.",
      "1 mile flight visibility; remain clear of cloud.",
    ],
    answer: 2,
    explain:
      "Below 1 000 ft AGL in uncontrolled airspace, an aeroplane needs 2 miles flight visibility by day (3 miles at night) and must stay clear of cloud. The 1-mile figure is the helicopter value for the same layer, and 3 miles is the night value.",
    reference: "CAR 602.115; TC AIM RAC 2.7.3, Table 2.2",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "At night in uncontrolled airspace, the minimum flight visibility for an aeroplane in VFR flight is",
    options: [
      "1 mile at or above 1 000 ft AGL and 2 miles below 1 000 ft AGL.",
      "3 miles, whether above or below 1 000 ft AGL.",
      "2 miles at or above 1 000 ft AGL and 3 miles below 1 000 ft AGL.",
      "5 miles, since night VFR outside controlled airspace requires extra margin.",
    ],
    answer: 1,
    explain:
      "At night, uncontrolled-airspace VFR requires 3 miles flight visibility in both layers. Cloud distances still differ by layer (2 000 ft / 500 ft at or above 1 000 AGL, clear of cloud below), but the visibility is 3 miles throughout. The first option is the daytime set of values.",
    reference: "CAR 602.115; TC AIM RAC 2.7.3, Table 2.2",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Within a control zone, the VFR visibility requirement differs from other controlled airspace in that",
    options: [
      "only 1 mile of flight visibility is required, because ATC is separating all traffic.",
      "the pilot must also hold a special VFR authorization whenever a ceiling is reported.",
      "the cloud clearance increases to 1 000 ft vertically within the control zone.",
      "ground visibility, when it is reported, must also be at least 3 miles.",
    ],
    answer: 3,
    explain:
      "A control zone uses the same 3 miles / 1 mile horizontal / 500 ft vertical minima as other controlled airspace, with one addition: when ground visibility is reported at the aerodrome, it must be at least 3 miles. Below that, VFR flight in the zone needs a special VFR authorization.",
    reference: "CAR 602.114; TC AIM RAC 2.7.3, Table 2.2",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "The weather minima for special VFR in a control zone, for an aeroplane, are",
    options: [
      "1 mile flight visibility (ground visibility when reported) and clear of cloud.",
      "1/2 mile flight visibility and clear of cloud, with a working transponder.",
      "2 miles flight visibility and 500 ft vertically below cloud.",
      "1 mile flight visibility, with a ceiling of at least 1 000 ft AGL reported.",
    ],
    answer: 0,
    explain:
      "Special VFR for aircraft other than helicopters requires at least 1 mile flight visibility (and ground visibility, when reported) while remaining clear of cloud and in sight of the ground. The 1/2-mile value is the helicopter minimum. There is no ceiling value in the SVFR minima.",
    reference: "CAR 602.117; TC AIM RAC 2.7.3, Table 2.3",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Regarding special VFR authorizations, which statement is correct?",
    options: [
      "ATC will offer SVFR to a VFR pilot whenever the zone drops below VFR minima.",
      "SVFR is only issued on the pilot's request, and only if traffic and weather allow.",
      "Once SVFR is issued, ATC becomes responsible for the aircraft's terrain clearance.",
      "SVFR may be flown in any controlled airspace, provided the pilot stays clear of cloud.",
    ],
    answer: 1,
    explain:
      "ATS never initiates special VFR; the pilot must ask for it, and it is granted only when traffic and weather permit. It applies only within control zones. The pilot remains responsible for avoiding other aircraft and weather beyond their own or the aircraft's capability.",
    reference: "CAR 602.117; TC AIM RAC 2.7.3",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "At night, ATC will only authorize special VFR for an aeroplane when",
    options: [
      "the pilot holds an instrument rating, even though the flight remains VFR.",
      "the reported ground visibility in the zone is at least 3 miles.",
      "the authorization is to let the aircraft land at its destination aerodrome.",
      "the aircraft is departing and will be clear of the control zone within 5 minutes.",
    ],
    answer: 2,
    explain:
      "For an aircraft other than a helicopter at night, SVFR is only authorized to allow the aircraft to land at the destination aerodrome. It is not available at night for departures or for transiting the zone.",
    reference: "TC AIM RAC 2.7.3, Table 2.2 Note 4",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Before a VFR aircraft enters Class C airspace, the pilot must",
    options: [
      "only establish two-way radio contact; no clearance is needed for VFR.",
      "file an IFR flight plan, since Class C is restricted to IFR traffic.",
      "broadcast position reports on 126.7 MHz until clear of the airspace.",
      "obtain a clearance from ATC to enter the airspace.",
    ],
    answer: 3,
    explain:
      "VFR flights need an ATC clearance to enter Class C. The aircraft also needs two-way radio, a transponder with altitude reporting, and a continuous listening watch. Two-way contact without a clearance is the Class D requirement, which is why that distractor is so tempting.",
    reference: "CAR 601.08; TC AIM RAC 2.8.3",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "For a VFR flight entering Class D airspace, the pilot must",
    options: [
      "establish two-way communication with the appropriate ATC unit before entering.",
      "obtain a specific clearance to enter, as for Class C airspace.",
      "be equipped with a transponder, since all Class D airspace is transponder airspace.",
      "remain outside the airspace unless the pilot holds an instrument rating.",
    ],
    answer: 0,
    explain:
      "Class D requires VFR traffic to establish two-way communication with ATC before entering; a formal clearance is not required as it is in Class C. A transponder is only required where the Class D airspace has been specified as transponder airspace.",
    reference: "CAR 601.09; TC AIM RAC 2.8.4",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "When the ATC unit responsible for a Class C or Class D control zone is not in operation, the airspace",
    options: [
      "becomes Class G and VFR minima for uncontrolled airspace apply.",
      "becomes Class E airspace.",
      "remains Class C or D, and VFR flight within it is prohibited.",
      "becomes Class F advisory airspace for the closed period.",
    ],
    answer: 1,
    explain:
      "Class C and D airspace both revert to Class E when the ATC unit is not operating. It remains controlled airspace, so controlled-airspace VFR minima still apply. It does not become uncontrolled (Class G).",
    reference: "TC AIM RAC 2.8.3 and 2.8.4",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "In Class E airspace, a VFR flight",
    options: [
      "requires a clearance unless the flight is below 3 000 ft AGL.",
      "is separated from IFR traffic by ATC as soon as two-way radio contact is made.",
      "does not need permission to enter, and is not separated from other traffic by ATC.",
      "must maintain a listening watch on the ATC frequency and squawk 1200.",
    ],
    answer: 2,
    explain:
      "Class E is controlled airspace, but VFR aircraft need no permission to enter and are not normally required to contact ATS (MF areas excepted). ATC separates only IFR aircraft in Class E. VFR pilots remain responsible for seeing and avoiding traffic.",
    reference: "TC AIM RAC 2.8.5",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Civil control zones around aerodromes are normally capped at",
    options: [
      "2 000 ft above aerodrome elevation.",
      "6 000 ft above aerodrome elevation.",
      "the base of the overlying terminal control area, wherever it is.",
      "3 000 ft above aerodrome elevation.",
    ],
    answer: 3,
    explain:
      "Civil control zones are capped at 3 000 ft above aerodrome elevation unless otherwise specified. Military control zones are usually 10 NM in radius and capped at 6 000 ft. Most civil zones have a 7 NM radius, some 5 NM or 3 NM.",
    reference: "TC AIM RAC 2.7.3",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Unless authorized by an ATC clearance, the maximum indicated airspeed below 3 000 ft AGL within 10 NM of a controlled airport is",
    options: [
      "200 KIAS.",
      "250 KIAS.",
      "160 KIAS.",
      "180 KIAS.",
    ],
    answer: 0,
    explain:
      "CAR 602.32 limits speed to 200 KIAS below 3 000 ft AGL within 10 NM of a controlled airport, and to 250 KIAS anywhere below 10 000 ft ASL, unless an ATC clearance authorizes more.",
    reference: "CAR 602.32; TC AIM RAC 2.5.2",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A VFR flight in the southern domestic airspace will cruise more than 3 000 ft AGL on a magnetic track of 075°. An appropriate cruising altitude is",
    options: [
      "6 500 ft ASL.",
      "7 000 ft ASL.",
      "5 500 ft ASL.",
      "6 000 ft ASL.",
    ],
    answer: 2,
    explain:
      "For magnetic tracks 000° to 179°, VFR cruising altitudes are odd thousands plus 500 ft (3 500, 5 500, 7 500…). Tracks 180° to 359° use even thousands plus 500. Whole thousands (6 000, 7 000) are IFR altitudes.",
    reference: "CAR 602.34; TC AIM RAC 2.3",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A VFR pilot cruising at 2 000 ft AGL on a magnetic track of 240°",
    options: [
      "must select an even thousand plus 500 ft, such as 4 500 ft ASL.",
      "must select an odd thousand plus 500 ft, such as 3 500 ft ASL.",
      "must request an altitude assignment from the nearest FSS.",
      "is not required to follow the cruising altitude table.",
    ],
    answer: 3,
    explain:
      "The cruising altitude rules for VFR apply only to level cruising flight more than 3 000 ft AGL. At 2 000 ft AGL the table does not apply, although good airmanship still favours predictable altitudes.",
    reference: "CAR 602.34; TC AIM RAC 2.3",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "When choosing a cruising altitude in the northern domestic airspace, the direction of flight is based on",
    options: [
      "magnetic track, the same as in the southern domestic airspace.",
      "true track.",
      "magnetic heading, corrected for wind.",
      "grid track, using the polar stereographic grid.",
    ],
    answer: 1,
    explain:
      "Magnetic track is used in the southern domestic airspace (SDA), but true track is used in the northern domestic airspace (NDA). Near the magnetic pole the compass is unreliable and variation is large, so true references are used there.",
    reference: "TC AIM RAC 2.3",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Unless ATS assigns a code, a VFR pilot with a transponder should select",
    options: [
      "code 1400 at or below 12 500 ft ASL and code 1200 above 12 500 ft ASL.",
      "code 2000 at all altitudes in Canadian domestic airspace.",
      "code 1200 at or below 12 500 ft ASL and code 1400 above 12 500 ft ASL.",
      "code 1200 at all altitudes, with Mode C selected off below 3 000 ft AGL.",
    ],
    answer: 2,
    explain:
      "VFR aircraft squawk 1200 at or below 12 500 ft ASL and 1400 above 12 500 ft ASL, with Mode C (altitude reporting) on whenever the transponder can provide it. The first option has the two codes reversed.",
    reference: "TC AIM COM 8",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A pilot changing the transponder from code 1700 to code 7100 should",
    options: [
      "select STANDBY first so the radar target does not show a false code.",
      "go directly from 1700 to 7100, which avoids passing through 7700.",
      "turn the second digit first so the code briefly reads 7700.",
      "change to 1100 first and then to 7100.",
    ],
    answer: 3,
    explain:
      "When either of the first two digits being selected is a 7, avoid momentarily dialling an emergency code (7500, 7600, 7700). Going 1700 → 1100 → 7100 never passes through 7700. STANDBY should not be used while changing codes, because the target is then lost from the controller's display.",
    reference: "TC AIM COM 8",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "A VFR pilot inside a Class D control zone loses two-way radio communication. The pilot should",
    options: [
      "squawk 7600, leave the zone by the shortest route, and land at the nearest uncontrolled aerodrome.",
      "squawk 7700, continue circling until ATC shows a steady green light.",
      "squawk 7600, land at the aerodrome for which the zone is established, and inform ATC as soon as possible.",
      "squawk 7500, remain VFR, and proceed to the destination as filed in the flight plan.",
    ],
    answer: 2,
    explain:
      "CAR 602.138: in Class B, C or D airspace, a VFR aircraft with a communication failure leaves the airspace (in a control zone, by landing at that aerodrome; otherwise by the shortest route), squawks 7600, and informs ATC as soon as possible. 7700 is the emergency code and 7500 is unlawful interference.",
    reference: "CAR 602.138; TC AIM RAC 4.4.8",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "An arriving aircraft intends to land at an uncontrolled aerodrome inside an MF area. Where circumstances permit, its first report must be made",
    options: [
      "at least 5 minutes before entering the MF area.",
      "when joining the downwind leg of the circuit.",
      "at least 10 minutes before the estimated time of landing.",
      "when 5 NM from the aerodrome, regardless of the size of the MF area.",
    ],
    answer: 0,
    explain:
      "The arrival report is made before entering the MF area and, where circumstances permit, at least 5 minutes before entering it. It gives position, altitude, estimated time of landing and arrival intentions. MF areas vary in size (published in the CFS), so a fixed 5 NM is wrong.",
    reference: "CAR 602.101; TC AIM RAC 4.5.7",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "A pilot is flying continuous circuits at an uncontrolled aerodrome with an MF. The required reports are",
    options: [
      "turning crosswind, turning base, and on final approach.",
      "joining the downwind leg, on final approach stating intentions, and when clear of the landing surface.",
      "on downwind only, since other traffic already knows the aircraft is staying in the circuit pattern.",
      "before each takeoff roll and on base leg, then once more when departing the circuit for good.",
    ],
    answer: 1,
    explain:
      "For continuous circuits, CAR 602.102 requires a report when joining downwind, a report on final approach stating intentions (touch-and-go, full stop), and a report when clear of the surface after landing.",
    reference: "CAR 602.102; TC AIM RAC 4.5.7",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "At an uncontrolled aerodrome that has no UNICOM, the aerodrome traffic frequency (ATF) is normally",
    options: [
      "126.7 MHz.",
      "121.5 MHz.",
      "123.2 MHz.",
      "122.75 MHz.",
    ],
    answer: 2,
    explain:
      "The ATF is normally the UNICOM frequency where a UNICOM exists, or 123.2 MHz where none exists. 126.7 MHz is the frequency to monitor en route VFR in uncontrolled airspace or on airways, and 121.5 MHz is the emergency frequency.",
    reference: "TC AIM RAC 4.5.5 and 4.5.6",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "En route VFR in uncontrolled airspace, when not communicating on an MF or ATF, pilots should continuously monitor",
    options: [
      "123.2 MHz.",
      "122.2 MHz.",
      "121.5 MHz only.",
      "126.7 MHz.",
    ],
    answer: 3,
    explain:
      "Pilots operating VFR en route in uncontrolled airspace or on an airway should monitor 126.7 MHz when not on an MF or ATF. Many pilots also monitor 121.5 MHz on a second radio, but 126.7 MHz is the published en route frequency.",
    reference: "TC AIM RAC 4.5.6",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "A NORDO aircraft arriving at an aerodrome must enter the circuit so that, before turning final, it has flown",
    options: [
      "at least two sides of a rectangular circuit.",
      "at least one full circuit at 1 000 ft above circuit height.",
      "a straight-in approach from at least 3 NM out.",
      "one orbit overhead the field to observe the wind sock.",
    ],
    answer: 0,
    explain:
      "NORDO and RONLY aircraft must complete at least two sides of a rectangular circuit before turning onto final, so that other traffic can see them and predict their path. A straight-in approach would give other pilots no chance to integrate them.",
    reference: "TC AIM RAC 4.5.8.2",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "An aircraft in flight without radio contact sees a steady red light from the control tower. This means",
    options: [
      "aerodrome unsafe; do not land.",
      "give way to other aircraft and continue circling.",
      "return for landing; a steady green light will follow.",
      "exercise extreme caution; land on the runway in use.",
    ],
    answer: 1,
    explain:
      "To an aircraft in flight, a steady red light means give way to other aircraft and continue circling. A series of red flashes means the aerodrome is unsafe, do not land. A series of green flashes means return for landing, and a steady green means cleared to land.",
    reference: "TC AIM RAC 4.4.7, Table 4.3",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "At night, a NORDO pilot in flight acknowledges a light signal from the tower by",
    options: [
      "rocking the wings distinctly.",
      "switching the navigation lights off and on twice.",
      "a single flash of the landing light.",
      "turning the anti-collision light off for a few seconds.",
    ],
    answer: 2,
    explain:
      "Light signals are acknowledged by a distinct rocking of the aircraft in flight by day, and by a single flash of a landing light at night. Rocking the wings is the daytime method, because it cannot be seen in the dark.",
    reference: "TC AIM RAC 4.4.7",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "A VFR flight plan or flight itinerary must be filed for a VFR flight, except where the flight",
    options: [
      "is conducted entirely in uncontrolled airspace.",
      "is conducted by day with a fully serviceable ELT on board.",
      "remains within 50 NM of the departure aerodrome.",
      "remains within 25 NM of the departure aerodrome.",
    ],
    answer: 3,
    explain:
      "CAR 602.73 requires a VFR flight plan or flight itinerary for every VFR flight except one conducted within 25 NM of the departure aerodrome. A flight plan is always required for flights between Canada and a foreign state.",
    reference: "CAR 602.73; TC AIM RAC 3.5.1",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "A pilot on a VFR flight plan with no SAR time specified must file an arrival report no later than",
    options: [
      "one hour after the last reported ETA.",
      "24 hours after the last reported ETA.",
      "30 minutes after landing, regardless of the ETA.",
      "the end of the day of the flight, local time.",
    ],
    answer: 0,
    explain:
      "For a flight plan with no SAR time, the arrival report must be filed as soon as practicable after landing and no later than one hour after the last reported ETA. The 24-hour limit is for a flight itinerary with no SAR time. Missing the deadline starts SAR action.",
    reference: "CAR 602.77; TC AIM RAC 3.11",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "A pilot files a VFR flight itinerary with a responsible person and specifies no SAR time. The arrival report must be made no later than",
    options: [
      "one hour after the last reported ETA.",
      "30 minutes after the last reported ETA.",
      "24 hours after the last reported ETA.",
      "12 hours after the estimated time of departure.",
    ],
    answer: 2,
    explain:
      "A flight itinerary with no SAR time must be closed no later than 24 hours after the last reported ETA, whether it was filed with ATS or a responsible person. The one-hour value applies to a flight plan. That difference in alerting time is why a flight plan gives faster SAR response.",
    reference: "CAR 602.77; TC AIM RAC 3.11",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "A pilot closes a VFR flight plan by radio with an FSS while still 10 minutes from the destination. As a result,",
    options: [
      "SAR alerting continues until the aircraft is reported on the ground by the FSS.",
      "all alerting service for that flight ends, since closing counts as the arrival report.",
      "the flight plan automatically converts into a flight itinerary with a 24-hour SAR time.",
      "alerting continues for one hour after the original ETA as a safety margin.",
    ],
    answer: 1,
    explain:
      "Closing a flight plan or itinerary before landing counts as filing the arrival report, so all alerting service for SAR notification ends at that moment. If anything goes wrong in those last 10 minutes, no one is waiting for you.",
    reference: "TC AIM RAC 3.11.2",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "An aeroplane on a VFR flight at night must carry enough fuel to fly to the destination aerodrome and then for",
    options: [
      "30 minutes at normal cruising speed.",
      "45 minutes at normal cruising speed.",
      "30 minutes at maximum endurance power.",
      "45 minutes at maximum endurance power, plus taxi fuel.",
    ],
    answer: 1,
    explain:
      "VFR aeroplanes need fuel to the destination plus 30 minutes at normal cruising speed by day, or 45 minutes at normal cruising speed at night. The reserve is calculated at normal cruise, not at a reduced endurance setting. Taxi, weather and foreseeable delays must also be allowed for.",
    reference: "CAR 602.88; TC AIM RAC 3.12.1",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "To carry passengers by day, a private pilot must have completed, within the previous six months,",
    options: [
      "three takeoffs and landings in any category of aircraft.",
      "five takeoffs and landings in the same category and class of aircraft.",
      "five takeoffs and landings, at least one of them at night.",
      "a flight review with an instructor covering takeoffs and landings.",
    ],
    answer: 1,
    explain:
      "To carry passengers, the PIC must have completed five takeoffs and five landings within the previous six months in the same category and class of aircraft. Carrying passengers at night requires five takeoffs and landings at night in that period. Three is the FAA figure, a common mix-up.",
    reference: "CAR 401.05(2); TC AIM LRA 1.12",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "Which of the following satisfies the 24-month recurrent training requirement for a private pilot?",
    options: [
      "Logging at least 5 hours of pilot-in-command flight time within the previous 24 months.",
      "Having a Category 3 medical certificate renewed within the previous 24 months.",
      "Completing five takeoffs and landings at night within the previous 24 months.",
      "Attending a Transport Canada aviation safety seminar within the previous 24 months.",
    ],
    answer: 3,
    explain:
      "Flight time alone does not satisfy the 24-month requirement. The listed recurrent-training options include a flight review, a TCCA safety seminar, a TCCA-approved program, the self-paced study program, a PPC or training program, completing requirements for a licence or rating, or writing a licence/rating exam. A medical renewal is not on the list.",
    reference: "CAR 401.05(2); TC AIM LRA 1.12",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "A private pilot who has not flown as PIC or co-pilot in the last five years can regain five-year recency by",
    options: [
      "completing a flight review with an instructor and passing the PSTAR exam within the previous 12 months.",
      "renewing the medical certificate and completing the Transport Canada self-paced study program.",
      "flying five takeoffs and landings solo before carrying passengers.",
      "rewriting the full PPL written exam and then completing a new PPL flight test with an examiner.",
    ],
    answer: 0,
    explain:
      "The five-year requirement is met either by having flown as PIC or co-pilot within five years, or by completing a flight review with an instructor and passing the PSTAR exam within the previous 12 months. The self-paced study program only counts toward the 24-month requirement.",
    reference: "CAR 401.05(1); TC AIM LRA 1.12",
  },
  {
    id: 36,
    system: SYSTEM,
    q: "For a private pilot licence holder aged 40 or older, the validity period of the medical certificate is",
    options: [
      "12 months.",
      "60 months.",
      "6 months.",
      "24 months.",
    ],
    answer: 3,
    explain:
      "For a PPL, the medical is valid for 60 months under age 40 and 24 months at age 40 or older. 12 and 6 months are commercial and ATPL values when exercising privileges for hire or reward.",
    reference: "CAR 404.04; TC AIM LRA 1.9, Table 1.8",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "A 45-year-old private pilot has a medical examination on March 10, 2026. To keep flying, the medical must be renewed before",
    options: [
      "March 10, 2028.",
      "April 1, 2028.",
      "March 1, 2028.",
      "April 1, 2031.",
    ],
    answer: 1,
    explain:
      "At 40 or older the PPL medical is valid 24 months, counted from the first day of the month following the examination. From March 10, 2026 it runs through March 31, 2028, so it must be renewed before April 1, 2028. The TC AIM example uses the same method (July 29, 2020 → renew before August 1, 2022). April 1, 2031 would be the under-40 value.",
    reference: "CAR 404.04; TC AIM LRA 1.9",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "A crew member may not act in that capacity within how many hours after consuming an alcoholic beverage?",
    options: [
      "8 hours.",
      "24 hours.",
      "12 hours.",
      "6 hours.",
    ],
    answer: 2,
    explain:
      "CAR 602.03 prohibits acting as a crew member within 12 hours after consuming an alcoholic beverage, while under its influence, or while using any drug that impairs faculties. '8 hours bottle to throttle' is the FAA rule. Twelve hours is a minimum, not a guarantee of being unimpaired.",
    reference: "CAR 602.03",
  },
  {
    id: 39,
    system: SYSTEM,
    q: "Two power-driven aeroplanes are converging at approximately the same altitude. The aeroplane that must give way is the one that",
    options: [
      "has the other aircraft on its right.",
      "has the other aircraft on its left.",
      "is at the lower altitude.",
      "is faster, since it can manoeuvre more easily.",
    ],
    answer: 0,
    explain:
      "When two aircraft converge at about the same altitude, the one that has the other on its right gives way. In other words, the aircraft on the right has the right-of-way. Altitude and speed do not change this, except for aircraft approaching to land.",
    reference: "CAR 602.19(2); TC AIM RAC 1.8",
  },
  {
    id: 40,
    system: SYSTEM,
    q: "A power-driven aeroplane converges with a glider at about the same altitude, with the glider on the aeroplane's left. Which aircraft gives way?",
    options: [
      "The glider, because the aeroplane is on its right.",
      "The aeroplane, because power-driven aircraft give way to gliders.",
      "Neither; both turn right as for a head-on approach.",
      "The glider, because it is less manoeuvrable at low airspeed.",
    ],
    answer: 1,
    explain:
      "The category rule overrides the 'aircraft on the right' rule. Power-driven heavier-than-air aircraft give way to airships, gliders and balloons. Airships give way to gliders and balloons, and gliders give way to balloons.",
    reference: "CAR 602.19(2)(a); TC AIM RAC 1.8",
  },
  {
    id: 41,
    system: SYSTEM,
    q: "A power-driven aeroplane sees an aircraft that is towing a glider. Under the right-of-way rules,",
    options: [
      "the towing aircraft gives way, since it is itself power-driven.",
      "the aircraft on the right has priority, as for any two power-driven aircraft.",
      "the aeroplane gives way to the aircraft seen to be towing.",
      "the glider is released and the normal glider rules then apply.",
    ],
    answer: 2,
    explain:
      "A power-driven aircraft must give way to an aircraft seen to be towing gliders or other objects, or carrying a slung load. Although the tug is power-driven, its manoeuvrability is limited by the tow. Tow planes also fly unusual departure tracks to keep the glider within gliding distance of the field.",
    reference: "CAR 602.19(2)(d); TC AIM RAC 1.8, 4.5.4",
  },
  {
    id: 42,
    system: SYSTEM,
    q: "Two aircraft are approaching each other head-on with a risk of collision. The rule is that",
    options: [
      "the aircraft at the higher altitude climbs and the other descends.",
      "the slower aircraft maintains course and the faster one turns.",
      "each aircraft alters its heading to the left.",
      "each aircraft alters its heading to the right.",
    ],
    answer: 3,
    explain:
      "When approaching head-on or nearly so with a risk of collision, each pilot alters heading to the right. Turning right is also the rule for an overtaking aircraft.",
    reference: "CAR 602.19(5); TC AIM RAC 1.8",
  },
  {
    id: 43,
    system: SYSTEM,
    q: "When one aeroplane is overtaking another,",
    options: [
      "the aircraft being overtaken has the right-of-way, and the overtaking aircraft alters heading to the right.",
      "the overtaking aircraft has the right-of-way, because it is the faster and more manoeuvrable of the two.",
      "the aircraft being overtaken alters heading to the right to let the faster aircraft pass.",
      "the overtaking aircraft keeps right-of-way and passes on the left, as it would in road traffic.",
    ],
    answer: 0,
    explain:
      "The aircraft being overtaken has the right-of-way. The overtaking aircraft, whether climbing, descending or level, gives way by altering heading to the right and keeps that responsibility until it is entirely past and clear.",
    reference: "CAR 602.19(6); TC AIM RAC 1.8",
  },
  {
    id: 44,
    system: SYSTEM,
    q: "Two aeroplanes are approaching an aerodrome to land. The right-of-way belongs to",
    options: [
      "the aircraft at the higher altitude, which is further into its descent.",
      "the aircraft at the lower altitude, which must not cut in front of one on final.",
      "whichever aircraft reports on the frequency first.",
      "the aircraft on the right, as for any two converging aircraft.",
    ],
    answer: 1,
    explain:
      "An aircraft approaching to land gives way to any aircraft at a lower altitude also approaching to land. However, the lower aircraft must not overtake or cut in front of a higher aircraft that is already in the final stages of its approach.",
    reference: "CAR 602.19(8)-(9); TC AIM RAC 1.8",
  },
  {
    id: 45,
    system: SYSTEM,
    q: "Except for takeoff, approach and landing, an aeroplane flying over a built-up area must be at least",
    options: [
      "500 ft above the highest obstacle within 500 ft horizontally.",
      "1 000 ft AGL, measured from the ground directly below the aircraft.",
      "1 000 ft above the highest obstacle within 2 000 ft horizontally.",
      "2 000 ft above the highest obstacle within 1 000 ft horizontally.",
    ],
    answer: 2,
    explain:
      "Over a built-up area or open-air assembly of persons, an aeroplane must be at least 1 000 ft above the highest obstacle within a horizontal distance of 2 000 ft. It must also be high enough to land without hazard to people or property if an emergency occurs. The 500 ft / 500 ft figures are the balloon rule.",
    reference: "CAR 602.14(2)(a); TC AIM RAC 5.4",
  },
  {
    id: 46,
    system: SYSTEM,
    q: "Over open, unpopulated terrain, the minimum distance rule for an aeroplane (other than for takeoff, approach or landing) is",
    options: [
      "500 ft AGL directly above the ground at all times.",
      "1 000 ft above the highest obstacle within 2 000 ft horizontally.",
      "no minimum, provided no persons are within 500 ft of the flight path.",
      "not less than 500 ft from any person, vessel, vehicle or structure.",
    ],
    answer: 3,
    explain:
      "Outside built-up areas, CAR 602.14(2)(b) requires a distance of at least 500 ft from any person, vessel, vehicle or structure. It is a distance measured in any direction, not a fixed height above the ground. The 1 000 ft / 2 000 ft rule is for built-up areas.",
    reference: "CAR 602.14(2)(b); TC AIM RAC 5.4",
  },
  {
    id: 47,
    system: SYSTEM,
    q: "Aerobatic manoeuvres are prohibited",
    options: [
      "below 2 000 ft AGL, or when flight visibility is less than 3 miles.",
      "below 3 000 ft AGL, or when flight visibility is less than 5 miles.",
      "below 1 000 ft AGL, or at any time with passengers on board.",
      "in Class E airspace and over any terrain above 2 000 ft ASL.",
    ],
    answer: 0,
    explain:
      "CAR 602.27 prohibits aerobatics over a built-up area or open-air assembly of persons, when flight visibility is less than 3 miles, below 2 000 ft AGL (without a special flight operations certificate), and in Class A, B or C airspace or Class D control zones without prior co-ordination with ATC.",
    reference: "CAR 602.27; TC AIM RAC 1.9",
  },
  {
    id: 48,
    system: SYSTEM,
    q: "In an unpressurized aeroplane cruising at 11 500 ft ASL for one hour, the oxygen requirement is that",
    options: [
      "every person on board uses supplemental oxygen for the whole time at that altitude.",
      "no oxygen is required for anyone, since the aircraft remains below 13 000 ft ASL throughout.",
      "each crew member uses supplemental oxygen for the part of the flight at that altitude beyond 30 minutes.",
      "only the passengers must use oxygen; crew members are exempt until above 13 000 ft ASL.",
    ],
    answer: 2,
    explain:
      "Between 10 000 and 13 000 ft ASL cabin altitude, each crew member must use oxygen for any part of the flight at those altitudes that exceeds 30 minutes. Above 13 000 ft ASL, every person on board must use oxygen for the whole time.",
    reference: "CAR 605.32",
  },
  {
    id: 49,
    system: SYSTEM,
    q: "A 121.5 MHz ELT may only be test-activated",
    options: [
      "during the first 5 minutes of any UTC hour, for no more than 5 seconds.",
      "during the last 5 minutes of any UTC hour, for no more than 30 seconds.",
      "at any time, provided the nearest FSS is informed beforehand.",
      "during the first 15 minutes of any local hour, for no more than 5 seconds.",
    ],
    answer: 0,
    explain:
      "A 121.5/243 MHz ELT may only be tested in the first 5 minutes of a UTC hour, for no more than 5 seconds. 406 MHz ELTs should be tested only with the manufacturer's self-test, because satellites detect an operational 406 MHz signal almost immediately.",
    reference: "TC AIM SAR 3.8.2",
  },
  {
    id: 50,
    system: SYSTEM,
    q: "Under the Transportation Safety Board Regulations, which of these occurrences is an accident?",
    options: [
      "A landing that damages only a propeller tip and one tire.",
      "An engine failure in flight with damage limited to the engine and its cowlings.",
      "A wing tip damaged during taxi, with no other damage or injury.",
      "A passenger seriously injured on board during turbulence.",
    ],
    answer: 3,
    explain:
      "An accident includes a person killed or seriously injured from being on board, structural damage that affects strength, performance or flight characteristics, or the aircraft going missing. Damage limited to propellers, wing tips, tires, brakes or small dents, or limited to the engine and its cowlings, is specifically excluded from the definition.",
    reference: "TC AIM GEN 3.3.1",
  },
  {
    id: 51,
    system: SYSTEM,
    q: "After an aviation occurrence, any person in control of evidence must",
    options: [
      "move the wreckage to a hangar immediately to protect it from weather.",
      "keep and preserve the evidence, recording it first if it must be disturbed for safety.",
      "collect all the aircraft and pilot records and send them to Transport Canada within 30 days.",
      "leave everything untouched, even if a person is still trapped in the aircraft.",
    ],
    answer: 1,
    explain:
      "Evidence must be kept and preserved unless the TSB provides otherwise. This never prevents action needed to protect people, property or the environment, but before doing so the person should record the evidence as well as possible and advise the Board.",
    reference: "TC AIM GEN 3.4",
  },
  {
    id: 52,
    system: SYSTEM,
    q: "For VFR over-the-top, the aircraft must remain at least",
    options: [
      "500 ft vertically from cloud, with flight visibility of at least 3 miles.",
      "2 000 ft vertically from cloud, with flight visibility of at least 3 miles.",
      "1 000 ft vertically from cloud, with flight visibility of at least 5 miles.",
      "1 000 ft vertically from cloud, with flight visibility of at least 3 miles.",
    ],
    answer: 2,
    explain:
      "VFR OTT is day only and cruise only. It requires 1 000 ft vertical distance from cloud, flight visibility of at least 5 miles at cruising altitude, and at least 5 000 ft between cloud layers if flying between layers. Destination weather must be forecast scattered or clear with 5 miles or more visibility.",
    reference: "CAR 602.116; TC AIM RAC 2.7.4",
  },
  {
    id: 53,
    system: SYSTEM,
    q: "For VFR over-the-top, if the destination has a TAF, it must forecast scattered cloud or clear and ground visibility of 5 miles or more for the period",
    options: [
      "from 1 hour before to 2 hours after the ETA.",
      "from 1 hour before to 3 hours after the ETA.",
      "from the time of departure to 1 hour after the ETA.",
      "of the entire TAF, regardless of the ETA.",
    ],
    answer: 0,
    explain:
      "With a TAF, the destination must be forecast scattered or clear, 5 miles or more ground visibility, and no precipitation, fog, thunderstorms or blowing snow from 1 hour before to 2 hours after the ETA. If only a GFA is available, the window extends to 3 hours after the ETA.",
    reference: "CAR 602.116; TC AIM RAC 2.7.4",
  },
  {
    id: 54,
    system: SYSTEM,
    q: "A private pilot who owns the aircraft takes friends on a sightseeing flight. Under CAR 401.28, the pilot may accept money from the passengers",
    options: [
      "as a fixed fee per seat that also pays for the pilot's time.",
      "only after logging at least 100 hours as pilot-in-command.",
      "to share only the costs of fuel, oil and fees charged against the aircraft for that flight.",
      "to cover any aircraft cost, including insurance and maintenance, divided equally.",
    ],
    answer: 2,
    explain:
      "A PPL holder may not fly for hire or reward. The exception for an owner or operator is narrow: the flight isn't for hire or reward, passengers are carried only incidentally, and money may come only from those passengers to share the costs of fuel, oil and fees charged against the aircraft for that flight (landing or parking fees, for example). Ownership costs like insurance and maintenance, or anything for the pilot's time, make it a paid flight.",
    reference: "CAR 401.28(2)",
  },
  {
    id: 55,
    system: SYSTEM,
    q: "Which document must be carried on board a privately operated Canadian aeroplane on every flight?",
    options: [
      "The aircraft's maintenance schedule.",
      "The certificate of registration.",
      "The pilot's logbook showing recent flight time.",
      "A copy of the latest weight and balance amendment from the AME.",
    ],
    answer: 1,
    explain:
      "The certificate of registration must be carried on board (CAR 202.26), along with the flight authority (C of A or special C of A), the journey log, and proof of liability insurance. The pilot also carries their licence and medical. The personal logbook and the maintenance schedule stay on the ground.",
    reference: "CAR 202.26, 605.03, 605.95, 606.02",
  },
  {
    id: 56,
    system: SYSTEM,
    q: "Before takeoff, a pilot-in-command carrying passengers must",
    options: [
      "give them a briefing only if the flight will leave the local area.",
      "give them a safety briefing, as required by CAR 602.89.",
      "brief them only on the location of the ELT and first-aid kit.",
      "have them read the placards, which replace a spoken briefing.",
    ],
    answer: 1,
    explain:
      "CAR 602.89 requires the PIC to ensure passengers are briefed before takeoff. The briefing covers items such as seat belts and when to fasten them, seat position and securing, emergency exits, smoking rules, emergency equipment and survival gear, and (where applicable) oxygen and flotation.",
    reference: "CAR 602.89",
  },
  {
    id: 57,
    system: SYSTEM,
    q: "Before taking off from an uncontrolled aerodrome inside an MF area, the pilot-in-command must",
    options: [
      "report departure intentions on the MF before moving onto the take-off surface.",
      "make sure, by radio on the MF and by looking, that there is no risk of collision with aircraft or vehicles.",
      "after takeoff, report leaving the circuit and keep listening on the MF until clear of the area.",
      "All of the above.",
    ],
    answer: 3,
    explain:
      "CAR 602.100 requires all three: report departure intentions before moving onto the take-off surface (and rebroadcast if delayed), confirm by radio and by visual observation that there is no risk of collision, and after takeoff report departing the circuit while maintaining a listening watch until clear of the MF area.",
    reference: "CAR 602.100; TC AIM RAC 4.5.7",
  },
  {
    id: 58,
    system: SYSTEM,
    q: "A private pilot had two beers at 2100. The pilot may act as a crew member at 0700 the next morning if",
    options: [
      "the pilot's blood alcohol is measured below 0.04%.",
      "the pilot feels completely sober after a full night's sleep.",
      "the flight is a short local flight without passengers.",
      "None of the above.",
    ],
    answer: 3,
    explain:
      "Ten hours is less than the 12-hour minimum in CAR 602.03, and none of the listed conditions changes that. The rule is a fixed time from the last drink; feeling sober, a low reading or a short flight are not exceptions. Even after 12 hours, the pilot must not fly while still under the influence.",
    reference: "CAR 602.03",
  },
];
