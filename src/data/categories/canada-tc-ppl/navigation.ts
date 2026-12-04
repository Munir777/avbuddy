import type { Question } from "../../../types";

// Canada TC PPL -- Navigation and Radio Aids.
// Original questions written against the Transport Canada PPL written-exam
// syllabus (TP 12880, 6th ed.). Radio-aid, transponder, ELT and publication
// items are checked against the TC AIM (October 2026 edition); chart work,
// dead reckoning and flight-computer items are standard navigation theory
// (the TC AIM does not cover them). Not transcribed or adapted from any
// commercial test-prep publisher.
const SYSTEM = "Navigation and Radio Aids";

export const CANADA_TC_PPL_NAVIGATION_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Magnetic variation is the angle between",
    options: [
      "true north and magnetic north, at a given location.",
      "magnetic north and compass north, caused by the aircraft's own magnetic fields.",
      "the aircraft's heading and its track over the ground.",
      "a meridian and the rhumb line drawn between two points.",
    ],
    answer: 0,
    explain:
      "Variation is the angle between true north and magnetic north at a particular place, and it changes with location (and slowly over time). The angle between magnetic and compass north is deviation, which comes from the aircraft itself. Heading versus track is drift.",
    reference: "Navigation theory: variation and deviation",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "On a VNC chart, a dashed line joining points of equal magnetic variation is",
    options: [
      "an agonic line.",
      "an isobar of equal pressure.",
      "an isogonic line (isogonal).",
      "a contour line of elevation.",
    ],
    answer: 2,
    explain:
      "An isogonic line (isogonal) joins points of equal variation. The agonic line is the special isogonal along which variation is zero. Isobars join points of equal pressure and contours join points of equal elevation.",
    reference: "Navigation theory: charts and variation",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "The true track is 090° and the variation is 10° W. The magnetic track is",
    options: [
      "080°.",
      "100°.",
      "090°, since variation only affects heading.",
      "270°.",
    ],
    answer: 1,
    explain:
      "Going from true to magnetic: 'east is least, west is best'. Westerly variation is added: 090° + 10° = 100° M. Subtracting it (080°) is the most common sign error. Variation applies to tracks as well as headings.",
    reference: "Navigation theory: true to magnetic conversion",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "The true track is 270° and the variation is 15° E. The magnetic track is",
    options: [
      "285°.",
      "270°.",
      "105°.",
      "255°.",
    ],
    answer: 3,
    explain:
      "Easterly variation is subtracted going from true to magnetic: 270° − 15° = 255° M. Adding it (285°) treats east as if it were west.",
    reference: "Navigation theory: true to magnetic conversion",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "The magnetic heading to steer is 120° and the compass deviation on that heading is 3° E. The compass heading is",
    options: [
      "117°.",
      "123°.",
      "120°, since deviation is already included in variation.",
      "300°.",
    ],
    answer: 0,
    explain:
      "Deviation is applied like variation: from magnetic to compass, easterly is subtracted and westerly is added. 120° − 3° = 117° C. Deviation is separate from variation; it is caused by the aircraft's own magnetic fields and is shown on the compass correction card.",
    reference: "Navigation theory: deviation and the compass card",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Compass deviation",
    options: [
      "is the same on every heading, so one correction serves the whole flight.",
      "changes with the aircraft's geographic location, in the same way variation does.",
      "varies with the aircraft's heading, and is recorded on the compass correction card.",
      "only exists in the northern domestic airspace, close to the magnetic pole.",
    ],
    answer: 2,
    explain:
      "Deviation comes from magnetic fields within the aircraft (engine, wiring, radios), so it changes with heading, not location. It is measured during a compass swing and recorded on the correction card, usually for every 30°. Variation is the error that changes with location.",
    reference: "Navigation theory: compass errors",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Drift is the angle between",
    options: [
      "true north and the aircraft's heading, as set on the heading indicator.",
      "the aircraft's heading and its track made good over the ground.",
      "the planned track and the track made good.",
      "the wind direction and the aircraft's heading as flown over the ground.",
    ],
    answer: 1,
    explain:
      "Drift is the angle between heading and track; it is what the wind does to the aircraft. The angle between the planned track and the track made good is track error, which is a different quantity used in 1-in-60 corrections.",
    reference: "Navigation theory: definitions",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "The planned track is 090° and the wind is from 180°. To hold the track, the heading will be",
    options: [
      "less than 090°, turned into the north.",
      "exactly 090°, since a crosswind only changes ground speed.",
      "090° plus or minus 180°, depending on wind speed.",
      "greater than 090°, turned toward the south.",
    ],
    answer: 3,
    explain:
      "A wind from the south pushes the aircraft north of track, so the heading must be turned into the wind (toward the south), giving a heading greater than 090°. A crosswind changes both heading and ground speed.",
    reference: "Navigation theory: triangle of velocities",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "After flying 50 NM, an aircraft is 5 NM left of track. Using the 1-in-60 rule, the track error is approximately",
    options: [
      "6°.",
      "10°.",
      "5°.",
      "3°.",
    ],
    answer: 0,
    explain:
      "1-in-60 rule: track error (°) = distance off track × 60 ÷ distance flown. 5 × 60 ÷ 50 = 6°. One mile off for every 60 miles flown is 1°.",
    reference: "Navigation theory: 1-in-60 rule",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "An aircraft is 5 NM off track after 50 NM, with 100 NM still to go. To fly directly to the destination, the heading should be altered toward track by about",
    options: [
      "6°.",
      "3°.",
      "12°.",
      "9°.",
    ],
    answer: 3,
    explain:
      "Opening angle (track error) = 5 × 60 ÷ 50 = 6°. Closing angle = 5 × 60 ÷ 100 = 3°. The total alteration to reach the destination is 6° + 3° = 9°. Correcting only 6° would just parallel the planned track.",
    reference: "Navigation theory: opening and closing angles",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A pilot finds the aircraft 3 NM off track after 30 NM and uses the double track error method. The heading is altered",
    options: [
      "6° toward track, then held for the rest of the flight.",
      "12° toward track for another 30 NM, then 6° back the other way.",
      "3° toward track for the next 30 NM, then 3° back to hold the new track.",
      "12° toward track until the destination is reached.",
    ],
    answer: 1,
    explain:
      "Track error = 3 × 60 ÷ 30 = 6°. Doubling it (12°) toward track regains track after the same distance again (30 NM). Then the heading is altered back by 6° to hold track, which leaves the original 6° drift correction in place.",
    reference: "Navigation theory: double track error method",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Two checkpoints 24 NM apart are passed 12 minutes apart. The ground speed is",
    options: [
      "100 kt.",
      "144 kt.",
      "120 kt.",
      "200 kt.",
    ],
    answer: 2,
    explain:
      "Ground speed = distance ÷ time = 24 NM ÷ (12/60 h) = 120 kt. A quick mental check: 12 minutes is one-fifth of an hour, so multiply the distance by 5.",
    reference: "Navigation theory: ground speed checks",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "At a ground speed of 102 kt, how long will it take to fly 85 NM?",
    options: [
      "45 minutes.",
      "50 minutes.",
      "55 minutes.",
      "1 hour 10 minutes.",
    ],
    answer: 1,
    explain:
      "Time = distance ÷ ground speed = 85 ÷ 102 = 0.833 h = 50 minutes. On a flight computer, set 102 against the 60 index and read the time under 85.",
    reference: "Navigation theory: time, speed and distance",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A day VFR flight of 165 NM is planned at a ground speed of 110 kt, burning 9 US gal/h. Ignoring taxi and contingencies, the minimum legal fuel is",
    options: [
      "13.5 US gal.",
      "20.3 US gal.",
      "15.0 US gal.",
      "18.0 US gal.",
    ],
    answer: 3,
    explain:
      "Flight time = 165 ÷ 110 = 1.5 h. Day VFR reserve is 30 minutes at normal cruise, so 2.0 h × 9 = 18.0 US gal. 13.5 gal forgets the reserve, and 20.3 gal uses the 45-minute night reserve. In practice, add taxi and a sensible margin.",
    reference: "CAR 602.88; navigation theory: fuel calculation",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "In summer, Toronto uses Eastern Daylight Time (UTC−4). A departure at 1530Z is at what local time?",
    options: [
      "1930 EDT.",
      "1030 EDT.",
      "1130 EDT.",
      "1630 EDT.",
    ],
    answer: 2,
    explain:
      "EDT is UTC minus 4 hours: 1530 − 4 = 1130 local. 1030 would be Eastern Standard Time (UTC−5), used in winter. Adding the offset (1930) is the classic sign error.",
    reference: "Navigation theory: time zones and UTC conversion",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "The relationship between longitude and time is",
    options: [
      "1° of longitude equals 4 minutes of time.",
      "1° of longitude equals 15 minutes of time.",
      "1° of longitude equals 1 minute of time.",
      "1° of longitude equals 60 minutes of time.",
    ],
    answer: 0,
    explain:
      "The earth turns 360° in 24 hours, which is 15° per hour, or 1° every 4 minutes. That is why standard time zones are roughly 15° of longitude wide.",
    reference: "Navigation theory: time and longitude",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "One minute of latitude is equal to",
    options: [
      "1 statute mile.",
      "1 nautical mile, but only along the equator.",
      "1 kilometre.",
      "1 nautical mile, anywhere along a meridian.",
    ],
    answer: 3,
    explain:
      "One minute of latitude is one nautical mile anywhere along a meridian, so the latitude scale on the side of a chart is a reliable distance scale. One minute of longitude equals one nautical mile only at the equator and gets smaller toward the poles.",
    reference: "Navigation theory: latitude and distance",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Which statement about a great circle and a rhumb line is correct?",
    options: [
      "A rhumb line is the shortest distance between two points on the earth.",
      "A great circle is the shortest distance between two points, but it crosses each meridian at a different angle.",
      "A great circle crosses every meridian at the same angle, so it is easy to fly on a constant heading.",
      "The two lines are identical everywhere except along the equator and the poles.",
    ],
    answer: 1,
    explain:
      "A great circle is the shortest route between two points, but because meridians converge, its track angle changes along the way. A rhumb line crosses every meridian at the same angle (constant true track) but is longer, except along the equator or a meridian.",
    reference: "Navigation theory: great circle and rhumb line",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "VNC charts are drawn on a Lambert conformal conic projection at a scale of",
    options: [
      "1:250 000.",
      "1:1 000 000.",
      "1:500 000.",
      "1:50 000.",
    ],
    answer: 2,
    explain:
      "VNCs (VFR Navigation Charts) use the Lambert conformal conic projection at 1:500 000, about 6.86 NM per inch. VTAs (VFR Terminal Area charts) use the transverse Mercator projection at 1:250 000.",
    reference: "TP 12880 Navigation: maps and charts",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "When measuring a true track on a Lambert conformal conic chart, the angle should be measured",
    options: [
      "at the meridian nearest the halfway point of the track line.",
      "at the departure aerodrome, since the heading is set there.",
      "at the destination, so the final approach heading is correct.",
      "against the nearest line of latitude, using the top of the chart as north.",
    ],
    answer: 0,
    explain:
      "On a Lambert chart the meridians converge, so a straight line crosses each meridian at a slightly different angle. Measuring at the mid-point meridian gives the best average true track for the leg. Lines of latitude are curved arcs, not reliable east-west references.",
    reference: "Navigation theory: chart measurement",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "An aircraft departed on a true track of 245°. To return to the departure aerodrome along the same track, the true track to fly is",
    options: [
      "245°.",
      "155°.",
      "335°.",
      "065°.",
    ],
    answer: 3,
    explain:
      "The reciprocal of a track is found by adding or subtracting 180°: 245° − 180° = 065°. The heading flown back will usually differ from a simple reciprocal of the outbound heading, because the wind correction reverses side.",
    reference: "TP 12880 Navigation: return to departure point",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "A pilot becomes uncertain of position in VFR conditions. A sound first step is to",
    options: [
      "descend to a low altitude to read the names on towns and water towers.",
      "turn toward the nearest large city shown on the chart, whatever the fuel state or terrain.",
      "keep a constant heading, note the time, and use dead reckoning to estimate the area of probable position.",
      "circle over the last landmark you were sure of until another aircraft is heard on 126.7 MHz.",
    ],
    answer: 2,
    explain:
      "Wandering makes things worse. Hold a steady heading, note the time and use DR (heading, ground speed, time since the last fix) to work out an area of probable position. Then compare the chart with the ground, starting with large features. Descending reduces radio and visual range, and the emergency frequency (121.5 MHz) or ATS can help if needed.",
    reference: "TP 12880 Navigation: procedures when lost",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "When diverting to an alternate in flight, the recommended technique is to",
    options: [
      "complete a full flight-computer solution before changing heading.",
      "turn immediately onto an estimated heading, note the time, then refine heading, distance and ETA.",
      "continue on the original track until reaching the next planned checkpoint, then decide.",
      "climb first to the highest altitude allowed, for better radio reception and map reading.",
    ],
    answer: 1,
    explain:
      "A diversion is usually prompted by weather or fuel, so time matters. Pick a clear starting point, turn onto an estimated heading (visual or 1-in-60), note the time, and then work out the accurate heading, distance, ETA and fuel once established.",
    reference: "TP 12880 Navigation: diversion to an alternate",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "As a rule of thumb, true airspeed is greater than indicated airspeed by about",
    options: [
      "2% per 1 000 ft of altitude.",
      "10% per 1 000 ft of altitude.",
      "1 kt per 1 000 ft of altitude.",
      "nothing, unless the temperature is above standard.",
    ],
    answer: 0,
    explain:
      "Air density decreases with altitude, so for a given IAS the TAS increases by roughly 2% per 1 000 ft. For example, 100 KIAS at 6 000 ft is about 112 KTAS. Temperature changes the exact value, which the flight computer gives.",
    reference: "Navigation theory: indicated, calibrated and true airspeed",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Calibrated airspeed is",
    options: [
      "indicated airspeed corrected for air density.",
      "indicated airspeed corrected for instrument and position error.",
      "true airspeed corrected for the wind.",
      "the speed shown on the airspeed indicator in steady, level flight.",
    ],
    answer: 1,
    explain:
      "IAS corrected for instrument and position (installation) error gives CAS. CAS corrected for density (pressure altitude and temperature) gives TAS. TAS corrected for wind gives ground speed.",
    reference: "Navigation theory: airspeed definitions",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "An aerodrome's elevation is 1 500 ft and the altimeter setting is 30.42 in Hg. The pressure altitude is approximately",
    options: [
      "2 000 ft.",
      "1 500 ft.",
      "1 000 ft.",
      "500 ft.",
    ],
    answer: 2,
    explain:
      "Pressure altitude is what the altimeter reads when set to 29.92. Each 1 in Hg is about 1 000 ft. The setting is 0.50 in above standard, so PA = 1 500 − 500 = 1 000 ft. Adding the difference (2 000 ft) is the usual mistake: higher pressure gives a lower pressure altitude.",
    reference: "Navigation theory: pressure altitude",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "The pressure altitude is 3 000 ft and the outside air temperature is +25°C. The density altitude is approximately",
    options: [
      "1 100 ft.",
      "3 000 ft.",
      "6 000 ft.",
      "4 900 ft.",
    ],
    answer: 3,
    explain:
      "ISA at 3 000 ft is 15 − (2 × 3) = 9°C. The actual temperature is 16°C warmer. At about 120 ft per °C, DA ≈ 3 000 + (16 × 120) ≈ 4 900 ft. Hot air is less dense, so the aircraft performs as if it were higher.",
    reference: "Navigation theory: density altitude",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "The minimum number of GPS satellites needed for a three-dimensional position (latitude, longitude and altitude) is",
    options: [
      "four.",
      "three.",
      "five.",
      "six.",
    ],
    answer: 0,
    explain:
      "Four satellites are needed for a 3-D fix: three for position plus one to solve the receiver's clock error. RAIM (integrity monitoring, which can detect a faulty satellite) needs at least five, and excluding a faulty satellite needs six.",
    reference: "Navigation theory: GNSS basic principles",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "A VFR pilot using a portable GPS should",
    options: [
      "treat it as the primary means of navigation and leave the paper chart at home.",
      "rely on it only above 3 000 ft AGL, where the signal is not blocked by terrain.",
      "turn it off in controlled airspace, as its signals interfere with ATC surveillance radar.",
      "use it as an aid while still map reading, and keep a chart and DR plan as backup.",
    ],
    answer: 3,
    explain:
      "A portable GPS is a valuable aid, but databases can be out of date, signals can be lost or degraded, and batteries can fail. The pilot should keep map reading and DR skills current, carry the appropriate charts, and cross-check the GPS against the ground.",
    reference: "TP 12880 Navigation: GNSS use and limitations",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "Mode C on a transponder",
    options: [
      "transmits the aircraft's GPS position to nearby aircraft.",
      "reports the aircraft's pressure altitude along with the code.",
      "activates the ELT if the aircraft descends too quickly.",
      "lets ATC talk to the pilot through the transponder when the radio has failed.",
    ],
    answer: 1,
    explain:
      "Mode A replies with the four-digit code. Mode C adds automatic pressure-altitude reporting (always referenced to 29.92), so ATC sees the altitude whatever the pilot's altimeter setting. Broadcasting GPS position is ADS-B Out.",
    reference: "TC AIM COM 8",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "Secondary surveillance radar (SSR) differs from primary radar (PSR) in that SSR",
    options: [
      "detects any aircraft by reflected energy, whether or not it has a transponder.",
      "only works for aircraft flying IFR in Class A airspace.",
      "depends on a reply from the aircraft's transponder.",
      "uses satellites instead of a ground antenna.",
    ],
    answer: 2,
    explain:
      "Primary radar detects energy reflected off the aircraft and needs nothing on board. Secondary radar interrogates the transponder and displays its reply (code, and altitude with Mode C), so an aircraft without a working transponder is invisible to SSR.",
    reference: "TP 12880 Navigation: PSR and SSR",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "ADS-B Out equipment",
    options: [
      "broadcasts the aircraft's own GNSS position and other data for ATS and other aircraft to receive.",
      "receives traffic information from ATC radar and displays it in the cockpit.",
      "is the same as a Mode A transponder, and only replies when interrogated by ground radar.",
      "replaces the need for an ELT on flights over remote or sparsely settled areas.",
    ],
    answer: 0,
    explain:
      "ADS-B Out automatically and continuously broadcasts the aircraft's position (from GNSS), altitude, identity and velocity. Receiving traffic in the cockpit is ADS-B In. Unlike SSR, it does not need to be interrogated. It does not replace the ELT.",
    reference: "TP 12880 Navigation: ADS-B",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "The main advantage of a 406 MHz ELT over a 121.5 MHz-only ELT is that",
    options: [
      "it can only be activated manually, which reduces false alarms.",
      "it does not need to be registered, so it can be moved between aircraft.",
      "it transmits voice, so survivors can talk directly to the rescue aircraft overhead.",
      "satellites detect it almost immediately and can relay a calculated position.",
    ],
    answer: 3,
    explain:
      "406 MHz signals are detected by COSPAS-SARSAT satellites almost immediately and are digitally coded with the beacon's identity, so position and owner information reach SAR quickly. 121.5 MHz signals are not processed by satellite and are mainly used by searchers for homing. A 406 MHz ELT must be registered.",
    reference: "TC AIM SAR 3.8",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "VHF radio reception is mainly limited by",
    options: [
      "line of sight, so range increases as the aircraft climbs.",
      "time of day, since VHF signals bounce off the ionosphere at night.",
      "the aircraft's ground speed.",
      "precipitation, since VHF cannot pass through rain.",
    ],
    answer: 0,
    explain:
      "VHF travels in straight lines, so terrain and the curvature of the earth block it. Range improves with altitude, roughly 1.23 × √(height in ft) NM, or about 87 NM at 5 000 ft. Ionospheric 'skip' is an HF characteristic.",
    reference: "TP 12880 Navigation: radio theory",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "In the northern hemisphere, an aircraft on an easterly heading accelerates. The magnetic compass will",
    options: [
      "indicate a turn toward the south.",
      "remain steady, since acceleration errors only occur on north or south headings.",
      "indicate a turn toward the north.",
      "spin freely until the acceleration stops.",
    ],
    answer: 2,
    explain:
      "Acceleration error appears on east and west headings. In the northern hemisphere, 'ANDS' applies: Accelerate, North; Decelerate, South. The compass falsely shows a turn toward north when accelerating, and toward south when decelerating, then settles in steady flight.",
    reference: "TP 12880 Navigation: compass errors",
  },
  {
    id: 36,
    system: SYSTEM,
    q: "In the northern hemisphere, when turning away from a northerly heading, the magnetic compass will initially",
    options: [
      "lead the turn, showing more heading change than has occurred.",
      "lag, or even show a turn in the opposite direction.",
      "show the correct heading if the bank is less than 15°.",
      "freeze until the wings are level again.",
    ],
    answer: 1,
    explain:
      "Because of magnetic dip, the compass lags (or briefly shows the opposite turn) when turning from north, and leads when turning from south. Roll out early when turning onto north and late when turning onto south, or better, use the heading indicator.",
    reference: "TP 12880 Navigation: compass errors and magnetic dip",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "The Canada Flight Supplement (CFS) is the publication to consult for",
    options: [
      "the current upper wind and temperature forecasts (FB) for flight planning.",
      "aerodrome data such as runways, frequencies, services and MF or ATF details.",
      "the full text of the Canadian Aviation Regulations.",
      "the terrain, obstacle and airspace data that is printed on VNC charts.",
    ],
    answer: 1,
    explain:
      "The CFS is the aerodrome directory: runway data, communication frequencies (including MF/ATF details), fuel and services, plus planning and emergency information such as the phone numbers used during a radio failure. Weather comes from NAV CANADA (CFPS/FIC), and the CARs are published separately.",
    reference: "TP 12880 Navigation: use of the CFS",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "A pilot using a tablet as an electronic flight bag should",
    options: [
      "rely on its internal battery, since EFBs are designed to last any flight.",
      "keep it unsecured on the glare shield, where it is easiest to see.",
      "have a backup source of the same information, such as paper charts or a second device.",
      "update its charts and databases only when the device itself prompts for an update.",
    ],
    answer: 2,
    explain:
      "An EFB can fail through battery depletion, overheating, software problems or a lost signal. Pilots should have a backup source of required information, secure the device so it cannot interfere with controls or become a projectile, manage distraction, and keep databases current. Lithium batteries can also be a fire hazard.",
    reference: "TP 12880 Navigation: EFB and portable electronic devices",
  },
  {
    id: 39,
    system: SYSTEM,
    q: "Which of the following is a limitation of a GPS receiver used for VFR navigation?",
    options: [
      "Signals can be degraded or lost, for example from terrain masking or interference.",
      "The aeronautical database may be out of date.",
      "A portable unit can lose power or overheat in flight.",
      "All of the above.",
    ],
    answer: 3,
    explain:
      "Each item is a real limitation: satellite signals can be lost or degraded, an out-of-date database can show wrong frequencies or airspace, and portable units depend on batteries and can overheat. That is why GPS should be cross-checked against the chart and the ground, with DR as a backup.",
    reference: "TP 12880 Navigation: GNSS use and limitations",
  },
];
