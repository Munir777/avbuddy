import type { Question } from "../../../types";

const SYSTEM = "Aeronautics - General Knowledge";

// Canada TC PPL -- AGK batch 8: lift and drag, stability, controls,
// turning performance, glide, propeller, engine handling and indications,
// weight shift, hypoxia types, hazardous attitudes and their antidotes,
// landing and go-around technique. Original questions; standard theory
// (TP 12880 syllabus) cross-checked against the FAA PHAK. Numbers computed.

export const CANADA_TC_PPL_AERONAUTICS_8_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "In steady, straight and level flight,",
    options: [
      "lift equals weight; thrust equals drag.",
      "lift is slightly greater than weight to hold altitude.",
      "thrust is slightly greater than drag to hold speed.",
      "lift exceeds drag.",
    ],
    answer: 0,
    explain:
      "In unaccelerated flight the forces balance: lift = weight and thrust = drag. More thrust than drag means the aircraft accelerates; more lift than weight means it starts to climb.",
    reference: "TP 12880 AGK: theory of flight, four forces",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Which of these does NOT directly affect the lift produced by a wing?",
    options: [
      "The density of the air.",
      "The airspeed.",
      "The angle of attack.",
      "Heading.",
    ],
    answer: 3,
    explain:
      "Lift depends on air density, the square of the airspeed, the wing area and the lift coefficient (set mainly by angle of attack and wing shape, including flaps). Heading has nothing to do with it.",
    reference: "TP 12880 AGK: theory of flight, lift",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "An aeroplane can stall",
    options: [
      "only when the airspeed is close to the published stall speed.",
      "only when the nose is well above the horizon.",
      "at any speed or attitude.",
      "only at idle.",
    ],
    answer: 2,
    explain:
      "A stall happens whenever the critical angle of attack is exceeded, for example in a sharp pull-up at high speed (accelerated stall) or in a steep turn. Airspeed and attitude are only indirect clues.",
    reference: "TP 12880 AGK: stalls",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "An aeroplane stalls at 48 KIAS wings level. In a level 45° banked turn, it will stall at about",
    options: ["48 KIAS.", "57 KIAS.", "68 KIAS.", "52 KIAS."],
    answer: 1,
    explain:
      "At 45° of bank the load factor is about 1.41 g. Stall speed rises with the square root of the load factor: 48 × √1.41 ≈ 57 KIAS. At 60° (2 g) it would be about 68 KIAS.",
    reference: "TP 12880 AGK: load factor and stall speed",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "In a level 30° banked turn, the load factor is about",
    options: [
      "1.15 g.",
      "1.5 g.",
      "2 g.",
      "1.0 g (no change in a level turn).",
    ],
    answer: 0,
    explain:
      "Load factor = 1 ÷ cos(bank) = 1 ÷ cos 30° ≈ 1.15 g. It rises steeply with bank: about 1.4 g at 45° and 2 g at 60°.",
    reference: "TP 12880 AGK: load factor in turns",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Parasite drag",
    options: [
      "rises with airspeed.",
      "decreases as the airspeed increases.",
      "is the by-product of producing lift.",
      "peaks at the stall.",
    ],
    answer: 0,
    explain:
      "Parasite drag (form, skin friction and interference) rises with the square of airspeed. Induced drag is the by-product of lift and is greatest at low speed and high angle of attack.",
    reference: "TP 12880 AGK: drag",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "The speed for best glide distance (best L/D) is the speed at which",
    options: [
      "induced drag is greatest.",
      "total drag is lowest.",
      "parasite drag is zero.",
      "the stall warning sounds.",
    ],
    answer: 1,
    explain:
      "Total drag is lowest where the falling induced-drag curve crosses the rising parasite-drag curve. That's the best lift-to-drag ratio, which gives the flattest glide.",
    reference: "TP 12880 AGK: drag curve, gliding",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A heavier aeroplane gliding at its own best glide speed, compared with the same aeroplane when light,",
    options: [
      "glides a shorter distance because it sinks faster.",
      "glides at a steeper angle because of the extra weight.",
      "glides as far, but faster.",
      "can't glide.",
    ],
    answer: 2,
    explain:
      "Glide angle depends on the L/D ratio, not on weight. A heavier aeroplane flown at its (higher) best glide speed covers the same distance, just faster, so it gets there sooner.",
    reference: "TP 12880 AGK: gliding",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "An aeroplane with a glide ratio of 8:1 is at 4 000 ft AGL in still air. It can glide about",
    options: ["4 NM.", "8 NM.", "32 NM.", "5 NM."],
    answer: 3,
    explain:
      "8 × 4 000 ft = 32 000 ft ≈ 5.3 NM (1 NM ≈ 6 076 ft). A headwind shortens that over the ground and a tailwind lengthens it.",
    reference: "TP 12880 AGK: gliding",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "In most light aeroplanes, the horizontal tail normally produces",
    options: [
      "a down force.",
      "most of the lift needed for climbing.",
      "an upward force equal to about half the weight.",
      "no force at all in level cruise.",
    ],
    answer: 0,
    explain:
      "With the CG ahead of the centre of lift, the aeroplane wants to pitch nose down; the tail's down force balances that. This set-up gives positive longitudinal stability. A forward CG needs more tail down force, so there's more trim drag and a higher stall speed.",
    reference: "TP 12880 AGK: stability",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "The vertical fin gives an aeroplane",
    options: [
      "lateral (roll) stability.",
      "longitudinal (pitch) stability.",
      "directional (yaw) stability.",
      "spin resistance only.",
    ],
    answer: 2,
    explain:
      "Like a weathervane, the fin keeps the nose pointed into the relative airflow: directional stability about the vertical axis. Dihedral gives lateral stability and the horizontal tail gives longitudinal stability.",
    reference: "TP 12880 AGK: stability",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Frise ailerons and differential ailerons are designed to",
    options: [
      "increase the rate of roll.",
      "reduce adverse yaw.",
      "lower the stall speed.",
      "eliminate the need for rudder.",
    ],
    answer: 1,
    explain:
      "Both add drag on the down-going wing's side (the raised aileron) to offset the extra induced drag of the lowered aileron, reducing adverse yaw. Coordinated rudder is still needed.",
    reference: "TP 12880 AGK: flight controls, adverse yaw",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A propeller blade is twisted along its length so that",
    options: [
      "the propeller makes less noise at high RPM.",
      "the blade angle is greatest at the tip, where it moves fastest.",
      "it can feather.",
      "thrust is even along the blade.",
    ],
    answer: 3,
    explain:
      "The tip moves much faster than the root, so the blade angle decreases toward the tip. That keeps the angle of attack, and thrust, fairly even along the blade.",
    reference: "TP 12880 AGK: propellers",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "When leaning the mixture in cruise, a common technique with an EGT gauge is to",
    options: [
      "lean until the engine runs rough, then leave it there.",
      "lean to peak EGT, then follow the POH.",
      "use full rich at every altitude to protect the engine.",
      "lean fully.",
    ],
    answer: 1,
    explain:
      "Peak EGT marks the chemically correct mixture. Most POHs for light aircraft call for enriching to a set number of degrees rich of peak for power and cooling. Leaning to roughness risks overheating and detonation.",
    reference: "TP 12880 AGK: engines, mixture control",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "In flight, the oil temperature is rising and the oil pressure is falling. This most likely means",
    options: [
      "the oil is too cold and needs more time to warm up.",
      "the gauges are reading normally for a long climb.",
      "an impending engine problem.",
      "a rich mixture.",
    ],
    answer: 2,
    explain:
      "High oil temperature with falling pressure suggests oil loss or an oil system problem, and engine failure may follow. Reduce power if practical, consider a precautionary landing and land at the nearest suitable site.",
    reference: "TP 12880 AGK: engine instruments",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Jet A (kerosene) fuel can be recognized because it is",
    options: [
      "blue, like 100LL.",
      "green, from its additives.",
      "red, like the old 80/87 grade.",
      "clear or straw-coloured.",
    ],
    answer: 3,
    explain:
      "Jet fuel is clear or straw-coloured and smells of kerosene. 100LL AVGAS is dyed blue. Jet fuel in a piston engine causes detonation and engine failure, so check the fuel grade and colour after refuelling.",
    reference: "TP 12880 AGK: fuels",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Spark plugs fouling after long periods of ground idling is usually caused by",
    options: [
      "too lean a mixture at high power settings in cruise.",
      "rich idling.",
      "excessive oil temperature during the climb.",
      "using carburettor heat for too long on the ground.",
    ],
    answer: 1,
    explain:
      "At idle, a rich mixture and low cylinder temperatures let lead and carbon build up on the plugs. Leaning while taxiing (per the POH) helps; a rough run-up mag drop can often be cleared by a short high-power run with leaned mixture.",
    reference: "TP 12880 AGK: engines, ignition",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "An aeroplane weighs 2 300 lb with the CG at 41.5 in. Moving 50 lb of baggage from an arm of 70 in to an arm of 30 in moves the CG to about",
    options: ["42.4 in.", "40.6 in.", "39.5 in.", "41.0 in."],
    answer: 1,
    explain:
      "CG shift = weight moved × distance moved ÷ total weight = 50 × 40 ÷ 2 300 ≈ 0.87 in, forward (the load moved forward). 41.5 − 0.87 ≈ 40.6 in. The total weight doesn't change.",
    reference: "TP 12880 AGK: weight and balance, weight shift",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "An aeroplane weighs 2 300 lb. To move the CG 0.5 in forward by shifting baggage from the rear compartment to a position 60 in further forward, the weight to move is about",
    options: ["5 lb.", "19 lb.", "30 lb.", "60 lb."],
    answer: 1,
    explain:
      "Weight to move = total weight × CG shift ÷ distance moved = 2 300 × 0.5 ÷ 60 ≈ 19 lb.",
    reference: "TP 12880 AGK: weight and balance, weight shift",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Carbon monoxide poisoning is a form of",
    options: [
      "hypoxic hypoxia, from the low pressure at altitude.",
      "stagnant hypoxia.",
      "histotoxic hypoxia, from cells that can't use oxygen.",
      "hypemic hypoxia.",
    ],
    answer: 3,
    explain:
      "Hypemic hypoxia is a problem with the blood's ability to carry oxygen; CO binds to haemoglobin in place of oxygen. Hypoxic hypoxia comes from low oxygen pressure at altitude, stagnant from poor circulation (for example high g), and histotoxic from cells unable to use oxygen (alcohol, some drugs).",
    reference: "TP 12880 AGK: human factors, hypoxia",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Hypoxia caused by flying at altitude, where the lower air pressure reduces the oxygen reaching the blood, is",
    options: [
      "hypoxic hypoxia.",
      "histotoxic hypoxia.",
      "hypemic hypoxia.",
      "stagnant hypoxia.",
    ],
    answer: 0,
    explain:
      "Hypoxic (altitude) hypoxia is caused by the reduced partial pressure of oxygen. It's the type pilots are most likely to meet without supplemental oxygen, and it develops insidiously, with impaired judgement.",
    reference: "TP 12880 AGK: human factors, hypoxia; TC AIM AIR 3.2",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "The antidote to the hazardous attitude 'anti-authority' (\"Don't tell me!\") is",
    options: [
      "\"Not so fast. Think first.\"",
      "\"Taking chances is foolish.\"",
      "\"Follow the rules. They are usually right.\"",
      "\"I'm not helpless. I can make a difference.\"",
    ],
    answer: 2,
    explain:
      "Each hazardous attitude has an antidote. Anti-authority: follow the rules. Impulsivity: not so fast, think first. Macho: taking chances is foolish. Resignation: I'm not helpless. Invulnerability: it could happen to me.",
    reference: "TP 12880 AGK: human factors, decision making",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "A pilot decides to 'do something, anything, quickly' when a problem arises. This hazardous attitude is",
    options: ["macho.", "impulsivity.", "resignation.", "anti-authority."],
    answer: 1,
    explain:
      "Impulsivity is acting without thinking. The antidote is 'Not so fast. Think first.' In most light-aircraft problems, there's time to fly the aircraft and then think.",
    reference: "TP 12880 AGK: human factors, decision making",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "A pilot facing deteriorating weather thinks, \"What's the use? There's nothing I can do.\" This is the hazardous attitude of",
    options: ["resignation.", "invulnerability.", "macho.", "impulsivity."],
    answer: 0,
    explain:
      "Resignation leaves the outcome to luck. The antidote is 'I'm not helpless. I can make a difference': turn back, divert, ask ATS for help, or land.",
    reference: "TP 12880 AGK: human factors, decision making",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "A pilot tries to impress friends by flying low over a cottage. The hazardous attitude is",
    options: ["resignation.", "anti-authority.", "impulsivity.", "macho."],
    answer: 3,
    explain:
      "Showing off and taking risks to impress is the macho attitude. Antidote: 'Taking chances is foolish.' It's also likely a breach of the minimum altitude rules.",
    reference: "TP 12880 AGK: human factors, decision making",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "For a crosswind landing using the wing-low (sideslip) method, the pilot",
    options: [
      "lowers the downwind wing and uses rudder into the wind.",
      "crabs into the wind and keeps the wings level to touchdown.",
      "lowers the upwind wing, with opposite rudder.",
      "uses only ailerons, and keeps the feet off the rudder.",
    ],
    answer: 2,
    explain:
      "Bank into the wind to stop the drift, and use opposite rudder to keep the longitudinal axis lined up with the runway. Touchdown is on the upwind main wheel first, and aileron into wind increases as speed decreases on the rollout.",
    reference: "TP 12880 AGK: flight operations, crosswind landings",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "When taxiing a nosewheel aeroplane in a strong quartering headwind from the left, the controls should be held with",
    options: [
      "left aileron up, elevator neutral.",
      "right aileron up and full forward elevator.",
      "ailerons neutral and full back elevator.",
      "left aileron down and full forward elevator.",
    ],
    answer: 0,
    explain:
      "Into a quartering headwind, 'turn into' the wind: control wheel left (left aileron up) keeps the upwind wing from lifting, with elevator neutral to slightly back. With a quartering tailwind, 'dive away': ailerons away from the wind and elevator forward.",
    reference: "TP 12880 AGK: flight operations, taxiing in wind",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "When going around from a landing approach with full flaps, the pilot should normally",
    options: [
      "retract all the flaps first, then apply full power.",
      "apply power, pitch up, then retract flaps in stages.",
      "keep full flaps extended all the way to circuit height.",
      "reduce the power until the airspeed starts to rise.",
    ],
    answer: 1,
    explain:
      "Power first, then attitude, then clean up gradually. Raising full flaps at low speed and height can cause a sink or stall. Carburettor heat goes off with the power increase.",
    reference: "TP 12880 AGK: flight operations, go-around",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "A ground loop is most likely in",
    options: [
      "a nosewheel aeroplane taking off on a dry runway.",
      "a tailwheel aeroplane after landing.",
      "any aeroplane flying at cruise speed in turbulence.",
      "a seaplane taxiing on glassy water.",
    ],
    answer: 1,
    explain:
      "A tailwheel aeroplane's CG is behind the main wheels, so once it starts to swing, the swing tends to increase. Crosswinds and late rudder correction make it worse; stay active on the rudder until the aircraft is stopped.",
    reference: "TP 12880 AGK: landing gear, flight operations",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "Compared with a turn coordinator, a turn-and-slip indicator",
    options: [
      "shows bank.",
      "responds to roll as well as to yaw.",
      "has no inclinometer (ball) for coordination.",
      "senses yaw only.",
    ],
    answer: 3,
    explain:
      "The turn-and-slip gyro senses yaw only. The turn coordinator's gyro is canted, so it also responds to roll and shows a turn starting sooner. Neither shows bank angle; both have a ball for coordination.",
    reference: "TP 12880 AGK: flight instruments, gyroscopic instruments",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "Position error in the airspeed indicator is caused by",
    options: [
      "errors in static pressure from airflow.",
      "temperature changes inside the instrument case.",
      "flying at high altitude in thin air.",
      "a leak in the vacuum system.",
    ],
    answer: 0,
    explain:
      "Airflow around the airframe changes the pressure at the pitot and static ports, especially at high angles of attack. Correcting IAS for position and instrument error gives calibrated airspeed (CAS), listed in the POH.",
    reference: "TP 12880 AGK: flight instruments, airspeed indicator",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "An alternator differs from a generator in that an alternator",
    options: [
      "makes AC, rectified to DC.",
      "needs no battery at all to start producing power.",
      "produces DC directly, but only above cruise RPM.",
      "drives the vacuum pump for the gyros.",
    ],
    answer: 0,
    explain:
      "Alternators produce AC that diodes turn into DC, and they put out useful power even near idle. Most alternators need some battery voltage to excite the field, so a completely dead battery can leave the alternator unable to come online.",
    reference: "TP 12880 AGK: electrical systems",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "After an off-airport landing in a cold, remote area, the greatest immediate threat to survival is usually",
    options: [
      "starvation.",
      "the lack of navigation equipment to walk out.",
      "All of the above.",
      "hypothermia.",
    ],
    answer: 3,
    explain:
      "Exposure kills far faster than hunger. Priorities: first aid, shelter and warmth, signals (ELT, fire, ground-to-air symbols), then water; food matters least in the short term. Stay with the aircraft.",
    reference: "TP 12880 AGK: survival; TC AIM SAR 3",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "Before ditching a light aeroplane in water, the pilot should normally",
    options: [
      "lower the landing gear for a softer touchdown on the water.",
      "brief, secure harnesses and unlatch a door.",
      "stall the aeroplane from about 50 ft above the water.",
      "shut down the radio to save the battery for later.",
    ],
    answer: 1,
    explain:
      "Keep the gear up (if retractable), make a Mayday call, brief passengers, secure harnesses, unlatch a door so it can't jam, and touch down slowly and level, into the wind or along the swell as conditions dictate. Put on life jackets but inflate them only outside the aircraft.",
    reference: "TP 12880 AGK: emergencies, ditching",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "Life jackets should be inflated",
    options: [
      "before the aircraft touches the water.",
      "as soon as the ditching is announced.",
      "after leaving the aircraft.",
      "only if the water is cold.",
    ],
    answer: 2,
    explain:
      "An inflated life jacket inside a flooding cabin can trap you against the ceiling and block the exit. Wear it uninflated, and inflate it once outside the aircraft.",
    reference: "TP 12880 AGK: emergencies, ditching",
  },
  {
    id: 36,
    system: SYSTEM,
    q: "Increasing the angle of attack beyond the critical angle causes",
    options: [
      "more lift, because the wing is steeper to the airflow.",
      "airflow separation and a loss of lift.",
      "induced drag to disappear completely.",
      "the centre of pressure to stay fixed in place.",
    ],
    answer: 1,
    explain:
      "Up to the critical angle (often about 15–18° for light aircraft wings), lift rises with angle of attack. Beyond it, the airflow separates from the upper surface and lift collapses: the stall.",
    reference: "TP 12880 AGK: stalls",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "With a fixed-pitch propeller, the throttle controls",
    options: [
      "the engine RPM (and power).",
      "the propeller blade angle.",
      "the mixture.",
      "the manifold pressure only, with RPM held constant.",
    ],
    answer: 0,
    explain:
      "On a fixed-pitch propeller aeroplane, the tachometer is the power indicator: the throttle sets RPM. With a constant-speed propeller, the throttle sets manifold pressure and the propeller control sets RPM.",
    reference: "TP 12880 AGK: propellers, engine controls",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "Turning the master switch off in flight in a typical light aeroplane with magnetos will",
    options: [
      "stop the engine within a few seconds.",
      "cut power to radios and electrics only.",
      "disable both magnetos at once.",
      "shut off the fuel pump on all aeroplanes.",
    ],
    answer: 1,
    explain:
      "Magnetos generate their own spark, independent of the battery and alternator, so the engine keeps running. Electrical equipment (radios, transponder, lights, electric flaps, electric gauges) loses power.",
    reference: "TP 12880 AGK: engines, ignition; electrical systems",
  },
];
