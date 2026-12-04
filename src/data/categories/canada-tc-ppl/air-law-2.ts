import type { Question } from "../../../types";

// Canada TC PPL -- Air Law and Procedures, batch 2.
// Original questions on syllabus items not covered in batch 1, written
// against TP 12880, the CARs and the TC AIM (October 2026 edition).
const SYSTEM = "Air Law and Procedures";

export const CANADA_TC_PPL_AIR_LAW_2_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Under the CARs, 'night' means the time between",
    options: [
      "sunset and sunrise, as published for the nearest aerodrome.",
      "the end of evening civil twilight and the start of morning civil twilight.",
      "one hour after sunset and one hour before sunrise, local time.",
      "when the first star is visible until the sun clears the horizon.",
    ],
    answer: 1,
    explain:
      "CAR 101.01 defines night as the period between the end of evening civil twilight and the beginning of morning civil twilight, when the sun is more than 6° below the horizon. Sunset-to-sunrise is a common but wrong guess, and the 'one hour' rule is used in some other countries.",
    reference: "CAR 101.01",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "A private pilot exercising the privileges of the licence must carry",
    options: [
      "the licence and a valid medical certificate.",
      "the licence only; the medical can be shown within 7 days.",
      "a photocopy of the licence and the personal logbook.",
      "the medical certificate only; the licence stays on file with TC.",
    ],
    answer: 0,
    explain:
      "CAR 401.03 requires a flight crew member to hold, and be able to produce, the appropriate permit or licence and the medical certificate that validates it. Both must be carried when exercising the privileges. The personal logbook does not have to be carried.",
    reference: "CAR 401.03",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "A licence holder who knows of a medical condition that would make flying unsafe",
    options: [
      "may continue flying until the next scheduled medical renewal.",
      "may fly only with another licensed pilot on board.",
      "must not exercise the privileges of the licence.",
      "may fly solo but must not carry passengers.",
    ],
    answer: 2,
    explain:
      "CAR 404.06 prohibits exercising the privileges of a licence if the holder has any illness, injury or disability (or is taking medication) that could impair the safe exercise of those privileges, even if the medical certificate is still valid. A valid medical is not permission to fly while unfit.",
    reference: "CAR 404.06; CAR 602.02",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "A passenger arrives for a flight clearly intoxicated. The pilot-in-command",
    options: [
      "may carry the passenger if they are seated in the back and belted.",
      "must not allow the passenger to board the aircraft.",
      "may carry the passenger if the flight is under 30 minutes.",
      "must report the passenger to the nearest FSS before departure.",
    ],
    answer: 1,
    explain:
      "CAR 602.04 prohibits the operator or PIC from allowing a person to board, or be on board, if that person's faculties are impaired by alcohol or drugs to the point that they may endanger the aircraft or its occupants. An intoxicated passenger can interfere with the controls or the pilot.",
    reference: "CAR 602.04",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Before starting an aircraft engine, CAR 602.10 requires that",
    options: [
      "a fire extinguisher be held by a person standing beside the propeller.",
      "the engine be started only by a licensed aircraft maintenance engineer.",
      "the aircraft be tied down, whatever its brakes or parking situation.",
      "a competent person be at the controls whenever the engine is started or run.",
    ],
    answer: 3,
    explain:
      "No one may start or ground-run an engine unless a competent person is at the controls. The PIC must also make sure people are clear of the propeller. Hand-propping without a competent person in the cockpit is a classic cause of runaway aircraft.",
    reference: "CAR 602.10",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Except at an airport, heliport or military aerodrome, a takeoff, approach or landing within a built-up area of a city or town is",
    options: [
      "not permitted.",
      "permitted if the pilot remains 500 ft from any person.",
      "permitted by day in VFR conditions only.",
      "permitted with permission from the landowner.",
    ],
    answer: 0,
    explain:
      "CAR 602.13 prohibits takeoffs, approaches and landings within a built-up area of a city or town except at an airport, heliport or military aerodrome (with limited exceptions such as police, rescue or air ambulance operations). Landowner permission does not change that.",
    reference: "CAR 602.13",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "An object may be dropped from an aircraft in flight",
    options: [
      "never, under any circumstances, when flown by a private pilot.",
      "only when the aircraft is at least 2 000 ft above the ground.",
      "if it does not create a hazard to persons or property.",
      "only over open water, and only after informing an FSS.",
    ],
    answer: 2,
    explain:
      "CAR 602.23 allows objects to be dropped from an aircraft provided that doing so does not create a hazard to persons or property. There is no general altitude rule for it; the test is whether a hazard is created.",
    reference: "CAR 602.23",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Two private pilots want to fly in formation outside a control zone. CAR 602.24 requires",
    options: [
      "a special flight operations certificate from Transport Canada.",
      "prior arrangement between the pilots-in-command.",
      "that both aircraft be in the utility category.",
      "that ATC be informed and approve the formation.",
    ],
    answer: 1,
    explain:
      "Formation flight requires pre-arrangement between the pilots-in-command. Inside a control zone, it also requires arrangement with the appropriate ATC unit. No special certificate is needed.",
    reference: "CAR 602.24; TC AIM RAC 1.8",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "A VFR pilot receives an ATC clearance that would take the aircraft into cloud. The pilot should",
    options: [
      "comply anyway, since ATC clearances override the VFR weather minima.",
      "comply now, and then file a written report with ATC after landing.",
      "ignore the clearance without telling ATC, and stay clear of cloud.",
      "tell ATC 'unable' and request an amended clearance that keeps the aircraft VFR.",
    ],
    answer: 3,
    explain:
      "A pilot must comply with ATC clearances they accept, but they must not accept one that cannot be followed safely or legally. Saying 'unable' and requesting an amended clearance is correct. Deviating without informing ATC is not.",
    reference: "CAR 602.31",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Which instrument is required for day VFR in a power-driven aeroplane, while an attitude indicator is not?",
    options: [
      "A magnetic compass or magnetic direction indicator.",
      "A turn coordinator or a turn-and-slip indicator.",
      "A vertical speed indicator connected to the static system.",
      "A vacuum-driven heading indicator (directional gyro).",
    ],
    answer: 0,
    explain:
      "Day VFR (CAR 605.14) requires an airspeed indicator, an altimeter, a magnetic direction indicator, and the engine instruments (such as tachometer, oil pressure and temperature, and fuel quantity). Gyro instruments such as an attitude indicator, heading indicator and turn coordinator are not required for day VFR.",
    reference: "CAR 605.14",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "For night VFR, in addition to the day VFR equipment, a power-driven aeroplane must have",
    options: [
      "an attitude indicator, a heading indicator and a second altimeter.",
      "an approved ELT that transmits on 406 MHz only, plus a spare battery.",
      "a turn coordinator, instrument lighting, and position and anti-collision lights.",
      "two VHF radios, a GPS, and a transponder with altitude reporting.",
    ],
    answer: 2,
    explain:
      "CAR 605.16 adds a turn-and-slip indicator or turn coordinator, a means of illuminating the instruments, position and anti-collision lights, and other items, to the day VFR list. An attitude indicator is required for IFR, not night VFR.",
    reference: "CAR 605.16; CAR 605.17",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "An aircraft's anti-collision lights",
    options: [
      "may be switched off by the PIC if they create a hazard, e.g. glare in cloud.",
      "must be on only between sunset and sunrise, and are optional by day.",
      "are required only in controlled airspace, where ATC needs to see traffic.",
      "must be on whenever the master switch is on, including in cloud or haze.",
    ],
    answer: 0,
    explain:
      "CAR 605.17 requires anti-collision lights to be on at all times during flight, but the PIC may turn them off if they would create a hazard, such as reflected glare in cloud or haze affecting the crew's vision. 'Sunset to sunrise' is not the rule.",
    reference: "CAR 605.17",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "The pilot-in-command must direct passengers to fasten their safety belts",
    options: [
      "only during takeoff and landing, and never during cruise flight.",
      "on the surface, for takeoff and landing, and whenever the PIC sees fit.",
      "only when the seat belt sign is illuminated, as in larger aircraft.",
      "only if the flight is expected to encounter forecast turbulence.",
    ],
    answer: 1,
    explain:
      "CAR 605.25 requires the PIC to direct everyone on board to fasten their belts during movement on the surface, during takeoff and landing, and at any other time the PIC considers it necessary, such as turbulence. Many pilots ask passengers to keep belts fastened throughout the flight.",
    reference: "CAR 605.25",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Before takeoff, the pilot should check that the flight control locks are",
    options: [
      "installed, so the controls cannot be moved by wind during taxi.",
      "stored in the baggage area, where they cannot be reached in flight.",
      "removed, and the flight controls move freely and correctly.",
      "left in place until the engine run-up is complete.",
    ],
    answer: 2,
    explain:
      "CAR 605.29 prohibits takeoff with flight control locks engaged. Checking for full, free and correct movement of all controls before takeoff is how pilots confirm the locks are out. Taking off with locks in has caused fatal accidents.",
    reference: "CAR 605.29",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A single-engine aeroplane will fly over water beyond the point where it could reach a suitable emergency landing site if the engine failed. The CARs require",
    options: [
      "a life raft for every person on board, regardless of distance.",
      "a life preserver or flotation device for each person on board.",
      "a flight plan only, since flotation equipment is optional for private flights.",
      "a second ELT that floats.",
    ],
    answer: 1,
    explain:
      "CAR 602.62 requires a life preserver, individual flotation device or personal flotation device for each person on board when taking off from or landing on water, or when flying over water beyond the point where the aircraft could reach a suitable emergency landing site with the engine inoperative. Life rafts are required for longer over-water flights under CAR 602.63.",
    reference: "CAR 602.62",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Before a flight, CAR 602.71 requires the pilot-in-command to",
    options: [
      "obtain a weather briefing, but only if the flight leaves the local area.",
      "file a flight plan, whatever the distance or duration of the flight.",
      "know all available information appropriate to the intended flight.",
      "check NOTAMs for the destination aerodrome, but not for the route.",
    ],
    answer: 2,
    explain:
      "The PIC must be familiar with all available information appropriate to the intended flight before departing: weather, NOTAMs, fuel, aerodrome data, alternates, and so on. This applies to every flight, not just cross-countries.",
    reference: "CAR 602.71",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "A pilot on a VFR flight plan changes the destination aerodrome in flight. The pilot must",
    options: [
      "notify ATC, an FSS, a FIC or a CARS as soon as practicable.",
      "do nothing until landing, then report the change with the arrival report.",
      "cancel the flight plan and continue on a flight itinerary instead.",
      "notify only the responsible person named in the flight plan.",
    ],
    answer: 0,
    explain:
      "CAR 602.76 requires the pilot to notify ATC, an FSS, a FIC, a CARS or (for an itinerary) the responsible person, as soon as practicable, of any change to the route, the duration of flight, or the destination. SAR action is based on the information filed, so outdated information can send searchers to the wrong place.",
    reference: "CAR 602.76; TC AIM RAC 3.6",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Which change to an active VFR flight plan does NOT require the pilot to notify ATS?",
    options: [
      "A change of the destination aerodrome after departure.",
      "A change of route of flight from the one filed.",
      "A change in the expected duration of the flight.",
      "A change of cruising altitude en route.",
    ],
    answer: 3,
    explain:
      "CAR 602.76 lists changes to the route, the duration of the flight and the destination aerodrome as changes that must be reported. A normal altitude change in VFR flight is not on that list, though good practice is to keep ATS informed of anything that would help a search.",
    reference: "CAR 602.76; TC AIM RAC 3.6",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Carry-on baggage and cargo in a private aeroplane must be",
    options: [
      "placed in the aisle, so that passengers can reach it in an emergency.",
      "secured so it can't shift, block exits or interfere with controls.",
      "kept on the passengers' laps for takeoff and landing, and loose otherwise.",
      "weighed and logged only if a single item is heavier than 20 kg.",
    ],
    answer: 1,
    explain:
      "CAR 602.86 requires carry-on baggage, equipment and cargo to be restrained so it cannot shift in flight and to be stowed where it will not block exits, hide placards or interfere with the controls. It also has to be included in the weight and balance.",
    reference: "CAR 602.86",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Unless a specific circuit altitude is published, the recommended circuit height for propeller-driven aeroplanes at an uncontrolled aerodrome is",
    options: [
      "500 ft above aerodrome elevation.",
      "1 500 ft above aerodrome elevation.",
      "1 000 ft above aerodrome elevation.",
      "2 000 ft above aerodrome elevation.",
    ],
    answer: 2,
    explain:
      "Propeller-driven aeroplanes fly the circuit at 1 000 ft AAE unless the CFS publishes something else. Large and turbine aeroplanes fly 500 ft higher (usually 1 500 ft AAE), and rotorcraft may use 500 ft AAE.",
    reference: "TC AIM RAC 4.5.2",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A pilot wants to overfly an uncontrolled aerodrome to check the wind sock and runway before joining the circuit. The overflight should be at least",
    options: [
      "500 ft above the highest circuit height in use.",
      "200 ft above the published or normal circuit height.",
      "at circuit height, directly over the active runway.",
      "2 000 ft AGL, so as to remain well clear of the MF area.",
    ],
    answer: 0,
    explain:
      "The TC AIM circuit diagram shows overflights at not less than 500 ft above the highest circuit height in use, then descending on the non-active side before joining. Overflying at circuit height puts you in conflict with traffic already in the circuit.",
    reference: "TC AIM RAC 4.5.2, Figure 4.7",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Unless otherwise specified, circuits at an aerodrome are flown with",
    options: [
      "right-hand turns, so the pilot in the left seat can see the runway.",
      "turns toward the side with the fewest obstacles, chosen by each pilot.",
      "turns in whichever direction the wind sock points.",
      "left-hand turns.",
    ],
    answer: 3,
    explain:
      "CAR 602.96 requires aircraft in the circuit to make all turns to the left unless right-hand circuits are specified in the CFS or by ATC. Right-hand circuits are published where terrain, noise or other traffic require them.",
    reference: "CAR 602.96; TC AIM RAC 4.5.2",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "A pilot plans a straight-in approach at an uncontrolled aerodrome. According to the TC AIM, it should be joined",
    options: [
      "no closer than 1 NM from the threshold.",
      "not less than 3 NM from the threshold.",
      "only after crossing midfield at circuit height.",
      "only if no other aircraft has reported on the frequency in the last hour.",
    ],
    answer: 1,
    explain:
      "The TC AIM shows straight-in approaches joined not less than 3 NM out, giving other traffic time to see and integrate with the aircraft. Straight-in approaches are allowed but must not cut off aircraft already in the circuit.",
    reference: "TC AIM RAC 4.5.2, Figure 4.7",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "No person shall operate an aircraft, without permission, within 5 NM of a forest fire area and below",
    options: [
      "1 000 ft AGL.",
      "2 000 ft AGL.",
      "5 000 ft ASL.",
      "3 000 ft AGL.",
    ],
    answer: 3,
    explain:
      "CAR 601.15 prohibits flight below 3 000 ft AGL within 5 NM of the limits of a forest fire area, or within any area described in a forest fire NOTAM, unless the aircraft is part of the fire operation or has permission. Water bombers fly low and fast in these areas.",
    reference: "CAR 601.15; TC AIM RAC 2.9.2",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Class F airspace marked CYR (restricted) may be entered by a VFR aircraft",
    options: [
      "freely, provided the pilot maintains a listening watch on 126.7 MHz.",
      "only with permission from the user agency or controlling authority.",
      "only above 3 000 ft AGL.",
      "only at night, when restricted activities are normally finished.",
    ],
    answer: 1,
    explain:
      "Restricted Class F airspace (CYR) may only be entered with permission from the user agency (or as the designation allows). Advisory Class F airspace (CYA) can be entered, but pilots should avoid it or exercise extra caution because of the activity there.",
    reference: "CAR 601.04; TC AIM RAC 2.8.6",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "In the altimeter-setting region, an aircraft in flight should have its altimeter set to",
    options: [
      "29.92 in Hg above 3 000 ft AGL.",
      "the setting given by the departure aerodrome for the whole flight.",
      "the current altimeter setting of the nearest station along the route.",
      "the setting that makes the altimeter read the planned cruising altitude.",
    ],
    answer: 2,
    explain:
      "CAR 602.35 requires the altimeter to be set to the current altimeter setting of the nearest station along the route of flight (or as ATC directs). Updating it en route prevents the 'high to low, look out below' error.",
    reference: "CAR 602.35; TC AIM RAC 2.10",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "Departing from an aerodrome in the standard pressure region, the altimeter is set before takeoff to",
    options: [
      "the aerodrome altimeter setting (or elevation), then 29.92 just before reaching the cruising level.",
      "29.92 in Hg before takeoff, and then left at 29.92 for the whole flight without change.",
      "the elevation of the destination aerodrome, so the altimeter reads correctly on arrival.",
      "the aerodrome altimeter setting, which is then kept unchanged for the rest of the flight.",
    ],
    answer: 0,
    explain:
      "Before takeoff, set the aerodrome altimeter setting (or the aerodrome elevation if no setting is available). Then set 29.92 in Hg immediately before reaching the flight level at which the flight is to be conducted.",
    reference: "CAR 602.36; TC AIM RAC 2.11",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "Your aircraft is intercepted. The intercepting aircraft rocks its wings from a position ahead and to the left. You should",
    options: [
      "climb immediately and turn away from the interceptor to avoid a collision.",
      "ignore the signal unless it comes with a radio call on 126.7 MHz.",
      "squawk 7500 and continue to your filed destination without delay.",
      "rock your wings, follow, and try to call the interceptor on 121.5 MHz.",
    ],
    answer: 3,
    explain:
      "Rocking wings from ahead and to the left means 'you have been intercepted; follow me'. The intercepted aircraft acknowledges by rocking its wings and following, squawks 7700 unless told otherwise, and tries to make contact on 121.5 MHz. Code 7500 is for unlawful interference.",
    reference: "CAR 602.144; AIP Canada ENR 1.12",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "A VFR flight entering the Air Defence Identification Zone (ADIZ) requires",
    options: [
      "a defence VFR flight plan or itinerary, with an estimated ADIZ entry time and point.",
      "nothing extra, as long as the flight stays within Canadian airspace.",
      "only a transponder set to code 1400 for the time spent in the ADIZ.",
      "a written permit issued in advance by the Department of National Defence.",
    ],
    answer: 0,
    explain:
      "CAR 602.145 requires a defence VFR flight plan or itinerary for flights into or within the ADIZ, including the estimated time and point of entry. The pilot must report changes if they will be more than ±5 minutes from the estimate or 20 NM off the stated point or route.",
    reference: "CAR 602.145; TC AIM RAC 3.8",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "A defence VFR flight inside the ADIZ must report a revised estimate if it will reach its point of ADIZ entry more than",
    options: [
      "10 minutes early or late, whatever the distance from the planned point.",
      "15 minutes early or late, or more than 10 NM from the estimated point.",
      "5 minutes early or late, or 20 NM off the estimated point.",
      "30 minutes late (but not early), or more than 50 NM off the route.",
    ],
    answer: 2,
    explain:
      "The pilot must revise the estimate if the aircraft is not expected within ±5 minutes of the estimated time at a reporting point, the ADIZ entry point or the destination, or within 20 NM of the estimated entry point or the route centreline.",
    reference: "CAR 602.145(5); TC AIM RAC 3.8",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "ATC reports 'traffic, two o'clock, three miles'. The traffic is",
    options: [
      "ahead and to the left of the aircraft's ground track.",
      "ahead and to the right of the aircraft's ground track.",
      "behind and to the right of the aircraft's present position.",
      "directly abeam on the right side of the aircraft.",
    ],
    answer: 1,
    explain:
      "Clock positions are given relative to the aircraft's track as seen on surveillance: 12 o'clock is straight ahead, 3 o'clock is right abeam, so 2 o'clock is ahead and to the right. In a strong crosswind the nose points away from the track, so look a little upwind of where you would expect.",
    reference: "TC AIM RAC 1.5.3",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "When ATC issues a 'HOLD SHORT' instruction to a taxiing aircraft, the pilot should",
    options: [
      "acknowledge with the call sign only.",
      "read back the hold short instruction.",
      "acknowledge by flashing the landing light.",
      "taxi to the runway edge and wait for a green light.",
    ],
    answer: 1,
    explain:
      "To reduce runway incursions, pilots read back HOLD and HOLD SHORT instructions, and ATC will ask for a readback if one is not given. A pilot unable to contact ground control should stop and never cross a runway without explicit authorization.",
    reference: "TC AIM RAC 4.2.5",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "Land and hold short operations (LAHSO) will not be authorized when",
    options: [
      "the ceiling is above 3 000 ft and the visibility is above 10 SM.",
      "the landing aircraft is a light, single-engine training aeroplane.",
      "the landing runway is longer than 5 000 ft and is fully lit.",
      "precipitation is reported, or the runway is wet or contaminated.",
    ],
    answer: 3,
    explain:
      "LAHSO is not authorized when thunderstorms, wind shear or turbulence could affect the aircraft's ability to stop, when an RSC NOTAM shows the runway wet or contaminated, or when precipitation is reported or observed. It also needs a ceiling of at least 1 000 ft and 3 SM visibility. A pilot may always decline a LAHSO clearance.",
    reference: "TC AIM RAC 4.4.9",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "At a controlled airport, after landing and turning off the runway, a pilot",
    options: [
      "needs no taxi clearance unless crossing a runway or back-tracking.",
      "must stop on the runway until ground control gives a taxi clearance.",
      "may cross any other runway on the way in if no traffic is visible.",
      "must contact the FSS for permission before taxiing to the apron.",
    ],
    answer: 0,
    explain:
      "No taxi clearance is needed after landing, except to cross a runway or taxi back on the runway. Aircraft are normally switched to ground control once clear of the active runway. Crossing any runway always needs explicit authorization.",
    reference: "TC AIM RAC 4.4.4",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "A defect discovered in flight in a privately operated aeroplane must be",
    options: [
      "reported to the TSB within 24 hours.",
      "recorded only in the pilot's personal logbook.",
      "recorded in the aircraft journey log.",
      "ignored if the aircraft can still be flown safely.",
    ],
    answer: 2,
    explain:
      "The journey log records each flight's details, including any defect in the aircraft or its equipment found during the flight. That entry lets maintenance staff and the next pilot see the problem. The journey log must normally be carried on board.",
    reference: "CAR 605.94; CAR 605.95",
  },
  {
    id: 36,
    system: SYSTEM,
    q: "An owner wants to fly a privately registered aeroplane after maintenance has been done on it. Before flight,",
    options: [
      "a maintenance release must be signed for the work performed.",
      "the owner only needs to test-fly the aircraft for 30 minutes solo.",
      "no paperwork is needed if the owner did the work personally.",
      "a new certificate of airworthiness must be issued by TC first.",
    ],
    answer: 0,
    explain:
      "CAR 605.85 requires a maintenance release to be signed for maintenance performed on an aircraft before it is flown. The person signing certifies that the work was done in accordance with the applicable standards. A new C of A is not required for routine maintenance.",
    reference: "CAR 605.85",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "A private pilot wants to carry passengers at night. In addition to holding the night rating, the pilot must have completed, within the previous 6 months,",
    options: [
      "a night flight review with a flight instructor.",
      "five takeoffs and landings at night, same category and class.",
      "one night cross-country flight of at least 50 NM with a landing.",
      "three takeoffs and landings at night, in any aircraft at all.",
    ],
    answer: 1,
    explain:
      "CAR 401.05 requires five takeoffs and five landings at night, in the same category and class, within the previous six months to carry passengers at night. Five by day satisfies the day passenger requirement but not the night one.",
    reference: "CAR 401.05(2)",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "When directed transmissions to a ground station on an MF get no reply, the pilot should",
    options: [
      "keep calling the ground station until it answers, without making other reports.",
      "leave the MF area and wait until the ground station replies.",
      "switch to 126.7 MHz and continue the approach.",
      "make the required reports in broadcast format, addressed to traffic.",
    ],
    answer: 3,
    explain:
      "If a directed transmission is not acknowledged, the reports are made in broadcast format ('… traffic, this is …') unless the ground station later establishes contact. The mandatory reports still have to be made.",
    reference: "TC AIM RAC 4.5.6",
  },
  {
    id: 39,
    system: SYSTEM,
    q: "A pilot hears 'HAVE NUMBERS' on an initial call to an FSS. This means the calling pilot",
    options: [
      "has the runway, wind and altimeter from a prior advisory.",
      "has counted the number of aircraft now in the circuit.",
      "has the current NOTAM numbers for the aerodrome.",
      "already has a transponder code assigned by ATC.",
    ],
    answer: 0,
    explain:
      "'Have numbers' tells the station the pilot already has the runway, wind and altimeter information from a previous advisory, so the station does not need to repeat it. It reduces frequency congestion.",
    reference: "TC AIM RAC 4.5.6",
  },
  {
    id: 40,
    system: SYSTEM,
    q: "Projecting a hand-held laser at an aircraft is",
    options: [
      "allowed if the laser's power is less than 5 mW.",
      "allowed if done outside controlled airspace.",
      "allowed if the aircraft is above 3 000 ft AGL.",
      "prohibited, since it can dazzle or injure the crew.",
    ],
    answer: 3,
    explain:
      "CARs 601.19 and 601.20 prohibit projecting a directed bright light source, including a laser, at an aircraft in a way that could create a hazard or interfere with the crew. Pilots who are illuminated should report it to ATS immediately.",
    reference: "CAR 601.19-601.20",
  },
];
