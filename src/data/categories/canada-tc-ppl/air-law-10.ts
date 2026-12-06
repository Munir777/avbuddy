import type { Question } from "../../../types";

const SYSTEM = "Air Law and Procedures";

// Canada TC PPL -- Air Law batch 10: the core rules asked a second way.
// Transport Canada often tests one fact from several angles (the reverse
// question, a scenario, a "which is NOT", a calculation), so these are
// deliberate re-framings of facts already in the bank, never copies.
// Facts as verified for earlier batches (CARs, TC AIM 2026-2).

export const CANADA_TC_PPL_AIR_LAW_10_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "By day, an aeroplane is in controlled airspace outside a control zone with a flight visibility of 2 miles. VFR flight is",
    options: [
      "permitted, provided the aircraft stays clear of cloud.",
      "permitted, but only below 1 000 ft AGL.",
      "not permitted.",
      "permitted if the pilot holds a night rating.",
    ],
    answer: 2,
    explain:
      "VFR in controlled airspace needs at least 3 miles flight visibility, 500 ft vertically and 1 mile horizontally from cloud. 2 miles is enough only in uncontrolled airspace below 1 000 ft AGL by day.",
    reference: "CAR 602.114; TC AIM RAC 2.7.3, Table 2.2",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "By day in uncontrolled airspace at 2 500 ft AGL, how far must an aeroplane flying VFR stay below cloud?",
    options: ["500 ft.", "1 000 ft.", "It need only stay clear of cloud.", "2 000 ft."],
    answer: 0,
    explain:
      "At or above 1 000 ft AGL in uncontrolled airspace: 1 mile flight visibility, 2 000 ft horizontally and 500 ft vertically from cloud. Below 1 000 ft AGL by day: 2 miles and clear of cloud.",
    reference: "CAR 602.115; TC AIM RAC 2.7.3, Table 2.2",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "In uncontrolled airspace by day below 1 000 ft AGL, which is NOT a VFR requirement for an aeroplane?",
    options: [
      "Flight visibility of at least 2 miles.",
      "Remaining clear of cloud.",
      "Staying 2 000 ft horizontally from cloud.",
      "None of the above; all three are required.",
    ],
    answer: 2,
    explain:
      "Below 1 000 ft AGL by day you need 2 miles visibility and must stay clear of cloud. The 2 000 ft horizontal (and 500 ft vertical) spacing applies at 1 000 ft AGL and above.",
    reference: "CAR 602.115; TC AIM RAC 2.7.3, Table 2.2",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Inside a control zone, the flight visibility is 4 miles but the reported ground visibility is 2 miles. A pilot wanting to take off VFR",
    options: [
      "may go, since the flight visibility is above 3 miles.",
      "can't take off VFR, but may ask ATC for special VFR.",
      "may take off if staying below 1 000 ft AGL.",
      "must file an IFR flight plan only.",
    ],
    answer: 1,
    explain:
      "In a control zone, when ground visibility is reported it must also be at least 3 miles for VFR. With 2 miles reported, the pilot can request special VFR (minimum 1 mile, ground visibility when reported).",
    reference: "CAR 602.114; CAR 602.117; TC AIM RAC 2.7.3",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A pilot asks for special VFR to leave a control zone by day. The reported ground visibility is 1/2 mile. ATC will",
    options: [
      "authorize it if the pilot agrees to stay clear of cloud.",
      "authorize it, because 1/2 mile is the aeroplane limit.",
      "authorize it if the reported ceiling is above 500 ft.",
      "None of the above; it can't be authorized for an aeroplane.",
    ],
    answer: 3,
    explain:
      "Special VFR for an aeroplane needs at least 1 mile visibility (ground visibility when reported). Helicopters have a lower limit (1/2 mile), but this question is about an aeroplane, so 1/2 mile is below the minimum.",
    reference: "CAR 602.117; TC AIM RAC 2.7.3, Table 2.3",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Which class of airspace requires a VFR pilot to obtain a clearance before entering?",
    options: ["Class C.", "Class D.", "Class E.", "Class G."],
    answer: 0,
    explain:
      "Class C needs an ATC clearance for VFR. Class D needs only two-way radio contact established before entry. Class E and G need neither for VFR.",
    reference: "CAR 601.08; CAR 601.09; TC AIM RAC 2.8.3–2.8.4",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "An airport with an elevation of 1 200 ft has a civil control zone with the normal ceiling. The top of the control zone is about",
    options: ["3 000 ft ASL.", "4 200 ft ASL.", "2 200 ft ASL.", "5 000 ft AGL."],
    answer: 1,
    explain:
      "Civil control zones normally extend to 3 000 ft above aerodrome elevation: 1 200 + 3 000 = 4 200 ft ASL. Check the chart, since some zones have different heights.",
    reference: "TC AIM RAC 2.7.3",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "An aeroplane is at 2 500 ft AGL, 8 NM from a controlled aerodrome inside its control zone. Without ATC authorization, its maximum indicated airspeed is",
    options: ["250 KIAS.", "200 KIAS.", "156 KIAS.", "There is no limit."],
    answer: 1,
    explain:
      "Below 3 000 ft AGL within 10 NM of a controlled aerodrome: 200 KIAS. Below 10 000 ft ASL elsewhere: 250 KIAS. Both apply unless ATC authorizes otherwise (or the aircraft's minimum safe speed is higher).",
    reference: "CAR 602.32; TC AIM RAC 2.5.2",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "In the southern domestic airspace, a VFR aircraft more than 3 000 ft AGL on a magnetic track of 095° should cruise at",
    options: ["6 500 ft ASL.", "8 000 ft ASL.", "7 500 ft ASL.", "6 000 ft ASL."],
    answer: 2,
    explain:
      "Tracks 000°–179° (easterly): odd thousands plus 500 ft (3 500, 5 500, 7 500…). Tracks 180°–359°: even thousands plus 500. Whole thousands are for IFR.",
    reference: "CAR 602.34; TC AIM RAC 2.3",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "A VFR pilot with no assigned code is cruising at 13 500 ft ASL. The transponder should be set to",
    options: ["1200.", "7000.", "7600.", "1400."],
    answer: 3,
    explain:
      "With no code assigned, VFR uses 1200 at or below 12 500 ft ASL and 1400 above 12 500 ft ASL. 7000 is the VFR code used in Europe, and 7600 means radio failure.",
    reference: "TC AIM COM 8",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "An aircraft at 120 kt ground speed is heading for an uncontrolled aerodrome in an MF area with a 5 NM radius. To report 5 minutes before entering, the pilot should call at least",
    options: [
      "5 NM from the aerodrome.",
      "10 NM from the aerodrome.",
      "15 NM from the aerodrome.",
      "25 NM from the aerodrome.",
    ],
    answer: 2,
    explain:
      "5 minutes at 120 kt = 10 NM before the MF area boundary. The boundary is 5 NM out, so call at least 15 NM from the aerodrome.",
    reference: "CAR 602.101; TC AIM RAC 4.5.7",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "The minimum age to be issued a private pilot licence (aeroplane) in Canada is",
    options: ["14.", "16.", "17.", "18."],
    answer: 2,
    explain:
      "A PPL applicant must be at least 17. A student pilot permit for aeroplanes can be issued at 14, so a student can solo well before the licence.",
    reference: "CAR 421.26 (Personnel Licensing Standards)",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "The minimum flight experience for a private pilot licence (aeroplane) is",
    options: [
      "35 hours, including 10 hours solo.",
      "45 hours, including 17 hours dual and 12 hours solo.",
      "60 hours, including 30 hours dual.",
      "35 hours.",
    ],
    answer: 1,
    explain:
      "The standard calls for at least 45 hours of flight time, including at least 17 hours of dual instruction and 12 hours solo, with cross-country time and a solo cross-country of at least 150 NM with two full-stop landings away from the departure point.",
    reference: "CAR 421.26 (Personnel Licensing Standards)",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "An aircraft in flight sees a flashing red light from the control tower. This means",
    options: [
      "airport unsafe, do not land.",
      "give way to other aircraft and continue circling.",
      "return for landing.",
      "cleared to land.",
    ],
    answer: 0,
    explain:
      "To aircraft in flight: steady green = cleared to land, flashing green = return for landing, steady red = give way and continue circling, flashing red = airport unsafe, do not land.",
    reference: "TC AIM RAC 4.4.7, Table 4.3",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A VFR flight will fly to a lake 40 NM from the departure aerodrome and return. Under the CARs, the pilot",
    options: [
      "needs no flight plan or itinerary because the flight returns to its departure point.",
      "must file a VFR flight plan or flight itinerary.",
      "must file only if carrying passengers.",
      "must file an IFR flight plan.",
    ],
    answer: 1,
    explain:
      "A flight plan or flight itinerary is required unless the flight stays within 25 NM of the departure aerodrome. Returning to the same aerodrome doesn't change that.",
    reference: "CAR 602.73; TC AIM RAC 3.5.1",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A pilot leaves a VFR flight itinerary with a friend, with an ETA of 1400 and no SAR time stated. A search would normally be started",
    options: [
      "at 1500 the same day.",
      "at 1430 the same day.",
      "no earlier than 1400 the next day.",
      "only once the friend calls the police.",
    ],
    answer: 2,
    explain:
      "With a flight itinerary and no SAR time, the responsible person notifies ATS if no arrival report is received within 24 hours of the last reported ETA. A flight plan without a SAR time triggers action after 1 hour.",
    reference: "CAR 602.77; TC AIM RAC 3.11",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "A pilot plans a 2-hour VFR flight by day in an aeroplane burning 9 US gal/h. Ignoring taxi and climb, the minimum fuel is",
    options: ["18 US gal.", "22.5 US gal.", "24.75 US gal.", "27 US gal."],
    answer: 1,
    explain:
      "Day VFR reserve: 30 minutes at normal cruise. 2.5 h × 9 = 22.5 US gal. At night the reserve is 45 minutes: 2.75 × 9 = 24.75 US gal.",
    reference: "CAR 602.88; TC AIM RAC 3.12.1",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "A private pilot last landed an aeroplane seven months ago. To carry passengers by day, the pilot must first",
    options: [
      "complete a flight test with a TC examiner.",
      "do five takeoffs and landings.",
      "attend a TC safety seminar, with no flying needed.",
      "do nothing, since the licence remains valid.",
    ],
    answer: 1,
    explain:
      "To carry passengers, a pilot needs five takeoffs and landings in the same category and class within the previous six months (at night for night passenger flights). This is separate from the five-year and two-year recency rules.",
    reference: "CAR 401.05(2); TC AIM LRA 1.12",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A 32-year-old private pilot has a medical examination. The medical certificate is valid for",
    options: ["12 months.", "24 months.", "36 months.", "60 months."],
    answer: 3,
    explain:
      "For a PPL (Category 3), the validity is 60 months for holders under 40 and 24 months at 40 and over. It runs to the first day of the month after the period ends.",
    reference: "CAR 404.04; TC AIM LRA 1.9",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "A pilot flying an aeroplane sees another power-driven aeroplane converging from the LEFT at the same altitude. The pilot should normally",
    options: [
      "give way by turning left, toward the other aircraft's tail.",
      "climb immediately to pass above the other aircraft.",
      "hold heading and speed, but stay alert.",
      "turn right, toward the other aircraft, to keep it in sight.",
    ],
    answer: 2,
    explain:
      "The aircraft with the other on its right must give way, so here the other pilot gives way. The right-of-way aircraft holds heading and speed but must still take action to avoid a collision if needed.",
    reference: "CAR 602.19; TC AIM RAC 1.8",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Transponder code 7500 is used to indicate",
    options: [
      "radio communication failure.",
      "an emergency.",
      "unlawful interference (hijacking).",
      "VFR flight above 12 500 ft.",
    ],
    answer: 2,
    explain:
      "7500 = unlawful interference, 7600 = communication failure, 7700 = emergency. Avoid passing through these codes accidentally when changing codes.",
    reference: "TC AIM COM 8; RAC 1.9",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Flying over a town, the highest obstacle within 2 000 ft of the aircraft is a 300 ft tower on ground at 800 ft ASL. The lowest altitude permitted is",
    options: ["1 800 ft ASL.", "2 100 ft ASL.", "1 300 ft ASL.", "1 100 ft ASL."],
    answer: 1,
    explain:
      "Over a built-up area: 1 000 ft above the highest obstacle within 2 000 ft horizontally. Obstacle top = 800 + 300 = 1 100 ft ASL, so the minimum is 2 100 ft ASL.",
    reference: "CAR 602.14(2)(a)",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "A pilot wants to practise a loop over open country. Which condition makes it ILLEGAL?",
    options: [
      "Flying at 3 500 ft AGL.",
      "Having 5 miles flight visibility.",
      "Being outside controlled airspace.",
      "Flight visibility of 2 miles.",
    ],
    answer: 3,
    explain:
      "Aerobatics are prohibited when flight visibility is less than 3 miles, below 2 000 ft AGL, over built-up areas or open-air assemblies, and in controlled airspace without authorization.",
    reference: "CAR 602.27",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "An unpressurized aeroplane climbs to 12 000 ft ASL for 20 minutes, then descends. Supplemental oxygen for the crew is",
    options: [
      "required for the whole 20 minutes above 10 000 ft.",
      "not required.",
      "required for the passengers only, not the crew.",
      "required for everyone on board above 8 000 ft.",
    ],
    answer: 1,
    explain:
      "Between 10 000 and 13 000 ft ASL, crew need oxygen for any time beyond 30 minutes. Above 13 000 ft it's needed for the whole time. Physiologically, hypoxia can still affect you; the rule is a minimum.",
    reference: "CAR 605.32",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "A pilot wants to test a 121.5 MHz ELT at 1430 local time (UTC−5). The test may be done",
    options: [
      "between 1400 and 1405 local only.",
      "at any time, if the test lasts less than a minute.",
      "only between 1430 and 1435 local.",
      "only with a flight information centre's approval.",
    ],
    answer: 0,
    explain:
      "ELT tests are allowed in the first 5 minutes of a UTC hour, for no more than 5 seconds. With a whole-hour time zone (UTC−5), that's 1400–1405 local; 1430 is outside the window.",
    reference: "TC AIM SAR 3.8.2",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "An aerodrome's elevation is 650 ft and no circuit height is published. A pilot wanting to overfly the field to check the windsock should cross at about",
    options: ["1 650 ft ASL.", "2 150 ft ASL.", "1 150 ft ASL.", "3 650 ft ASL."],
    answer: 1,
    explain:
      "Circuit height is 1 000 ft above aerodrome elevation (1 650 ft ASL). Overfly 500 ft above the highest circuit height: 2 150 ft ASL.",
    reference: "TC AIM RAC 4.5.2",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "Without permission, an aircraft may fly near a forest fire",
    options: [
      "within 5 NM, below 3 000 ft AGL.",
      "beyond 5 NM or at 3 000 ft AGL or higher.",
      "within 1 NM, if no water bombers are working the fire.",
      "only above 10 000 ft ASL, whatever the distance.",
    ],
    answer: 1,
    explain:
      "CAR 601.15 prohibits flight within 5 NM of a forest fire area below 3 000 ft AGL without authorization, so firefighting aircraft have the airspace to themselves. Outside 5 NM, or at or above 3 000 ft AGL, is permitted.",
    reference: "CAR 601.15; TC AIM RAC 2.9.2",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "A pilot plans to fly over an outdoor concert in a rural field. The minimum altitude rule that applies is",
    options: [
      "500 ft above the crowd.",
      "the same as over open terrain.",
      "1 000 ft above the highest obstacle within 2 000 ft horizontally, as for a built-up area.",
      "2 000 ft AGL.",
    ],
    answer: 2,
    explain:
      "Over a built-up area or an open-air assembly of persons, the minimum is 1 000 ft above the highest obstacle within a horizontal radius of 2 000 ft (except for takeoff, approach and landing), and high enough to land safely if the engine fails.",
    reference: "CAR 602.14(2)(a)",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "A Mode C transponder reports the aircraft's altitude",
    options: [
      "corrected to the local altimeter setting.",
      "based on 29.92 in Hg (pressure altitude); ATC's equipment applies the local setting.",
      "in metres.",
      "only when the IDENT button is pressed.",
    ],
    answer: 1,
    explain:
      "The encoding altimeter always sends pressure altitude, whatever is set in the altimeter window. ATC's system corrects it for the local altimeter setting, so a wrong setting in the cockpit shows up as a mismatch when ATC checks your Mode C.",
    reference: "TC AIM COM 8; TP 12880 Air Law: transponders",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "The minimum age for a student pilot permit (aeroplane) is",
    options: ["14.", "16.", "17.", "There is no minimum age."],
    answer: 0,
    explain:
      "A student pilot permit for aeroplanes can be issued from age 14 (with a Category 3 medical), allowing solo flight under an instructor's supervision. The PPL itself requires age 17.",
    reference: "CAR 421.19 (Personnel Licensing Standards)",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "A pilot drinks a glass of wine at 1900. The earliest the pilot may legally act as a crew member is",
    options: ["2300 the same day.", "0300 the next day.", "0700 the next day.", "1900 the next day."],
    answer: 2,
    explain:
      "CAR 602.03 prohibits acting as a crew member within 12 hours after drinking alcohol: 1900 + 12 h = 0700. The TC AIM recommends waiting longer (at least 24 hours) because effects can last well beyond.",
    reference: "CAR 602.03",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "A defence VFR flight in the ADIZ expects to be 7 minutes late at its estimated ADIZ penetration point. The pilot must",
    options: [
      "do nothing; up to 10 minutes is allowed.",
      "report a revised estimate to ATS.",
      "land at the nearest aerodrome.",
      "squawk 7600.",
    ],
    answer: 1,
    explain:
      "A DVFR flight must report a revised estimate if it will be more than 5 minutes early or late, or more than 20 NM off the estimated penetration point.",
    reference: "CAR 602.145(5); TC AIM RAC 3.8",
  },
];
