import type { Question } from "../../../types";

const SYSTEM = "Air Law and Procedures";

// Canada TC PPL -- Air Law batch 8: aerodromes (declared distances, closed
// and unserviceable markings, airside signs, wind indicators, lighting, stop
// bars), communications (121.5, ATIS, radiotelephony), SAR ground-to-air
// signals, CAR 401.28 reimbursement. Original questions; facts from the
// TC AIM 2026-2 (AGA, COM, RAC, SAR) and the CARs.

export const CANADA_TC_PPL_AIR_LAW_8_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "The accelerate-stop distance available (ASDA) is",
    options: [
      "the take-off run available plus any clearway.",
      "the take-off run available plus any stopway.",
      "the landing distance available plus any stopway.",
      "the full runway length, including displaced thresholds.",
    ],
    answer: 1,
    explain:
      "ASDA = TORA + stopway (if provided): the distance available to accelerate and then stop after a rejected takeoff. TORA + clearway is the take-off distance available (TODA), which covers the initial climb over the clearway.",
    reference: "TC AIM AGA 3.10",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "A clearway at the end of a runway is",
    options: [
      "a paved area where an aeroplane can stop after a rejected takeoff.",
      "a taxiway kept clear of snow for emergency vehicles.",
      "an area over which an aircraft may make part of its initial climb.",
      "the part of the runway behind a displaced threshold.",
    ],
    answer: 2,
    explain:
      "A clearway is a defined area over land or water, controlled by the aerodrome operator, over which an aircraft can make part of its initial climb. It is added to TORA to give TODA. A stopway is the area for stopping after a rejected takeoff.",
    reference: "TC AIM AGA 3.8; AGA 3.10",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "A paved stopway is lit with",
    options: [
      "blue edge lights along both sides.",
      "green end lights.",
      "white edge lights, the same as the runway.",
      "red edge and end lights.",
    ],
    answer: 3,
    explain:
      "A stopway is lit with red edge and end lights in the take-off direction, and a paved stopway longer than 60 m is marked with yellow chevrons. Its length counts in the ASDA but not in the landing distance.",
    reference: "TC AIM AGA 3.8",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "A closed taxiway is marked with",
    options: [
      "yellow Xs at each end of the closed part.",
      "white Xs spaced no more than 300 m apart.",
      "red flags placed along both of its edges.",
      "orange cones across the entrance only.",
    ],
    answer: 0,
    explain:
      "Closed taxiways get yellow Xs at each end of the closed part. Closed runways get white Xs spaced no more than 300 m apart. Red flags mark small unserviceable areas that aircraft can safely taxi around.",
    reference: "TC AIM AGA 5.6",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A lighted 'X' placed within 75 m of a runway threshold indicates",
    options: [
      "a displaced threshold.",
      "a temporary full-length closure of the runway.",
      "that only the first 75 m of the runway is closed.",
      "that the runway is for helicopters only.",
    ],
    answer: 1,
    explain:
      "A lighted X near the threshold marks a temporary closure of the whole runway. It's used because painted Xs may not be practical for a short-term closure, and it can be seen at night.",
    reference: "TC AIM AGA 5.6",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "On the movement area (other than runways and taxiways), red flags are used to mark an unserviceable area that",
    options: [
      "must be avoided by at least 500 ft laterally.",
      "is expected to stay closed for more than 30 days.",
      "can be bypassed safely.",
      "None of the above.",
    ],
    answer: 2,
    explain:
      "Unserviceable areas are outlined by marker boards, cones or red flags. Red flags are used where the area is small enough to be bypassed without affecting safety.",
    reference: "TC AIM AGA 5.7",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Mandatory instruction signs at an aerodrome have",
    options: [
      "black letters on a yellow background.",
      "yellow letters on a black background.",
      "white letters on a red background.",
      "white letters on green.",
    ],
    answer: 2,
    explain:
      "Mandatory instruction signs (runway designations, holding positions, NO-ENTRY) are white on red. Information signs use black and yellow: a location sign is yellow on black, and direction, destination and exit signs are black on yellow.",
    reference: "TC AIM AGA 5.8",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A taxiway location sign",
    options: [
      "has yellow characters on a black background and never contains arrows.",
      "has black characters on a yellow background and always contains arrows.",
      "is white on red and marks a holding position.",
      "is only installed at uncontrolled aerodromes.",
    ],
    answer: 0,
    explain:
      "A location sign tells you which taxiway you're on or entering: yellow on black, never with arrows. Direction signs (black on yellow) always carry arrows pointing toward the intersecting taxiways.",
    reference: "TC AIM AGA 5.8.2",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "At an intersection, the location sign is in the centre. Direction signs for taxiways that turn off to the left are",
    options: [
      "always placed on the right-hand side of the taxiway.",
      "placed to the left of the location sign.",
      "placed after the intersection.",
      "omitted unless the turn is more than 90°.",
    ],
    answer: 1,
    explain:
      "The location sign is the datum: left-turn direction signs are on its left and right-turn signs on its right, each with an arrow showing the approximate angle. The array is normally on the left side of the taxiway, before the intersection.",
    reference: "TC AIM AGA 5.8.2",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "At an uncontrolled aerodrome, a pilot taxiing toward the runway reaches a red sign with white runway numbers. The pilot must",
    options: [
      "stop only if a vehicle is on the runway.",
      "continue onto the runway after broadcasting on the MF or ATF.",
      "hold there until sure there is no conflicting air traffic.",
      "obtain a clearance from the nearest FSS before proceeding.",
    ],
    answer: 2,
    explain:
      "At controlled aerodromes a mandatory instruction sign means you need an ATC clearance to proceed. At uncontrolled aerodromes you must hold there until you have made sure there is no traffic conflict.",
    reference: "TC AIM AGA 5.8.3",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "At night, a fibre-optic airside sign shows red characters. It is",
    options: [
      "a location sign.",
      "a runway exit sign.",
      "a destination sign.",
      "a mandatory sign.",
    ],
    answer: 3,
    explain:
      "On fibre-optic signs, only the characters light up: red for mandatory instruction signs, yellow for location signs, and white for all other information signs.",
    reference: "TC AIM AGA 5.8.4",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "At an airport in the area of compass unreliability, the runway designation sign shows",
    options: [
      "the magnetic heading rounded to the nearest 10°.",
      "its exact true azimuth, as three digits.",
      "the grid heading followed by the letter 'G'.",
      "the taxiway letter only.",
    ],
    answer: 1,
    explain:
      "Where the compass is unreliable, runways are oriented on true and the sign shows the exact true azimuth as a three-digit number (for example 027) instead of the usual two-digit magnetic designator.",
    reference: "TC AIM AGA 5.8.3",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "At a certified airport, the standard wind direction indicator hangs about 30° below horizontal. The wind speed is about",
    options: ["15 kt.", "10 kt.", "2 kt.", "6 kt."],
    answer: 3,
    explain:
      "A dry standard wind indicator flies horizontal at 15 kt or more, about 5° below horizontal at 10 kt, and about 30° below at 6 kt. At aerodromes that aren't certified airports, non-standard indicators may react differently.",
    reference: "TC AIM AGA 5.9",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Under CAR 301.07, an area of land used as an aerodrome at night must have",
    options: [
      "fixed white runway lights and fixed red lights on hazards.",
      "flashing white runway lights and blue taxiway edge lights.",
      "an approach lighting system and a rotating aerodrome beacon.",
      "green threshold lights at each end of the runway only.",
    ],
    answer: 0,
    explain:
      "The minimum is fixed (steady) white lights to mark the runway and fixed red lights to mark unserviceable areas. Retroreflective markers may replace runway lights at some aerodromes if alignment lights are installed, but not at certified sites.",
    reference: "TC AIM AGA 7.3",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "On some runways, the runway edge lights near the far end show yellow. This indicates",
    options: [
      "a closed section of runway beyond that point.",
      "the beginning of the paved stopway area.",
      "the last 600 m or third of the runway.",
      "a runway intersection.",
    ],
    answer: 2,
    explain:
      "Runway edge lights are white. On some runways, the last 600 m or the last third of the runway (whichever is shorter) shows yellow, warning that the end is near.",
    reference: "TC AIM AGA 7.8.1",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Runway threshold and runway end lights show",
    options: [
      "green toward the approach and red toward the take-off direction.",
      "red toward the approach and green toward the take-off direction.",
      "white in both directions.",
      "yellow toward the approach and red toward the take-off direction.",
    ],
    answer: 0,
    explain:
      "The threshold lights show green to aircraft on approach. Runway end lights show red to an aircraft rolling toward the end of the runway in the take-off direction.",
    reference: "TC AIM AGA 7.8.2",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "On a runway with centreline lighting, rolling toward the end of the runway, the centreline lights turn all red",
    options: [
      "for the last 900 m.",
      "for the last 300 m.",
      "for the last 1 000 ft.",
      "only at the very end of the runway.",
    ],
    answer: 1,
    explain:
      "Centreline lights are white until 900 m from the end, alternate red and white from 900 m to 300 m, and all red for the last 300 m. They're provided on CAT II and CAT III runways.",
    reference: "TC AIM AGA 7.8.4",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Taxiway edge lights are",
    options: [
      "green.",
      "yellow.",
      "blue.",
      "white.",
    ],
    answer: 2,
    explain:
      "Taxiway edge lights are blue (spaced at most 60 m). Taxiway centreline lights are green. Two yellow lights mark the corners where an apron meets a taxiway.",
    reference: "TC AIM AGA 7.10",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Leaving the runway on an exit taxiway with centreline lights, the lights alternate green and yellow until",
    options: [
      "the aircraft stops.",
      "the next taxiway intersection is reached.",
      "the aircraft reaches the apron entrance.",
      "you are clear of the protected area.",
    ],
    answer: 3,
    explain:
      "Alternating green and yellow lights show you're still inside the area to be cleared (the ILS critical/sensitive area or runway-holding position, whichever is farther). Once they turn all green, you're clear.",
    reference: "TC AIM AGA 7.10.2",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "ATC clears an aircraft onto the runway, but the red stop bar ahead is still lit. The pilot should",
    options: [
      "proceed, since the clearance overrides the bar.",
      "hold, and tell ATC the stop bar is still on.",
      "cross the stop bar slowly after checking for traffic.",
      "switch to tower and go.",
    ],
    answer: 1,
    explain:
      "Never cross an illuminated stop bar, even with a clearance. You proceed only when ATC gives a verbal clearance AND the stop bar is switched off. ATC turning the stop bar off is not, by itself, a clearance.",
    reference: "TC AIM AGA 7.10.3",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A Canadian Runway Friction Index (CRFI) will NOT be available when the runway has",
    options: [
      "ice.",
      "packed snow.",
      "sand applied over ice.",
      "slush or wet snow.",
    ],
    answer: 3,
    explain:
      "Decelerometer readings are inaccurate on water, slush, wet snow, or dry snow deeper than 1 inch, so no CRFI is reported in those conditions. It is reported for ice and compacted snow, including sanded surfaces.",
    reference: "TC AIM AGA 1.1.3",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "An aircraft arriving in Canada from another country must first land at",
    options: [
      "an airport of entry (CUST in the CFS).",
      "the nearest airport.",
      "any aerodrome that has a flight service station.",
      "an aerodrome that has an operating control tower.",
    ],
    answer: 0,
    explain:
      "Arrivals into Canada must first land at an aerodrome with customs facilities. In the CFS (or CWAS), CUST in the aerodrome entry identifies an airport of entry with customs service.",
    reference: "TC AIM AGA 1.2",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Low intensity approach lighting (LIAL) consists of",
    options: [
      "seven sequenced, flashing white lights on the centreline.",
      "a row of green lights across the runway threshold.",
      "red lights on each side of the extended centreline.",
      "fixed yellow lights out to about 900 m.",
    ],
    answer: 3,
    explain:
      "LIAL (on non-precision runways) is yellow fixed twin lights every 60 m along the extended centreline, out to about 900 m. Seven sequenced flashing lights is an ODALS.",
    reference: "TC AIM AGA 7.5.1",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "An ODALS (omnidirectional approach lighting system) is",
    options: [
      "seven sequenced flashing lights.",
      "a row of steady green lights across the threshold.",
      "a visual glide slope indicator beside the runway.",
      "the special lights that mark a displaced threshold.",
    ],
    answer: 0,
    explain:
      "ODALS uses seven omnidirectional, variable-intensity sequenced flashing lights: five on the extended centreline (from 90 m out, 90 m apart) and two at the threshold. It serves non-precision runways for straight-in, offset and circling approaches.",
    reference: "TC AIM AGA 7.5.1",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Pilots should continuously monitor 121.5 MHz when",
    options: [
      "operating in Class C or Class D airspace.",
      "in any circuit.",
      "in sparsely settled areas.",
      "on any VFR flight plan or flight itinerary.",
    ],
    answer: 2,
    explain:
      "The TC AIM asks pilots to monitor 121.5 MHz in sparsely settled areas and over water more than 50 NM from shore, unless cockpit duties or equipment limits make it impractical.",
    reference: "TC AIM COM 1.4.2",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "Which ATS facilities can receive a call on 121.5 MHz?",
    options: [
      "RCOs and PALs, at any time of the day or night.",
      "towers and FSSs, during their hours.",
      "all ATS facilities in Canada, at all times.",
      "only the joint rescue coordination centres.",
    ],
    answer: 1,
    explain:
      "Only control towers and FSSs have 121.5 MHz capability, and only while they're open. Remote facilities (PAL, RAAS RCO and FISE RCO) can't hear 121.5, so use their published frequency.",
    reference: "TC AIM COM 1.4.2",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "A pilot has an emergency, is beyond radio range of any ATS facility, and has no cell coverage. The TC AIM suggests",
    options: [
      "squawking 7600.",
      "calling on 121.5 and/or 126.7 MHz.",
      "staying off the radio until in range of an FSS.",
      "transmitting on the last ATIS frequency used.",
    ],
    answer: 1,
    explain:
      "Beyond ATS range or outside facility hours, broadcast on 121.5 MHz and/or 126.7 MHz: other aircraft monitoring may relay. 7600 is for radio failure; for an emergency the code is 7700.",
    reference: "TC AIM COM 1.4.2",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "The ATIS at an airport is currently 'Information Charlie'. On first contact with ground or tower, the pilot should",
    options: [
      "read back the full ATIS weather.",
      "ask the controller for the current wind and altimeter.",
      "say 'with Charlie' to show the ATIS was received.",
      "say nothing about the ATIS unless asked.",
    ],
    answer: 2,
    explain:
      "Pilots tell the unit on initial contact that they have the ATIS by repeating its code letter ('…with Charlie'). That saves the controller from repeating routine information.",
    reference: "TC AIM RAC 1.3",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "Which of the following is NOT broadcast on the ATIS?",
    options: [
      "The altimeter setting.",
      "The landing and departure runways.",
      "Pertinent NOTAM information.",
      "The current RVR.",
    ],
    answer: 3,
    explain:
      "Current time and RVR aren't included in the ATIS; ATC issues them as needed. The ATIS gives the weather (wind, visibility, ceiling, temperature, dew point, altimeter), runways in use and pertinent NOTAMs, among other items.",
    reference: "TC AIM RAC 1.3",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "In radiotelephony, 'WILCO' means",
    options: [
      "I will comply with your instruction.",
      "I have received all of your last transmission.",
      "Wait, I will call you back.",
      "Say again your last transmission.",
    ],
    answer: 0,
    explain:
      "WILCO = 'will comply'. ROGER only means the transmission was received; it does not say whether you'll comply. Neither replaces a required readback (for example of a hold-short instruction).",
    reference: "TP 12880 Air Law: radiotelephony procedures",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "A pilot replies 'ROGER' to an ATC transmission. This means",
    options: [
      "the pilot agrees to comply with the instruction.",
      "all of it was received.",
      "the answer to the controller's question is 'yes'.",
      "the pilot is unable to comply with the instruction.",
    ],
    answer: 1,
    explain:
      "ROGER means only 'I have received all of your last transmission'. Use it for acknowledgement, never as a 'yes' (that's AFFIRMATIVE) or as a promise to comply (that's WILCO).",
    reference: "TP 12880 Air Law: radiotelephony procedures",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "On the radio readability scale, 'readability 5' means",
    options: [
      "unreadable.",
      "readable but with difficulty.",
      "readable now and then.",
      "perfectly readable.",
    ],
    answer: 3,
    explain:
      "The scale runs from 1 (unreadable) to 5 (perfectly readable): 2 readable now and then, 3 readable but with difficulty, 4 readable. 'Loud and clear' is the everyday equivalent of 5.",
    reference: "TP 12880 Air Law: radiotelephony procedures",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "In Canadian aeronautical communications, times are given in",
    options: [
      "local time.",
      "UTC, on the 24-hour clock.",
      "the local time of the departure aerodrome.",
      "Eastern time, for all flights in Canada.",
    ],
    answer: 1,
    explain:
      "Aviation uses UTC ('Zulu') and the 24-hour clock, so flight plans, weather and NOTAMs mean the same thing in every time zone. Convert to local time only for your own planning.",
    reference: "TC AIM GEN; TP 12880 Air Law",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "After a forced landing, survivors lay out a large 'V' on the ground. To search aircraft this means",
    options: [
      "require assistance.",
      "require medical assistance.",
      "all is well.",
      "yes.",
    ],
    answer: 0,
    explain:
      "Ground-to-air signals: V = require assistance, X = require medical assistance, N = no, Y = yes, LL = all is well, and an arrow = proceeding in this direction.",
    reference: "TC AIM SAR 4.7",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "The ground-to-air signal for 'require medical assistance' is",
    options: ["V.", "N.", "X.", "LL."],
    answer: 2,
    explain:
      "X means medical assistance is needed. V is general assistance, N is no, and LL is all is well. Make the symbols as large as possible and contrasting with the ground.",
    reference: "TC AIM SAR 4.7",
  },
  {
    id: 36,
    system: SYSTEM,
    q: "Survivors lay out the letters 'LL' on the ground. This means",
    options: [
      "lost, require directions.",
      "all is well.",
      "landing area here.",
      "require food and water.",
    ],
    answer: 1,
    explain:
      "LL = all is well. It tells search crews they don't need to land or drop supplies.",
    reference: "TC AIM SAR 4.7",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "A visual search for an overdue VFR aircraft in Canada typically covers",
    options: [
      "a 100 NM radius around the departure aerodrome.",
      "the destination only.",
      "the area within 50 NM of the last radar contact.",
      "about 15 NM each side of the planned route.",
    ],
    answer: 3,
    explain:
      "The search normally covers about 15 NM each side of the planned route, from the last known position to just beyond the destination. This is why it's so important to fly the route you filed, or update it.",
    reference: "TC AIM SAR 4.7",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "A private pilot volunteers to fly for a registered charity. Under CAR 401.28, the pilot may be reimbursed",
    options: [
      "any amount, since a charity is not a commercial operator.",
      "only with a CPL.",
      "no more than the costs of the flight itself.",
      "a fee for the pilot's time, as long as no passenger pays.",
    ],
    answer: 2,
    explain:
      "CAR 401.28 lets a PPL holder volunteering for a charitable or non-profit organization be reimbursed, but no more than the costs of the flight (direct operating costs for an owned aircraft, or rental and operating costs and fees for a rented one). Any payment for the pilot's services would make it commercial.",
    reference: "CAR 401.28(4)",
  },
  {
    id: 39,
    system: SYSTEM,
    q: "At night, a runway must be marked by two parallel lines of lights visible for at least",
    options: ["2 mi.", "1/2 mi.", "5 mi.", "10 mi."],
    answer: 0,
    explain:
      "Runway lights at a night aerodrome must be fixed white lights visible for at least 2 mi, in two parallel lines no more than 60 m between lights, each line at least 420 m long with at least eight lights.",
    reference: "TC AIM AGA 7.8",
  },
  {
    id: 40,
    system: SYSTEM,
    q: "A runway designation sign at a runway end shows",
    options: [
      "the designator of the departure runway.",
      "both runway designators, separated by a dash.",
      "the runway length in feet.",
      "the taxiway letter only.",
    ],
    answer: 0,
    explain:
      "At the runway end, the sign shows the departure runway designator. Signs at other points (for example a mid-field crossing) show both designators, such as 16-34, with the arrangement matching the runway directions.",
    reference: "TC AIM AGA 5.8.3",
  },
  {
    id: 41,
    system: SYSTEM,
    q: "The 'NO ENTRY' sign at an aerodrome is",
    options: [
      "an information sign with a black background.",
      "a mandatory instruction sign.",
      "used only on the apron during refuelling operations.",
      "a temporary sign used during snow clearing.",
    ],
    answer: 1,
    explain:
      "The NO-ENTRY sign is a mandatory instruction sign (white on red), placed at the start of, and on both sides of, an area where entry is prohibited.",
    reference: "TC AIM AGA 5.8.3",
  },
  {
    id: 42,
    system: SYSTEM,
    q: "At night, an aerodrome wind direction indicator",
    options: [
      "is not used.",
      "is illuminated.",
      "is replaced by a light gun signal.",
      "All of the above.",
    ],
    answer: 1,
    explain:
      "For night operations the wind direction indicator is illuminated. Like any windsock, its open end points downwind (the wind blows into it from the large end).",
    reference: "TC AIM AGA 5.9",
  },
];
