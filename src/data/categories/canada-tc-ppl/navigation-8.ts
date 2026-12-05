import type { Question } from "../../../types";

const SYSTEM = "Navigation and Radio Aids";

// Canada TC PPL -- Navigation batch 8: VOR (theory, receiver checks, and
// three CDI diagrams), NDB facts, descent/climb planning, pressure altitude,
// wind triangles, fuel and ETA. Original questions; facts from the TC AIM
// COM 4.5-4.6 and standard navigation theory. Numbers computed in Python.

export const CANADA_TC_PPL_NAVIGATION_8_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "In Canada, VORs operate in the frequency range",
    options: [
      "190 to 535 kHz.",
      "108.0 to 111.95 MHz only.",
      "112.0 to 117.95 MHz.",
      "118.0 to 136.975 MHz.",
    ],
    answer: 2,
    explain:
      "Canadian VORs use 112.0 to 117.95 MHz, in 50 kHz steps. 190–535 kHz is the NDB band, and 118–137 MHz is the VHF communication band.",
    reference: "TC AIM COM 4.5",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "A VOR radial is",
    options: [
      "a magnetic bearing from the station.",
      "a true bearing to the station.",
      "a magnetic bearing to the station.",
      "a relative bearing from the aircraft's nose.",
    ],
    answer: 0,
    explain:
      "Radials are magnetic bearings outbound FROM the station. An aircraft on the 090 radial is east of the VOR; to fly to the station from there you'd track 270°.",
    reference: "TP 12880 Navigation: VOR",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "At 1 500 ft AGL, the reception range of a VOR is typically about",
    options: ["15 NM.", "150 NM.", "100 NM.", "50 NM."],
    answer: 3,
    explain:
      "VOR is line-of-sight, so range grows with height: about 50 NM at 1 500 ft AGL (terrain shadow permitting), and 150 NM or more above 30 000 ft.",
    reference: "TC AIM COM 4.5",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Before using a VOR for navigation, the pilot should",
    options: [
      "listen to its Morse identifier.",
      "confirm the TO/FROM flag shows TO before using it.",
      "set the OBS to 360° and wait for the needle to centre.",
      "confirm the needle is centred with the aircraft level.",
    ],
    answer: 0,
    explain:
      "A VOR is identified by a three-letter Morse code identifier sent at regular intervals. Listen to it before relying on the indications: a missing identifier can mean the station is under maintenance.",
    reference: "TC AIM COM 4.5",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "The course alignment accuracy of published VOR radials is",
    options: ["±1°.", "±3°.", "±10°.", "±6°."],
    answer: 1,
    explain:
      "Published radials are accurate to ±3°. Unpublished radials have no guaranteed accuracy. Significant anomalies at a VOR serving an aerodrome are published in the CFS.",
    reference: "TC AIM COM 4.5",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A pilot checks two VOR receivers by tuning both to the same station. The difference between the bearings shown should not exceed",
    options: ["6°.", "2°.", "4°.", "10°."],
    answer: 2,
    explain:
      "For a dual-receiver check, a difference of more than 4° means one receiver may be out of tolerance. In an airborne check over a landmark on a published radial, more than ±6° means the equipment shouldn't be used for IFR navigation.",
    reference: "TC AIM COM 4.5.1",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "In an airborne VOR check over a landmark on a published radial, the equipment should not be used for IFR navigation if the error exceeds",
    options: ["±6°.", "±4°.", "±2°.", "±10°."],
    answer: 0,
    explain:
      "The airborne check tolerance is ±6° from the published radial. The ±4° figure applies to comparing two receivers tuned to the same VOR.",
    reference: "TC AIM COM 4.5.2",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "The VOR course deviation indicator (CDI) shows the aircraft's position relative to the selected course",
    options: [
      "and turns as the aircraft changes heading.",
      "regardless of the aircraft's heading.",
      "only when the aircraft is heading toward the station.",
      "only when within 10 NM of the station.",
    ],
    answer: 1,
    explain:
      "A VOR receiver only knows which radial the aircraft is on. The CDI and TO/FROM flag don't change when you turn; they change only when the aircraft moves to a different position.",
    reference: "TP 12880 Navigation: VOR",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "On a standard VOR indicator with five dots each side, each dot represents about",
    options: ["5°.", "2°.", "10°.", "1 NM."],
    answer: 1,
    explain:
      "Each dot is about 2°, so full-scale deflection is about 10° off the selected course. The deviation is angular, so the same deflection covers fewer miles close to the station than far from it.",
    reference: "TP 12880 Navigation: VOR",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Flying over a VOR station, the pilot will see",
    options: [
      "the CDI centred and the TO flag steady throughout.",
      "the flag reverse from TO to FROM.",
      "the identifier stop for as long as the aircraft is overhead.",
      "the needle swing to full deflection and stay there.",
    ],
    answer: 1,
    explain:
      "Above the station is a 'cone of confusion' where indications are erratic and the flag may briefly show OFF. Station passage is confirmed when the flag reverses from TO to FROM.",
    reference: "TP 12880 Navigation: VOR",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A pilot flies inbound to a VOR on a heading of about 270° with 090° set in the OBS. The CDI will",
    options: [
      "work normally, as long as the TO/FROM flag is visible.",
      "show an OFF flag until the OBS is reset to the heading.",
      "sense in reverse.",
      "read centred all the way to the station.",
    ],
    answer: 2,
    explain:
      "With 090 set and the aircraft heading 270° toward the station, the flag shows FROM and the needle senses in reverse: steering toward the needle takes you further off course. Set the OBS to roughly your heading (270° TO) so the needle points toward the course.",
    reference: "TP 12880 Navigation: VOR, reverse sensing",
  },
  {
    id: 12,
    system: SYSTEM,
    diagram: "/diagrams/ppl-vor-180-from-centred.svg",
    q: "The VOR indicator shown has the needle centred with a FROM flag. The aircraft is",
    options: [
      "north of the station, on the 360 radial.",
      "south of the station, on the 180 radial.",
      "east of the station, on the 090 radial.",
      "directly over the station.",
    ],
    answer: 1,
    explain:
      "Course 180 with FROM and a centred needle means the aircraft is on the 180 radial, south of the station. If TO were showing with 180 set, it would be on the 360 radial, north of the station.",
    reference: "TP 12880 Navigation: VOR",
  },
  {
    id: 13,
    system: SYSTEM,
    diagram: "/diagrams/ppl-vor-090-to-right.svg",
    q: "The aircraft is heading about 090°. Using the VOR indicator shown, to get back on the selected course the pilot should turn",
    options: [
      "left.",
      "right.",
      "180° and fly the reciprocal.",
      "nowhere: the aircraft is on course.",
    ],
    answer: 1,
    explain:
      "With the OBS set close to the heading and a TO flag, the needle points to the course: it is right of centre, so the course is to the right. Two dots is about 4° off course.",
    reference: "TP 12880 Navigation: VOR",
  },
  {
    id: 14,
    system: SYSTEM,
    diagram: "/diagrams/ppl-vor-090-to-right.svg",
    q: "With the VOR indicator shown, the aircraft is about how far off the selected course?",
    options: ["2°.", "10°.", "8°.", "4°."],
    answer: 3,
    explain:
      "The needle is two dots right. At about 2° per dot, that's about 4° off course. Full deflection (5 dots) is about 10° or more.",
    reference: "TP 12880 Navigation: VOR",
  },
  {
    id: 15,
    system: SYSTEM,
    diagram: "/diagrams/ppl-vor-045-to-fullleft.svg",
    q: "The VOR indicator shown has 045° set, a TO flag and the needle at full left deflection. The aircraft could be on the",
    options: ["230 radial.", "200 radial.", "045 radial.", "240 radial."],
    answer: 1,
    explain:
      "045 TO puts the aircraft south-west of the station, near the 225 radial. With the needle full left, the course is at least 10° to the left, so the aircraft is to the right of it facing 045°, toward the south-east: on a radial of about 215 or less. Only the 200 radial fits.",
    reference: "TP 12880 Navigation: VOR",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "NDBs in Canada are flight checked to an accuracy of at least",
    options: [
      "±1° on approach and ±3° en route.",
      "±5° on approach and ±10° en route.",
      "±10° on approach and ±20° en route.",
      "None of the above; NDBs are not flight checked.",
    ],
    answer: 1,
    explain:
      "NDB systems are checked to ±5° for an approach and ±10° en route. Much larger errors are possible from night effect (around sunrise and sunset), reflections, terrain and thunderstorms.",
    reference: "TC AIM COM 4.6",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "An NDB is identified by",
    options: [
      "a two- or three-character Morse code identifier.",
      "a voice recording of its name.",
      "its frequency alone.",
      "a three-letter identifier only on request.",
    ],
    answer: 0,
    explain:
      "NDBs transmit a two- or three-character identifier in Morse code at regular intervals (private NDBs use a letter/number combination). Always identify the beacon before using it.",
    reference: "TC AIM COM 4.6",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "An aerodrome's elevation is 900 ft and the altimeter setting is 29.62 in Hg. The pressure altitude at the aerodrome is about",
    options: ["600 ft.", "900 ft.", "1 200 ft.", "300 ft."],
    answer: 2,
    explain:
      "Pressure altitude is what the altimeter would read set to 29.92. The setting is 0.30 in Hg below standard, and each 0.01 in Hg is about 10 ft, so PA = 900 + 300 = 1 200 ft. Lower pressure means a higher pressure altitude.",
    reference: "TP 12880 Navigation: pressure altitude",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "An aircraft climbs 4 500 ft at 600 ft/min with a ground speed of 90 kt. The distance covered in the climb is about",
    options: ["7.5 NM.", "11 NM.", "15 NM.", "4.5 NM."],
    answer: 1,
    explain:
      "Time = 4 500 ÷ 600 = 7.5 minutes. Distance = 90 × 7.5 ÷ 60 ≈ 11 NM. 7.5 is the time in minutes, not the distance.",
    reference: "TP 12880 Navigation: climb and descent planning",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Using the '3 NM per 1 000 ft' rule for a 3° descent, a pilot cruising at 7 500 ft ASL who wants to reach 1 500 ft ASL should start down about",
    options: ["6 NM out.", "18 NM out.", "25 NM out.", "12 NM out."],
    answer: 1,
    explain:
      "6 000 ft to lose × 3 NM per 1 000 ft = 18 NM. A 3° path loses about 1 000 ft every 3 NM, whatever the speed.",
    reference: "TP 12880 Navigation: descent planning",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "To follow a 3° descent path at a ground speed of 90 kt, the rate of descent should be about",
    options: ["270 ft/min.", "900 ft/min.", "1 500 ft/min.", "450 ft/min."],
    answer: 3,
    explain:
      "Rule of thumb: rate of descent ≈ 5 × ground speed = 450 ft/min (the exact figure is about 480). A higher ground speed needs a higher rate of descent for the same angle.",
    reference: "TP 12880 Navigation: descent planning",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Track 045° (true), TAS 100 kt, wind from 135° at 20 kt. The true heading and ground speed are about",
    options: [
      "033° and 98 kt.",
      "057° and 120 kt.",
      "057° and 98 kt.",
      "045° and 80 kt.",
    ],
    answer: 2,
    explain:
      "The wind is directly off the right, 90° to the track. Correction angle = sin⁻¹(20 ÷ 100) ≈ 11.5° right, so TH ≈ 057°. With a pure crosswind the ground speed is a little below the TAS: 100 × cos 11.5° ≈ 98 kt.",
    reference: "TP 12880 Navigation: wind triangle",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Track 200° (true), TAS 115 kt, wind from 250° at 30 kt. The true heading and ground speed are about",
    options: [
      "188° and 93 kt.",
      "212° and 93 kt.",
      "212° and 137 kt.",
      "250° and 85 kt.",
    ],
    answer: 1,
    explain:
      "The wind is 50° to the right of the track, so the heading turns right: sin⁻¹(30 × sin 50° ÷ 115) ≈ 11.5°, TH ≈ 212°. The headwind component (30 × cos 50° ≈ 19 kt) plus the crab gives a ground speed of about 93 kt.",
    reference: "TP 12880 Navigation: wind triangle",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Track 330° (true), TAS 95 kt, wind from 030° at 25 kt. The true heading and ground speed are about",
    options: [
      "343° and 80 kt.",
      "317° and 80 kt.",
      "343° and 110 kt.",
      "330° and 70 kt.",
    ],
    answer: 0,
    explain:
      "The wind is 60° right of the track, so turn right: sin⁻¹(25 × sin 60° ÷ 95) ≈ 13°, TH ≈ 343°. Headwind component = 25 × cos 60° = 12.5 kt; with the crab the GS is about 80 kt.",
    reference: "TP 12880 Navigation: wind triangle",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "An aircraft departs at 1435Z for a destination 87 NM away at a ground speed of 116 kt. The ETA is",
    options: ["1505Z.", "1520Z.", "1530Z.", "1515Z."],
    answer: 1,
    explain:
      "Time = 87 ÷ 116 × 60 = 45 minutes. 1435Z + 45 min = 1520Z.",
    reference: "TP 12880 Navigation: time, speed and distance",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "An aircraft takes off with 40 US gal and burns 8.4 US gal/h. After 1 hour 40 minutes, the fuel remaining is about",
    options: ["26 US gal.", "32 US gal.", "14 US gal.", "28 US gal."],
    answer: 0,
    explain:
      "1 h 40 min = 1.67 h. Fuel used = 8.4 × 1.67 = 14 US gal; remaining = 40 − 14 = 26 US gal. 14 gal is the amount burned, not what's left.",
    reference: "TP 12880 Navigation: fuel planning",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "Aviation gasoline weighs about 6 lb per US gallon. 30 US gal of AVGAS weighs about",
    options: ["150 lb.", "180 lb.", "240 lb.", "114 lb."],
    answer: 1,
    explain:
      "30 × 6 = 180 lb. (114 would be 30 gallons converted to litres, a common mix-up when the units aren't written down.)",
    reference: "TP 12880 Navigation: fuel weights and conversions",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "An aeroplane has 52 US gal of usable fuel and burns 10.4 US gal/h. Its maximum endurance is",
    options: [
      "5 hours, but only about 4.5 h may be planned.",
      "5 hours, all of which may be planned for the flight.",
      "4 hours, after the 30-minute day VFR reserve is kept.",
      "5.5 hours, since the reserve is included in usable fuel.",
    ],
    answer: 0,
    explain:
      "Endurance = 52 ÷ 10.4 = 5.0 hours. For a day VFR flight you must keep a 30-minute reserve at normal cruise, so no more than about 4.5 hours can be planned (ignoring taxi and climb allowances).",
    reference: "CAR 602.88; TP 12880 Navigation: fuel planning",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "A pilot uses the GPS 'direct to' function to fly straight to the destination. A key risk is that the new track",
    options: [
      "will always be less accurate than the planned track.",
      "can't be followed accurately with a strong crosswind.",
      "may cross unplanned terrain or airspace.",
      "requires a new flight plan only if it is shorter.",
    ],
    answer: 2,
    explain:
      "'Direct to' draws a straight line that knows nothing about terrain, airspace or weather. Check the new track against the chart before following it, and tell ATS if you leave the route filed in your flight plan.",
    reference: "TP 12880 Navigation: GNSS",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "An agonic line on a chart joins points where the magnetic variation is",
    options: ["zero.", "maximum east.", "maximum west.", "changing fastest."],
    answer: 0,
    explain:
      "The agonic line is the isogonic line of zero variation: there, true and magnetic north are in the same direction.",
    reference: "TP 12880 Navigation: magnetic variation",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "A pilot is navigating with a VOR and wants to intercept the 090 radial outbound from a position north of it. A reasonable intercept heading is",
    options: ["045°.", "135°.", "270°.", "360°."],
    answer: 1,
    explain:
      "The 090 radial runs east from the station. From the north, a 45° intercept to an outbound course of 090° is 090° + 45° = 135° (turning toward the course, which lies to the south). Set 090 in the OBS (FROM) and turn onto 090° as the needle centres.",
    reference: "TP 12880 Navigation: VOR, intercepting a radial",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "DME ground speed readings are accurate only when the aircraft is",
    options: [
      "tracking directly to or from the station.",
      "flying a constant-radius circle around the station.",
      "flying above 10 000 ft, where the signal is strongest.",
      "within 5 NM of the station, where it is most precise.",
    ],
    answer: 0,
    explain:
      "DME computes ground speed from the rate of change of distance. Flying across the radial, the distance changes slowly, so the speed shown is too low. Close to the station, slant range also distorts it.",
    reference: "TP 12880 Navigation: DME",
  },
];
