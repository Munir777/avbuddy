import type { Question } from "../../../types";

// Canada TC PPL -- Aeronautics - General Knowledge.
// Covers the five TP 12880 sub-areas: airframes, engines and systems; theory
// of flight; flight instruments; flight operations (incl. weight and
// balance, performance, wake turbulence); and human factors.
// Original questions. Topic coverage was guided by a student's personal
// PPL study notes, but every fact was checked independently (several
// statements in those notes were wrong and were not used). Human-factors,
// wake-turbulence and winter-operations items are checked against the
// TC AIM AIR section (October 2026 edition); the rest is standard
// aeronautical theory. Not transcribed or adapted from any commercial
// test-prep publisher.
const SYSTEM = "Aeronautics - General Knowledge";

export const CANADA_TC_PPL_AERONAUTICS_QUESTIONS: Question[] = [
  // ---- Airframes, engines and systems ----
  {
    id: 1,
    system: SYSTEM,
    q: "In a semi-monocoque fuselage, the loads are carried by",
    options: [
      "a welded steel-tube truss alone, with the fabric or skin covering carrying no load at all.",
      "formers and stringers, with a stressed skin that carries part of the load.",
      "the skin alone, with no internal formers or stringers anywhere in the structure.",
      "a single main spar running the full length of the fuselage from nose to tail.",
    ],
    answer: 1,
    explain:
      "Semi-monocoque construction uses formers (bulkheads) and stringers to give shape and strength, with a stressed skin that shares the load. A truss carries all loads in the tubes, and true monocoque relies mainly on the skin.",
    reference: "TP 12880 AGK: airframes, types of construction",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "In the four-stroke cycle, both the intake and exhaust valves are closed during",
    options: [
      "the intake and exhaust strokes.",
      "the intake and compression strokes.",
      "the compression and power strokes.",
      "the power and exhaust strokes.",
    ],
    answer: 2,
    explain:
      "Intake: intake valve open. Compression: both closed. Power: both closed, as the burning mixture pushes the piston down. Exhaust: exhaust valve open. The crankshaft turns twice per complete cycle, and the camshaft once.",
    reference: "TP 12880 AGK: engines, four-stroke cycle",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Aircraft piston engines use magnetos for ignition because magnetos",
    options: [
      "are powered by the battery, so they keep working even if the alternator fails in flight.",
      "produce a stronger, hotter spark, but only while the master switch is selected on.",
      "need no outside power, so the engine keeps running if the electrical system fails.",
      "make the engine easier to start by injecting a little extra fuel into each cylinder.",
    ],
    answer: 2,
    explain:
      "A magneto generates its own high-voltage current from engine rotation and needs neither the battery nor the alternator. Two independent magnetos, each firing one of two plugs per cylinder, give redundancy and more complete combustion. Because a magneto is live whenever the propeller turns, a broken P-lead (ground wire) leaves it hot even with the switch off.",
    reference: "TP 12880 AGK: engines, magneto and dual ignition",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "As an aircraft with a carburettor climbs without the pilot adjusting the mixture, the mixture becomes",
    options: [
      "leaner, because less fuel can flow through the carburettor jets at altitude.",
      "richer, because the air gets less dense while fuel flow stays about the same.",
      "unchanged, because the carburettor automatically compensates for altitude.",
      "leaner at first, and then richer once the aircraft climbs above 5 000 ft.",
    ],
    answer: 1,
    explain:
      "The carburettor meters fuel by volume of air, but air density drops with altitude, so the fuel-to-air ratio by weight rises: the mixture gets richer. Leaning restores the correct ratio, saves fuel, and prevents rough running and plug fouling. At high density-altitude aerodromes, leaning for best power before takeoff may be needed.",
    reference: "TP 12880 AGK: carburation, mixture control",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Carburettor icing",
    options: [
      "can only form when the outside air temperature is below 0°C, as with airframe ice.",
      "is most likely at full power, when the throttle valve is fully open to the airflow.",
      "cannot occur in clear air, because it needs visible moisture such as cloud or rain.",
      "can form well above freezing outside, especially in humid air at reduced power.",
    ],
    answer: 3,
    explain:
      "Fuel evaporation and the pressure drop in the venturi can cool the air inside the carburettor by 20°C or more, so ice can form at outside temperatures up to about +30°C in humid air. It is most likely at partial throttle, as in descent or circuit work, and can form in clear air. MOGAS makes it more likely.",
    reference: "TP 12880 AGK: carburettor icing; TP 10737",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "In a fixed-pitch propeller aircraft, the first sign of carburettor ice is usually",
    options: [
      "a drop in RPM.",
      "a rise in oil pressure.",
      "a rise in RPM.",
      "a drop in oil temperature.",
    ],
    answer: 0,
    explain:
      "Ice restricts the airflow, so a fixed-pitch engine loses RPM (with a constant-speed propeller, manifold pressure drops instead). Applying full carb heat often makes the engine run rougher at first as the ice melts and passes through. That is not a reason to remove the heat.",
    reference: "TP 12880 AGK: use of carb heat",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Applying carburettor heat",
    options: [
      "leans the mixture and increases engine power.",
      "has no effect on the mixture, only on the temperature of the intake air.",
      "filters the intake air more effectively, which is why it is used for dusty runways.",
      "enriches the mixture and reduces engine power slightly.",
    ],
    answer: 3,
    explain:
      "Hot air is less dense, so the same fuel flow with less air mass gives a richer mixture and a small loss of power. Carb heat air also bypasses the air filter, so it should not be used on the ground in dusty conditions except as needed for checks.",
    reference: "TP 12880 AGK: carb heat and its effect on mixture",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Compared with a carburettor, a fuel-injected engine",
    options: [
      "avoids fuel-vaporization icing, but can still suffer impact ice at the air intake.",
      "is completely immune to every form of induction icing, so carb heat is not needed.",
      "is more prone to induction ice, because the injector nozzles cool the intake air.",
      "cannot experience vapour lock at all, because the fuel is injected under pressure.",
    ],
    answer: 0,
    explain:
      "With no carburettor venturi, fuel-vaporization icing does not occur, but impact ice can still block the air intake or filter, which is why fuel-injected engines have an alternate air source. Vapour lock can affect any fuel system and is a known hot-start problem on injected engines.",
    reference: "TP 12880 AGK: fuel injection, icing and alternate air",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Detonation in a piston engine is most likely to be caused by",
    options: [
      "a mixture that is too rich for the power setting, especially during the climb.",
      "lower-grade fuel than specified, or too lean a mixture at high power.",
      "leaving the carburettor heat on for the whole cruise portion of the flight.",
      "flying with the cowl flaps fully open in very cold winter weather.",
    ],
    answer: 1,
    explain:
      "Detonation is the explosive, uncontrolled burning of the mixture after the spark. It is caused by excessive cylinder temperature and pressure, typically from low-grade fuel, over-leaning at high power, or overheating. A richer mixture, lower power and more cooling (open cowl flaps) help prevent it.",
    reference: "TP 12880 AGK: detonation, causes and effects",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "100LL aviation gasoline is dyed",
    options: [
      "green.",
      "red.",
      "clear or straw-coloured.",
      "blue.",
    ],
    answer: 3,
    explain:
      "100LL (low lead) is blue. 100/130 is green and is now rare. Jet fuel is clear to straw-coloured. Checking colour, smell and the fuel sample for water and sediment is part of every preflight.",
    reference: "TP 12880 AGK: fuel types, colour and properties",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Using a standard weight of 6 lb per US gallon, 40 US gallons of AVGAS weighs",
    options: [
      "240 lb.",
      "280 lb.",
      "160 lb.",
      "300 lb.",
    ],
    answer: 0,
    explain:
      "40 US gal × 6 lb/US gal = 240 lb. Jet fuel is heavier (about 6.7 lb/US gal). Fuel becomes denser as it gets colder, but 6 lb is the standard planning value for AVGAS.",
    reference: "TP 12880 AGK: fuel density and weight",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Which is NOT one of the main functions of engine oil?",
    options: [
      "Cooling internal engine parts.",
      "Sealing between the piston rings and the cylinder walls.",
      "Raising the octane rating of the fuel.",
      "Cleaning, by carrying away contaminants to the filter.",
    ],
    answer: 2,
    explain:
      "Engine oil lubricates, cools, seals and cleans. Fuel octane rating has nothing to do with the oil. Oil grade and viscosity must suit the season and the engine manufacturer's specifications.",
    reference: "TP 12880 AGK: lubricating systems and oils",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A turbocharger differs from a gear-driven supercharger in that a turbocharger",
    options: [
      "is driven by exhaust gases rather than mechanically by the crankshaft.",
      "only works below about 5 000 ft, where the air is still dense enough.",
      "takes more power directly from the crankshaft than a supercharger does.",
      "removes the need for any mixture control or leaning at high altitude.",
    ],
    answer: 0,
    explain:
      "A turbocharger uses exhaust energy to drive a turbine that compresses the intake air, so it lets the engine keep sea-level manifold pressure to higher altitudes. The waste gate controls how much exhaust goes through the turbine. A supercharger is driven directly from the crankshaft and absorbs some engine power.",
    reference: "TP 12880 AGK: engines, turbocharging",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "In flight, the ammeter shows a steady discharge (negative reading). This most likely means",
    options: [
      "the battery is fully charged, so the alternator has switched itself off normally.",
      "the alternator is not supplying the load, which is coming from the battery.",
      "the magnetos are drawing too much current from the main electrical bus.",
      "the voltage regulator is overcharging the battery and must be reset in flight.",
    ],
    answer: 1,
    explain:
      "On a centre-zero ammeter, positive means the alternator is charging the battery and negative means the battery is supplying the load. A steady discharge usually means an alternator or regulator failure: reduce the electrical load and plan to land, since the battery will only last a limited time. The magnetos do not draw on the electrical system.",
    reference: "TP 12880 AGK: electrical system, ammeter and loadmeter",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "In a typical training aircraft, the attitude and heading indicators are vacuum-driven, while the turn coordinator is electric. The reason is",
    options: [
      "electric gyros are too heavy for the larger instruments.",
      "the turn coordinator needs a higher rotor speed than vacuum can provide.",
      "it is cheaper to power one instrument by electricity than three by vacuum.",
      "a failure of one power source does not take out all the gyro instruments.",
    ],
    answer: 3,
    explain:
      "Splitting gyro instruments between vacuum and electric power means a vacuum pump failure still leaves the turn coordinator, and an electrical failure still leaves the attitude and heading indicators. A vacuum failure (partial panel) is a classic emergency scenario.",
    reference: "TP 12880 AGK: other aircraft systems, vacuum; flight instruments, power sources",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "On a constant-speed propeller, the propeller control directly selects",
    options: [
      "the manifold pressure, which the governor then holds by adjusting the throttle.",
      "the RPM, which the governor holds by changing the blade angle.",
      "a fixed blade angle that does not change once the aircraft is airborne.",
      "the mixture strength for best power, through a linkage to the carburettor.",
    ],
    answer: 1,
    explain:
      "The propeller lever sets the desired RPM, and the governor changes blade pitch to hold it as airspeed and power change. The throttle sets manifold pressure. Fine pitch (high RPM) is used for takeoff, and coarse pitch (lower RPM) for cruise.",
    reference: "TP 12880 AGK: propellers, fixed and variable pitch",
  },

  // ---- Theory of flight ----
  {
    id: 17,
    system: SYSTEM,
    q: "Angle of attack is the angle between",
    options: [
      "the chord line of the wing and the relative airflow.",
      "the wing chord line and the longitudinal axis of the aircraft.",
      "the longitudinal axis and the horizon.",
      "the flight path and the horizon.",
    ],
    answer: 0,
    explain:
      "Angle of attack is measured between the chord line and the relative airflow. The angle between the chord and the longitudinal axis is the angle of incidence, fixed when the wing is built. Pitch attitude (axis versus horizon) is not the same as angle of attack, which is why a wing can stall in any attitude.",
    reference: "TP 12880 AGK: aerofoils, relative airflow and angle of attack",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "As airspeed increases in level flight, induced drag",
    options: [
      "increases, along with parasite drag.",
      "stays the same, since it depends only on weight.",
      "decreases, while parasite drag increases.",
      "increases, while parasite drag decreases.",
    ],
    answer: 2,
    explain:
      "Induced drag is a by-product of lift and is greatest at low speed and high angle of attack. Parasite drag (form, skin friction, interference) increases with the square of speed. Total drag is lowest where the two are equal, at the speed for best lift/drag ratio, which is also the best glide speed.",
    reference: "TP 12880 AGK: drag, induced and parasite",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "An aeroplane stalls at 50 KIAS in straight and level flight. In a level 60° banked turn, it will stall at about",
    options: [
      "50 KIAS, since stall speed depends only on weight.",
      "71 KIAS.",
      "100 KIAS.",
      "60 KIAS.",
    ],
    answer: 1,
    explain:
      "A level 60° turn produces a load factor of 2. Stall speed increases with the square root of the load factor: 50 × √2 ≈ 71 KIAS. Doubling the stall speed (100 kt) is a common mistake: the square root is what matters.",
    reference: "TP 12880 AGK: relationship of load factor to stalling speed",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "The positive limit load factor for an aeroplane certified in the normal category is",
    options: [
      "2.0 g.",
      "4.4 g.",
      "6.0 g.",
      "3.8 g.",
    ],
    answer: 3,
    explain:
      "Normal category: +3.8 g / −1.52 g. Utility: +4.4 g / −1.76 g. Aerobatic: +6.0 g / −3.0 g. The structure is designed with a 1.5 safety factor to the ultimate load, but exceeding the limit load can cause permanent damage.",
    reference: "TP 12880 AGK: structural limitations; normal and utility category",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Manoeuvring speed (Va)",
    options: [
      "is lower at lighter weights, so the pilot should use a lower value when light.",
      "is the same at every weight and is shown on the ASI by the top of the green arc.",
      "is higher at lighter weights, because a lighter aircraft is structurally stronger.",
      "is the maximum speed at which the flaps may be extended or left extended.",
    ],
    answer: 0,
    explain:
      "Va is the speed below which full, abrupt control use (or a strong gust) will stall the wing before exceeding the limit load factor. A lighter aircraft stalls at a lower speed, so Va decreases with weight. It is not marked on the airspeed indicator; the top of the green arc is Vno.",
    reference: "TP 12880 AGK: manoeuvring speed (Va)",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Ground effect",
    options: [
      "increases induced drag, so more power is needed to stay airborne near the runway.",
      "has no noticeable effect on a light aircraft, even when flying below 50 ft AGL.",
      "cuts induced drag, so an aircraft can lift off before it can climb out of it.",
      "only occurs over water or smooth ice, where the surface is perfectly flat.",
    ],
    answer: 2,
    explain:
      "Within about one wingspan of the surface (strongest below half a span), the ground restricts the downwash and wingtip vortices, reducing induced drag. An overloaded aircraft, or one at high density altitude, may lift off in ground effect and then be unable to climb once it leaves it. It also causes floating on landing.",
    reference: "TP 12880 AGK: ground effect",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "The tendency of a propeller-driven aeroplane to yaw left in a nose-high, high-power attitude (P-factor) is caused by",
    options: [
      "gyroscopic precession when the tail is raised during the takeoff roll in a taildragger.",
      "the descending blade having a greater angle of attack than the ascending one.",
      "the spiralling slipstream striking the right side of the fin and rudder.",
      "engine torque rolling the aircraft to the right as power is increased.",
    ],
    answer: 1,
    explain:
      "In a nose-high attitude, the descending (right) blade, on a propeller turning clockwise from the cockpit, meets the air at a greater angle of attack and produces more thrust than the ascending blade. The thrust is asymmetric and the aircraft yaws left. Torque, slipstream and gyroscopic precession are separate left-turning tendencies.",
    reference: "TP 12880 AGK: propellers, asymmetric thrust",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Washout in a wing means",
    options: [
      "the angle of incidence is greater at the tip than at the root, so the tip stalls first.",
      "the wing is swept back so that compressibility effects are delayed at high speed.",
      "the wing tips are angled upward from the root to increase lateral stability.",
      "the angle of incidence is smaller at the tip than at the root, so the root stalls first.",
    ],
    answer: 3,
    explain:
      "Washout twists the wing so the tip meets the air at a smaller angle than the root. The root stalls first, and the ailerons near the tips stay effective at the stall. Upward-angled wings are dihedral.",
    reference: "TP 12880 AGK: design of the wing, wash in / wash out",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Dihedral contributes mainly to",
    options: [
      "lateral stability (about the longitudinal axis).",
      "longitudinal stability (about the lateral axis).",
      "directional stability (about the normal axis).",
      "reducing induced drag at high speed.",
    ],
    answer: 0,
    explain:
      "When a wing drops, the aircraft sideslips toward it, and dihedral gives the lower wing a higher angle of attack, rolling the aircraft back toward level. Lateral (roll) stability is about the longitudinal axis. Longitudinal (pitch) stability is about the lateral axis and comes mainly from the horizontal tail and CG position.",
    reference: "TP 12880 AGK: stability, longitudinal, lateral and directional",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "Adverse yaw in a turn entry is caused by",
    options: [
      "the up-going aileron producing more lift than the down-going aileron.",
      "the extra induced drag of the down-going aileron on the rising wing.",
      "torque from the engine pulling the nose into the turn.",
      "too much rudder being used for the bank angle.",
    ],
    answer: 1,
    explain:
      "The wing with the down-going aileron produces more lift and more induced drag, so the nose yaws away from the turn. Differential ailerons and Frise ailerons reduce it, and coordinated rudder corrects it. Too much rudder causes a skid, which is a different error.",
    reference: "TP 12880 AGK: flight controls, adverse yaw and aileron drag",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "Extending flaps on approach",
    options: [
      "increases lift and reduces drag, allowing a flatter approach at a higher speed.",
      "raises the stall speed, so the whole approach must be flown faster than normal.",
      "has no effect on the stall speed, only on the descent angle and the view ahead.",
      "adds lift and drag, lowers stall speed, and allows a steeper approach.",
    ],
    answer: 3,
    explain:
      "Flaps increase camber (and on some types wing area), raising the maximum lift coefficient and so lowering stall speed. They also add drag, which allows a steeper descent without building speed, and usually give better forward visibility. Flap extension often causes a nose-up pitch change that must be trimmed.",
    reference: "TP 12880 AGK: design of the wing, flaps",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "Compared with a forward CG, an aft CG (within limits) generally gives",
    options: [
      "greater stability, a higher stall speed and a slower cruise.",
      "less stability, a lower stall speed and a slightly higher cruise speed.",
      "greater stability and easier spin recovery.",
      "no change in handling, as long as the aircraft is within weight limits.",
    ],
    answer: 1,
    explain:
      "An aft CG needs less down-force from the tail, so the wing carries less load: stall speed is a little lower and cruise a little faster. But longitudinal stability is reduced, the controls are lighter and stall and spin recovery can be harder. Beyond the aft limit, recovery may be impossible.",
    reference: "TP 12880 AGK: effects of change of CG on performance",
  },

  // ---- Flight instruments ----
  {
    id: 29,
    system: SYSTEM,
    q: "Which instruments use the static source?",
    options: [
      "Altimeter, vertical speed indicator and airspeed indicator.",
      "Altimeter and vertical speed indicator only.",
      "Airspeed indicator only.",
      "Attitude indicator, heading indicator and turn coordinator.",
    ],
    answer: 0,
    explain:
      "The altimeter and VSI use only static pressure. The airspeed indicator uses both pitot (total) and static pressure and measures the difference. The attitude indicator, heading indicator and turn coordinator are gyro instruments.",
    reference: "TP 12880 AGK: pitot static system",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "The pitot tube's ram-air inlet and drain hole both become blocked by ice, but the static port stays open. In a climb, the airspeed indicator will",
    options: [
      "drop to zero, because the trapped pressure leaks out through the drain.",
      "read lower than the actual airspeed throughout the climb.",
      "read correctly, since the static source is still clear of ice.",
      "read higher as altitude increases, acting like an altimeter.",
    ],
    answer: 3,
    explain:
      "With pressure trapped in the pitot line, static pressure falls as the aircraft climbs, so the difference grows and the ASI over-reads; in a descent it under-reads. If only the ram inlet is blocked and the drain is open, the trapped pressure leaks away and the ASI drops toward zero.",
    reference: "TP 12880 AGK: pitot static system, errors",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "If the static port becomes completely blocked in flight,",
    options: [
      "the altimeter and VSI freeze, and the ASI errs whenever altitude changes.",
      "only the airspeed indicator is affected; the altimeter and VSI work normally.",
      "the altimeter keeps working normally, because it has its own sealed source.",
      "the VSI shows a constant rate of climb until the blockage clears itself.",
    ],
    answer: 0,
    explain:
      "With static pressure trapped, the altimeter stays at the altitude where the blockage happened and the VSI shows zero. The ASI under-reads in a climb and over-reads in a descent. Using the alternate static source (often in the cabin) restores readings with small errors.",
    reference: "TP 12880 AGK: pitot static system, alternate static",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "On the airspeed indicator, the lower limit of the white arc represents",
    options: [
      "Vs1, the stall speed in the clean configuration at maximum weight.",
      "Vfe, the maximum speed with the flaps extended.",
      "Vso, the stall speed in the landing configuration.",
      "Vx, the best angle of climb speed with flaps up.",
    ],
    answer: 2,
    explain:
      "White arc: from Vso (bottom) to Vfe (top). Green arc: from Vs1 (bottom) to Vno (top). Yellow arc: caution range, smooth air only. Red line: Vne. Vx and Vy are not marked by arcs.",
    reference: "TP 12880 AGK: airspeed indicator markings",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "Indicated stall speed, compared with true stall speed, as altitude increases:",
    options: [
      "both stay the same, since the wing always stalls at the same angle of attack.",
      "indicated stall speed stays about the same, while true stall speed increases.",
      "indicated stall speed increases, while true stall speed stays the same.",
      "both decrease, because there is less air to support the wing at altitude.",
    ],
    answer: 1,
    explain:
      "The wing responds to dynamic pressure, which is what the ASI measures, so a given aircraft stalls at about the same indicated airspeed at any altitude. Because the air is thinner, that IAS represents a higher TAS, so the true stall speed (and ground speed on landing) rises with altitude.",
    reference: "TP 12880 AGK: indicated and true stalling speed",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "If the pilot sets an altimeter setting that is higher than the actual setting, the altimeter will read",
    options: [
      "lower than the actual altitude.",
      "correctly, provided the temperature is standard.",
      "higher than the actual altitude.",
      "zero on the ground, regardless of elevation.",
    ],
    answer: 2,
    explain:
      "Increasing the value in the altimeter-setting window raises the reading (about 1 000 ft per inch of mercury). Too high a setting makes the altimeter over-read, putting the aircraft lower than it shows, which is the dangerous direction.",
    reference: "TP 12880 AGK: altimeter, principles of operation and errors",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "The vertical speed indicator",
    options: [
      "shows the exact rate of climb instantly, with no lag at all.",
      "uses pitot pressure from the ram-air tube to measure the rate.",
      "needs electrical power and will fail along with the alternator.",
      "shows the trend at once, but the exact rate lags by seconds.",
    ],
    answer: 3,
    explain:
      "The VSI compares static pressure in the case, which leaks through a calibrated orifice, with static pressure in the capsule. It shows the direction of change quickly, but the rate takes about 6 to 9 seconds to stabilize. Abrupt pitch changes can briefly reverse the indication.",
    reference: "TP 12880 AGK: vertical speed indicator, errors and lag",
  },
  {
    id: 36,
    system: SYSTEM,
    q: "The heading indicator should be checked against the magnetic compass about every 15 minutes because",
    options: [
      "it is unaffected by turning errors, so it can only drift on the ground.",
      "precession from bearing friction and earth rotation makes it drift.",
      "it is driven by the compass and loses accuracy when the compass swings.",
      "its gyro speed, and so its accuracy, changes with engine RPM in flight.",
    ],
    answer: 1,
    explain:
      "The heading indicator has no magnetic sense. Gyro precession, from friction and from the earth's rotation (apparent drift), makes it wander. It must be aligned with the magnetic compass in straight, unaccelerated flight and rechecked about every 15 minutes.",
    reference: "TP 12880 AGK: heading indicator, errors",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "In a turn, the ball of the turn coordinator is displaced toward the inside (low wing) of the turn. The aircraft is",
    options: [
      "skidding; reduce rudder in the direction of the turn to centre the ball.",
      "in a coordinated turn, so no correction is needed at all.",
      "slipping; add rudder toward the ball, or reduce the bank.",
      "slipping; add opposite rudder away from the ball to centre it.",
    ],
    answer: 2,
    explain:
      "Ball toward the low wing means a slip: not enough rudder for the bank. 'Step on the ball': add rudder on the side the ball is on, or reduce bank. In a skid there is too much rudder, and the ball goes to the outside of the turn.",
    reference: "TP 12880 AGK: turn coordinator, slip and skid",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "Using the rule of thumb, the bank angle for a rate-one turn at 100 KTAS is about",
    options: [
      "10°.",
      "30°.",
      "25°.",
      "17°.",
    ],
    answer: 3,
    explain:
      "A rate-one (standard rate) turn is 3° per second, 360° in 2 minutes. Rule of thumb: bank ≈ (speed in knots ÷ 10) + 7 = 10 + 7 = 17°. Higher airspeed needs more bank for the same rate of turn.",
    reference: "TP 12880 AGK: turn and bank indicator / turn coordinator",
  },
  {
    id: 39,
    system: SYSTEM,
    q: "In a nose-high unusual attitude with airspeed decreasing, the correct recovery is to",
    options: [
      "add power, lower the nose to stop the speed decay, then level the wings.",
      "reduce power to idle and pull back to raise the nose further.",
      "level the wings first, then reduce power, then lower the nose.",
      "hold the attitude and wait for the airspeed to stabilize by itself.",
    ],
    answer: 0,
    explain:
      "Nose-high and slowing: add power and lower the nose to prevent a stall, then level the wings and return to cruise. Nose-low and accelerating is the opposite: reduce power, level the wings first (pulling with a bank tightens the spiral), then raise the nose.",
    reference: "TP 12880 AGK: instrument flying, unusual attitudes and recoveries",
  },
  {
    id: 40,
    system: SYSTEM,
    q: "In the northern hemisphere, the magnetic compass gives a correct reading only when the aircraft is",
    options: [
      "turning at a standard rate.",
      "accelerating on a north or south heading.",
      "in a steep turn through north.",
      "in straight, unaccelerated flight.",
    ],
    answer: 3,
    explain:
      "Because of magnetic dip, the compass suffers turning errors (lagging on turns from north, leading from south) and acceleration errors (on east and west headings). It is only reliable in straight, unaccelerated flight, which can include a steady climb or descent.",
    reference: "TP 12880 AGK: magnetic compass, magnetic dip and errors",
  },

  // ---- Flight operations, weight and balance, performance ----
  {
    id: 41,
    system: SYSTEM,
    q: "An aircraft's empty weight is 1 450 lb at an arm of 39.0 in. It is loaded with 340 lb of front-seat occupants at 37.0 in, 240 lb of fuel at 48.0 in, and 60 lb of baggage at 95.0 in. The centre of gravity is at about",
    options: [
      "39.0 in aft of datum.",
      "41.3 in aft of datum.",
      "43.5 in aft of datum.",
      "37.9 in aft of datum.",
    ],
    answer: 1,
    explain:
      "Moments: 1 450 × 39 = 56 550; 340 × 37 = 12 580; 240 × 48 = 11 520; 60 × 95 = 5 700. Total moment = 86 350 lb-in. Total weight = 2 090 lb. CG = 86 350 ÷ 2 090 ≈ 41.3 in aft of datum. CG is always total moment divided by total weight.",
    reference: "TP 12880 AGK: weight and balance, locating CG",
  },
  {
    id: 42,
    system: SYSTEM,
    q: "Useful load is",
    options: [
      "the weight of the usable fuel and oil only, as listed in the flight manual.",
      "the maximum landing weight minus the zero fuel weight of the aircraft.",
      "the maximum takeoff weight minus the basic empty weight.",
      "the basic empty weight plus the weight of the pilot and the full fuel load.",
    ],
    answer: 2,
    explain:
      "Useful load = maximum takeoff weight − basic empty weight. It is shared among crew, passengers, baggage and usable fuel; filling the tanks reduces what can be carried in the seats and baggage area.",
    reference: "TP 12880 AGK: weight and balance terms",
  },
  {
    id: 43,
    system: SYSTEM,
    q: "An aircraft certified in both the normal and utility categories may be used for spins (where approved) only when",
    options: [
      "it is within the utility category weight and CG limits.",
      "it is flown by a pilot with more than 100 hours as PIC.",
      "it is loaded to maximum gross weight for extra stability.",
      "its CG is at the aft limit of the normal category envelope.",
    ],
    answer: 0,
    explain:
      "The utility category allows limited aerobatic manoeuvres, such as spins where the flight manual approves them, with higher load limits (+4.4 g). To use it, the aircraft must be within the utility weight and CG envelope, which is lighter and further forward than the normal category envelope.",
    reference: "TP 12880 AGK: normal and utility category",
  },
  {
    id: 44,
    system: SYSTEM,
    q: "Which change increases the takeoff distance required?",
    options: [
      "A headwind component.",
      "A dry, paved runway instead of short grass.",
      "Lower aerodrome temperature.",
      "Higher density altitude.",
    ],
    answer: 3,
    explain:
      "High density altitude (high elevation, high temperature, humidity) reduces engine power, propeller thrust and lift, so the takeoff roll is longer and the climb poorer. A headwind, a paved surface and cooler air all shorten the takeoff distance.",
    reference: "TP 12880 AGK: aircraft performance, effects of density altitude",
  },
  {
    id: 45,
    system: SYSTEM,
    q: "Vx is the speed that gives",
    options: [
      "the greatest gain in altitude per unit of time, used for an en route climb.",
      "the greatest gain in altitude over a given horizontal distance.",
      "the longest possible glide distance with the engine stopped.",
      "the lowest fuel burn per nautical mile in level cruise flight.",
    ],
    answer: 1,
    explain:
      "Vx (best angle) gives the most height over a given distance, which is what you need to clear an obstacle after takeoff. Vy (best rate) gives the most height in a given time. With altitude, Vx (IAS) increases and Vy decreases until they meet at the absolute ceiling.",
    reference: "TP 12880 AGK: best angle (Vx) and best rate of climb (Vy)",
  },
  {
    id: 46,
    system: SYSTEM,
    q: "Taking off behind a large aircraft that has just departed, a light aircraft pilot should plan to",
    options: [
      "lift off after the large aircraft's rotation point, then climb below its path.",
      "wait 30 seconds, then use the full runway length regardless of where it rotated.",
      "lift off before the large aircraft's rotation point and stay above its path.",
      "lift off at the large aircraft's touchdown point and turn onto the downwind leg.",
    ],
    answer: 2,
    explain:
      "Vortices start when the large aircraft's nosewheel lifts off. Become airborne before that point and stay at or above its flight path, or turn away from it. Following a landing large aircraft, plan to lift off after its touchdown point. Vortices sink at about 400 to 500 ft/min and level off less than 1 000 ft below.",
    reference: "TC AIM AIR 2.9",
  },
  {
    id: 47,
    system: SYSTEM,
    q: "Wake turbulence is most severe behind an aircraft that is",
    options: [
      "light, fast and in the landing configuration.",
      "heavy, slow and in a clean configuration.",
      "heavy, fast and with full flaps extended.",
      "light, slow and climbing at full power.",
    ],
    answer: 1,
    explain:
      "Vortex strength increases with weight and decreases with speed, so heavy, slow aircraft produce the strongest wakes, and a clean configuration makes them stronger still. Light winds of about 3 to 7 kt can hold the upwind vortex over the touchdown zone.",
    reference: "TC AIM AIR 2.9",
  },
  {
    id: 48,
    system: SYSTEM,
    q: "Under the clean aircraft concept, an aircraft must not take off when",
    options: [
      "frost, ice or snow is adhering to any critical surface.",
      "the outside air temperature is below −10°C.",
      "the aircraft has been parked outside overnight, even with no contamination.",
      "anti-icing fluid has been applied within the last hour.",
    ],
    answer: 0,
    explain:
      "CAR 602.11 prohibits takeoff with frost, ice or snow adhering to critical surfaces (wings, control surfaces, propellers and so on). Even a thin layer of frost can significantly reduce lift and increase stall speed. A cold-soaked wing can collect frost even when the air is above freezing.",
    reference: "CAR 602.11; TP 12880 AGK: aircraft critical surface contamination",
  },
  {
    id: 49,
    system: SYSTEM,
    q: "A Canadian Runway Friction Index (CRFI) of 0.25 indicates",
    options: [
      "a bare, dry runway with excellent braking.",
      "a 25% reduction in the landing distance.",
      "a runway closed to all aircraft traffic.",
      "very poor braking, as on an icy runway.",
    ],
    answer: 3,
    explain:
      "CRFI values run from about 0 to 1, with higher values meaning better braking; a bare, dry runway is near 1. A value around 0.25 means very slippery conditions. The TC AIM tables convert the CRFI into a recommended increase in landing distance or reduced crosswind limit.",
    reference: "TC AIM AIR 1.6",
  },
  {
    id: 50,
    system: SYSTEM,
    q: "On a PAPI with four lights, an aircraft exactly on the approach slope sees",
    options: [
      "four white lights.",
      "two white lights and two red lights.",
      "three red lights and one white light.",
      "four red lights.",
    ],
    answer: 1,
    explain:
      "Two white and two red means on the slope. More white means high (four white: well above), and more red means low (four red: well below and possibly not clear of obstacles).",
    reference: "TP 12880 AGK: flight operations, VASIS and PAPI",
  },
  {
    id: 51,
    system: SYSTEM,
    q: "Wheelbarrowing on a nosewheel aircraft is caused by",
    options: [
      "landing in a nose-high attitude with too little speed, so the tail strikes first.",
      "braking too gently after touchdown, so the aircraft rolls too far down the runway.",
      "too much weight on the nosewheel while still fast, often from forcing it down.",
      "taxiing with the elevator held fully back, which lightens the nosewheel too much.",
    ],
    answer: 2,
    explain:
      "Wheelbarrowing happens when the nosewheel carries too much load while there is still enough speed for the wing to lighten the main wheels, typically after landing too fast or pushing the nose down. Directional control can be lost. Recovery is to ease back pressure and, if necessary, go around.",
    reference: "TP 12880 AGK: flight operations, wheelbarrowing",
  },
  {
    id: 52,
    system: SYSTEM,
    q: "Dynamic hydroplaning of a rotating tire inflated to 36 psi can begin at a ground speed of about",
    options: [
      "54 kt.",
      "36 kt.",
      "81 kt.",
      "28 kt.",
    ],
    answer: 0,
    explain:
      "The minimum dynamic hydroplaning speed is about 9 × √(tire pressure in psi): 9 × √36 = 9 × 6 = 54 kt. A tire that is already not rotating (for example, a locked wheel) can hydroplane at a lower speed, roughly 7.7 × √psi.",
    reference: "TP 12880 AGK: flight operations, hydroplaning",
  },

  // ---- Human factors ----
  {
    id: 53,
    system: SYSTEM,
    q: "Without supplemental oxygen, mild hypoxia that affects all pilots is expected by about",
    options: [
      "5 000 ft ASL.",
      "18 000 ft ASL.",
      "10 000 ft ASL.",
      "25 000 ft ASL.",
    ],
    answer: 2,
    explain:
      "The TC AIM notes that by 10 000 ft ASL all pilots experience mild hypoxia and some become symptomatic, with difficulty doing routine calculations being a typical early sign. Night vision is affected at even lower altitudes. Hypoxia is insidious, because judgment goes before the pilot notices anything.",
    reference: "TC AIM AIR 3.2.1",
  },
  {
    id: 54,
    system: SYSTEM,
    q: "A pilot feels tingling in the fingers, light-headedness and rapid breathing during a stressful approach. The most likely cause and remedy are",
    options: [
      "carbon monoxide poisoning; open the windows and climb.",
      "hyperventilation; consciously slow your breathing.",
      "hypoxia; descend immediately below 5 000 ft ASL.",
      "spatial disorientation; trust the flight instruments.",
    ],
    answer: 1,
    explain:
      "Hyperventilation (over-breathing) is often triggered by anxiety and lowers carbon dioxide in the blood, causing tingling, light-headedness and visual disturbances. Slowing the breathing, or talking aloud, corrects it. Its symptoms resemble hypoxia, so if supplemental oxygen is in use, check that it is working.",
    reference: "TC AIM AIR 3.2.3",
  },
  {
    id: 55,
    system: SYSTEM,
    q: "A pilot smells exhaust fumes and develops a headache in winter with the cabin heat on. The pilot should",
    options: [
      "turn the cabin heat up to clear the windshield and continue.",
      "ignore it, since carbon monoxide has a strong, distinctive smell that would be obvious.",
      "close all vents to keep the fumes out of the cockpit.",
      "turn off the cabin heat, open fresh-air vents, and land as soon as practicable.",
    ],
    answer: 3,
    explain:
      "Cabin heat often comes from a shroud around the exhaust, so a cracked muffler can leak carbon monoxide into the cabin. CO is colourless, odourless and tasteless, so an exhaust smell is a warning that other gases are getting in. Shut off the heat, ventilate, use oxygen if available, and land.",
    reference: "TC AIM AIR 3.2.2",
  },
  {
    id: 56,
    system: SYSTEM,
    q: "After a scuba dive that did not require decompression stops, a pilot planning to fly below 8 000 ft ASL should wait at least",
    options: [
      "12 hours.",
      "4 hours.",
      "24 hours.",
      "48 hours.",
    ],
    answer: 0,
    explain:
      "The TC AIM recommends avoiding flights up to 8 000 ft ASL for 12 hours after a dive that did not need decompression stops. If decompression stops were needed, or the flight will go above 8 000 ft ASL, wait 24 hours. Nitrogen absorbed under pressure can form bubbles (the bends) at reduced cabin pressure.",
    reference: "TC AIM AIR 3.4",
  },
  {
    id: 57,
    system: SYSTEM,
    q: "An active pilot who has donated blood should not fly for at least",
    options: [
      "12 hours.",
      "48 hours.",
      "24 hours.",
      "7 days.",
    ],
    answer: 1,
    explain:
      "The TC AIM advises that active pilots should generally not donate blood, and if they do, they should wait at least 48 hours before flying. The reduced blood volume can cause faintness, particularly at altitude or under g-load.",
    reference: "TC AIM AIR 3.12",
  },
  {
    id: 58,
    system: SYSTEM,
    q: "Flying in cloud, a pilot feels the aircraft is level after a long, gradual turn, but the instruments show a steady bank. The pilot should",
    options: [
      "trust the body's sensations, since the attitude instruments have probably failed.",
      "level the wings on the instruments and trust them, despite the sensation.",
      "make a steep turn the other way to reset the balance organs in the inner ear.",
      "close the eyes briefly to let the balance organs settle, then fly by feel.",
    ],
    answer: 1,
    explain:
      "In a prolonged, gradual turn the fluid in the inner ear stops sensing rotation, so the body feels level while the aircraft is banked. This can lead to a graveyard spiral. Believe the instruments, level the wings on the attitude indicator, and do not make abrupt head or aircraft movements.",
    reference: "TP 12880 AGK: human factors, vestibular illusions",
  },
  {
    id: 59,
    system: SYSTEM,
    q: "Which over-the-counter medication guidance is correct for pilots?",
    options: [
      "Antihistamines are safe to fly with, because they are sold without a prescription.",
      "Cold medications only affect pilots who fly above 10 000 ft ASL without oxygen.",
      "Try any new medication on the ground first; many antihistamines cause drowsiness.",
      "A pilot may fly on any medication, as long as the underlying illness has passed.",
    ],
    answer: 2,
    explain:
      "Many over-the-counter drugs, especially antihistamines and some decongestants, cause drowsiness or slowed reactions, and the illness itself may make flying unsafe. Try any new medication on the ground first, check the label, and ask a Civil Aviation Medical Examiner if in doubt.",
    reference: "TP 12880 AGK: human factors, medications",
  },
  {
    id: 60,
    system: SYSTEM,
    q: "'Get-there-itis' (pressing on toward the destination despite deteriorating weather) is an example of",
    options: [
      "a hazardous attitude and goal conflict that distorts decision-making.",
      "a physiological effect of mild hypoxia at cruising altitudes.",
      "a vestibular illusion caused by prolonged turning in cloud.",
      "an acceptable risk when the pilot is familiar with the route.",
    ],
    answer: 0,
    explain:
      "Pressing on to meet a schedule or expectation is a classic goal conflict that distorts decision-making, often linked to hazardous attitudes such as invulnerability or 'resignation'. Setting personal minimums and a clear decision point before departure helps counter it.",
    reference: "TP 12880 AGK: aviation psychology, decision-making",
  },
];
