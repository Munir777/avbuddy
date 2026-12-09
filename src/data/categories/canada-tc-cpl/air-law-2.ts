import type { Question } from "../../../types";

const SYSTEM = "Air Law and Procedures";

// Canada TC CPL -- Air Law batch 2. Current flight crew fatigue rules for
// 703/704/705 (CAR Part VII Division III, 700.27/700.29), the aerial work
// limits that stayed in Subpart 2 (702), medical validity for commercial
// pilots, recency, forest fire restrictions, minimum altitudes and
// interception signals.
// Sources: CARs (Justice Laws, current 2026), TC AIM 2026-2 (LRA 1.12,
// Table 1.8, RAC 2.9, SAR 4 Schedule II).

export const CANADA_TC_CPL_AIR_LAW_2_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Under the current Part VII fatigue rules (Division III), a flight crew member's flight time must not exceed",
    options: [
      "1 200 hours in any 365 consecutive days.",
      "900 hours in any 12 calendar months.",
      "1 500 hours in any 365 consecutive days.",
      "1 000 hours in any 365 consecutive days.",
    ],
    answer: 3,
    explain:
      "CAR 700.27(1): 112 h in any 28 consecutive days, 300 h in any 90, 1 000 h in any 365, and 8 h in any 24 consecutive hours for single-pilot operations. 1 200 h/365 days is the older figure, still used for aerial work under Subpart 2.",
    reference: "CAR 700.27(1)",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Under CAR 700.27, the flight time limit for any 28 consecutive days is",
    options: ["100 hours.", "112 hours.", "120 hours.", "128 hours."],
    answer: 1,
    explain: "112 hours in any 28 consecutive days, 300 in 90 and 1 000 in 365 (700.27).",
    reference: "CAR 700.27(1)(a)",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "In a single-pilot operation under the Division III fatigue rules, flight time must not exceed",
    options: [
      "10 hours in any 24 consecutive hours.",
      "12 hours in any 24 consecutive hours.",
      "8 hours in any 24 consecutive hours.",
      "8 hours per calendar day only for IFR.",
    ],
    answer: 2,
    explain: "CAR 700.27(1)(d): 8 hours in any 24 consecutive hours for single-pilot operations.",
    reference: "CAR 700.27(1)(d)",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Which operators are NOT covered by the Part VII Division III flight crew fatigue rules?",
    options: [
      "Air taxi operators (Subpart 703) flying single-engine aircraft.",
      "Commuter operators (Subpart 704).",
      "Aerial work operators (Subpart 702).",
      "Airline operators (Subpart 705).",
    ],
    answer: 2,
    explain:
      "Division III does not apply to Subpart 2 (aerial work) operators and their crews, or to medical evacuation flights (Division IV). Aerial work keeps its own limits in Subpart 702 Division X.",
    reference: "CAR 700.19(1)",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Under Subpart 702 (aerial work), the maximum flight time in any 365 consecutive days is",
    options: ["1 000 hours.", "1 100 hours.", "1 200 hours.", "1 400 hours."],
    answer: 2,
    explain:
      "Aerial work keeps the older limits: 1 200 h in 365 days, 300 h in 90, 120 h in 30 (100 h if on call), 60 h in 7, and 8 h in 24 for single-pilot IFR.",
    reference: "CAR 702 Division X (Maximum Flight Time)",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "An aerial work pilot NOT on call may fly at most how many hours in any 30 consecutive days?",
    options: ["100 hours.", "112 hours.", "120 hours.", "150 hours."],
    answer: 2,
    explain: "Subpart 702: 120 hours in any 30 consecutive days, or 100 hours for a flight crew member on call.",
    reference: "CAR 702 Division X (Maximum Flight Time)",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Under Subpart 702, an aerial work pilot's flight time in any 7 consecutive days must not exceed",
    options: ["40 hours.", "50 hours.", "60 hours.", "70 hours."],
    answer: 2,
    explain: "60 hours in any 7 consecutive days for aerial work.",
    reference: "CAR 702 Division X (Maximum Flight Time)",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Under the Division III fatigue rules, a crew member's total hours of work must not exceed",
    options: [
      "2 000 hours in any 365 consecutive days.",
      "2 200 hours in any 365 consecutive days.",
      "1 800 hours in any 365 consecutive days.",
      "2 500 hours in any 365 consecutive days.",
    ],
    answer: 1,
    explain:
      "CAR 700.29: 2 200 h in 365 days and 192 h in 28 days. The 7-day limit is 60 h with the required time free from duty (1 day in 168 h and 4 days in 672 h); a different time-off pattern allows 70 h.",
    reference: "CAR 700.29",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "The hours-of-work limit in any 28 consecutive days under CAR 700.29 is",
    options: ["112 hours.", "160 hours.", "192 hours.", "210 hours."],
    answer: 2,
    explain: "192 hours of work in any 28 consecutive days. Don't confuse it with the 112-hour flight time limit (700.27).",
    reference: "CAR 700.29",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "A commercial pilot aged 35 is flying for hire. The medical certificate is valid for",
    options: ["6 months.", "12 months.", "24 months.", "60 months."],
    answer: 1,
    explain:
      "For a CPL holder acting as a flight crew member for hire or reward, the medical is valid 12 months. It drops to 6 months at 40 or older in single-pilot operations with passengers on board, or at 60 or older.",
    reference: "TC AIM LRA, Table 1.8 and Note",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A 44-year-old commercial pilot flies single-pilot air taxi with passengers. The medical certificate is valid for",
    options: ["6 months.", "12 months.", "24 months.", "It never expires."],
    answer: 0,
    explain:
      "Normally 12 months for commercial flying, but reduced to 6 months when the holder is 40 or older and in a single-pilot operation with passengers on board (or 60 or older).",
    reference: "TC AIM LRA, Table 1.8 Note",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A commercial pilot's Category 1 medical has expired for commercial purposes. The pilot may still exercise",
    options: [
      "nothing at all until the medical is renewed.",
      "CPL privileges for a further 90-day grace period.",
      "CPL privileges, provided no passengers are carried.",
      "PPL privileges, until the PPL validity period ends.",
    ],
    answer: 3,
    explain:
      "A CPL or ATPL holder may exercise PPL privileges until the end of the PPL validity period (60 months under 40, 24 months at 40 or older), counted from the same medical examination.",
    reference: "TC AIM LRA, Table 1.8 Note",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "To meet the five-year recency requirement, a pilot must have flown as PIC or co-pilot within the previous five years, or",
    options: [
      "attended a Transport Canada safety seminar within that period.",
      "logged 5 takeoffs and 5 landings in the last 6 months.",
      "done a flight review and passed the PSTAR in the last 12 months.",
      "renewed the medical certificate with a CAME.",
    ],
    answer: 2,
    explain:
      "Five-year recency: flown as PIC or co-pilot in the previous 5 years, OR a flight review with an instructor plus passing the PSTAR within the previous 12 months. A seminar only counts toward the 24-month recurrent training.",
    reference: "CAR 401.05; TC AIM LRA 1.12",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Which of these does NOT satisfy the 24-month recurrent training requirement?",
    options: [
      "A logbook showing 50 hours flown in the past year.",
      "A flight review with a flight instructor.",
      "A Transport Canada safety seminar.",
      "Writing the Transport Canada exam for a licence or rating.",
    ],
    answer: 0,
    explain:
      "Flight time alone doesn't count. The seven options are: flight review, TCCA safety seminar, TCCA-approved recurrent program, self-paced study program, a Part IV/VI/VII training program or PPC, completing requirements for a licence/permit/rating, or writing a written exam.",
    reference: "CAR 401.05; TC AIM LRA 1.12",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "To carry passengers by day, a pilot must have completed within the previous six months",
    options: [
      "3 takeoffs and 3 landings in any category of aircraft.",
      "a flight review with an instructor, and no takeoffs or landings.",
      "10 hours as pilot-in-command in the same class.",
      "5 takeoffs and 5 landings in the same category and class.",
    ],
    answer: 3,
    explain:
      "Six-month recency for passengers (401.05): 5 takeoffs and 5 landings in the same category and class. For passengers at night, the 5 takeoffs and 5 landings must have been at night.",
    reference: "CAR 401.05(2)",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Unless authorized, no person may fly an aircraft below 3 000 ft AGL within what distance of the limits of a forest fire area?",
    options: ["3 NM.", "5 NM.", "10 NM.", "25 NM."],
    answer: 1,
    explain: "CAR 601.15: below 3 000 ft AGL within 5 NM of a forest fire area, or the airspace described in a NOTAM, is restricted.",
    reference: "CAR 601.15; TC AIM RAC 2.9.2",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Over a built-up area, except for takeoff and landing, an aeroplane must be flown at least",
    options: [
      "1 000 ft above the highest obstacle within 2 000 ft.",
      "500 ft above the highest obstacle within 500 ft.",
      "2 000 ft AGL, whatever the height of obstacles nearby.",
      "1 000 ft AGL measured directly below the aircraft.",
    ],
    answer: 0,
    explain:
      "CAR 602.14(2)(a): 1 000 ft above the highest obstacle within a horizontal distance of 2 000 ft. Elsewhere, 500 ft from any person, vessel, vehicle or structure.",
    reference: "CAR 602.14",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Away from built-up areas, an aeroplane must stay at least what distance from any person, vessel, vehicle or structure?",
    options: ["300 ft.", "500 ft.", "1 000 ft.", "2 000 ft."],
    answer: 1,
    explain: "CAR 602.14(2)(b): 500 ft, except for takeoff, landing, or flight permitted by 602.15.",
    reference: "CAR 602.14(2)(b)",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "By day, an intercepting aircraft rocks its wings in front of you, then makes a slow level turn. This means",
    options: [
      "you may proceed.",
      "land at this aerodrome.",
      "you are entering restricted airspace; turn back now.",
      "you have been intercepted; follow me.",
    ],
    answer: 3,
    explain:
      "Series 1: \"You have been intercepted. Follow me.\" Respond by rocking your wings and following. An abrupt climbing breakaway of 90° or more means \"You may proceed.\"",
    reference: "CAR 602.144; TC AIM SAR 4, Schedule II, Table 4.1(a)",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "An intercepting aircraft makes an abrupt climbing turn of 90° or more away from you, without crossing your flight path. This means",
    options: ["follow me.", "you may proceed.", "land immediately.", "change to 121.5 MHz."],
    answer: 1,
    explain: "Series 2: breakaway = \"You may proceed.\" Acknowledge by rocking your wings (aeroplanes).",
    reference: "TC AIM SAR 4, Schedule II, Table 4.1(a)",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "By day, an intercepting aircraft circles the aerodrome, lowers its landing gear and overflies the runway in the landing direction. You should",
    options: [
      "climb away and contact the nearest ATC unit.",
      "rock your wings and continue on your original course.",
      "lower the gear, follow, and land if the runway is safe.",
      "squawk 7600 and continue to your destination.",
    ],
    answer: 2,
    explain:
      "Series 3 means \"Land at this aerodrome.\" Respond by lowering the gear, following, and landing if, after overflying the runway, landing seems safe. At night, also show steady landing lights.",
    reference: "TC AIM SAR 4, Schedule II, Table 4.1(a)",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Wake vortices from a preceding aircraft are strongest when it is",
    options: [
      "light, fast and with flaps down.",
      "light and climbing steeply.",
      "heavy, fast and with gear and flaps fully down.",
      "heavy, slow and in a clean configuration.",
    ],
    answer: 3,
    explain:
      "Vortex strength depends mainly on weight, then speed and configuration. The strongest vortices come from a heavy, clean, slow aircraft.",
    reference: "TC AIM AIR 2.9",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Which wind condition is most likely to leave the upwind vortex of a landing heavy aircraft sitting in the touchdown zone?",
    options: [
      "A light crosswind of about 3 to 7 kt.",
      "A strong crosswind of 20 kt or more, across the runway.",
      "A strong direct headwind.",
      "Gusty winds over 25 kt.",
    ],
    answer: 0,
    explain:
      "Vortices spread at about 5 kt. A light crosswind of 3–7 kt can cancel the upwind vortex's lateral movement and hold it over the runway. A light tailwind can push the vortices forward into the touchdown zone.",
    reference: "TC AIM AIR 2.9",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Vortex cores can produce roll rates of up to about",
    options: ["20° per second.", "40° per second.", "80° per second.", "150° per second."],
    answer: 2,
    explain:
      "About 80°/s, twice the roll capability of some light aircraft, with downdrafts around 1 500 ft/min, more than many aircraft can out-climb.",
    reference: "TC AIM AIR 2.9",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Low-level wind shear is most hazardous",
    options: [
      "at cruise levels above FL 180 near jet streams.",
      "only in winter, when strong low-level inversions form overnight.",
      "only over water, where surface friction is low.",
      "within about 1 000 ft AGL, on approach and takeoff.",
    ],
    answer: 3,
    explain:
      "Within about 1 000 ft AGL there is little height or airspeed margin to recover from a sudden loss of performance. Heed wind shear PIREPs: they may be the only warning.",
    reference: "TC AIM AIR 2.8",
  },
];
