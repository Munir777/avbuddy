import type { Question } from "../../../types";

// Canada TC PPL -- Aeronautics - General Knowledge, batch 3.
// Original questions on topics not covered in batches 1 and 2. Human
// factors items are checked against the TC AIM AIR section.
const SYSTEM = "Aeronautics - General Knowledge";

export const CANADA_TC_PPL_AERONAUTICS_3_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "An advantage of tricycle landing gear over conventional (tailwheel) gear is",
    options: [
      "more propeller clearance on rough, unprepared strips.",
      "better ground stability and view over the nose.",
      "less parasite drag in flight from the smaller nose gear.",
      "lighter weight and a simpler, cheaper structure.",
    ],
    answer: 1,
    explain:
      "With the CG ahead of the main wheels, a tricycle-gear aircraft tends to straighten itself on the ground, and the level attitude gives better visibility for taxiing. Conventional gear gives more propeller clearance and less drag, and suits rough strips, but is prone to ground loops.",
    reference: "TP 12880 AGK: landing gear",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Fowler flaps differ from plain flaps in that they",
    options: [
      "move back and down, adding area as well as camber.",
      "only hinge straight down from the trailing edge.",
      "are mounted along the leading edge of the wing.",
      "reduce both lift and drag, as spoilers do.",
    ],
    answer: 0,
    explain:
      "Fowler flaps slide back and down on tracks, increasing both wing area and camber and opening a slot. They give a large increase in lift with relatively little drag in the early stages. Plain flaps only hinge down.",
    reference: "TP 12880 AGK: design of the wing, flaps",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "During refuelling, the aircraft and fuel nozzle are bonded (grounded) to",
    options: [
      "measure accurately how much fuel has been delivered.",
      "keep water and sediment out of the fuel tanks.",
      "prevent a static spark from igniting fuel vapour.",
      "stop fuel from overflowing the tank filler neck.",
    ],
    answer: 2,
    explain:
      "Flowing fuel generates static electricity. Bonding the aircraft, nozzle and fuel source equalizes the electrical charge so no spark can jump in the fuel vapour. Connect the bonding cable before opening the tank cap.",
    reference: "TP 12880 AGK: electrical system, grounding and bonding; fuel handling",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "If jet fuel is accidentally put into a piston engine designed for AVGAS, the likely result is",
    options: [
      "slightly better fuel economy, but less power at altitude.",
      "no effect at all, since the two fuels are interchangeable.",
      "easier starting in cold weather, but rough idling.",
      "detonation and possible engine failure after takeoff.",
    ],
    answer: 3,
    explain:
      "Jet fuel has very poor anti-knock properties for a spark-ignition engine. The engine may start and run on the AVGAS left in the lines, then detonate and fail after takeoff. Check fuel type, colour and smell, and watch every refuelling.",
    reference: "TP 12880 AGK: fuel types; detonation",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Pre-ignition differs from detonation in that pre-ignition",
    options: [
      "is ignition before the spark, from a hot spot.",
      "is the mixture burning normally after the spark fires.",
      "only occurs in fuel-injected engines at high power.",
      "is caused by too rich a mixture at low power.",
    ],
    answer: 0,
    explain:
      "Pre-ignition is ignition before the spark, triggered by a glowing carbon deposit, overheated plug or other hot spot. Detonation is the explosive burning of the remaining charge after normal ignition. Both are caused by overheating and can quickly damage the engine.",
    reference: "TP 12880 AGK: engines; detonation",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "An impulse coupling on a magneto",
    options: [
      "boosts the magneto's output at high RPM in cruise.",
      "gives a strong, retarded spark at cranking speed.",
      "connects the magneto to the battery for starting.",
      "cuts the ignition when the key is removed after flight.",
    ],
    answer: 1,
    explain:
      "At cranking speed, a magneto turns too slowly to make a good spark. The impulse coupling winds up a spring and snaps the magneto through, giving a strong spark that is retarded (fired later) to prevent kickback during starting.",
    reference: "TP 12880 AGK: engines, principle of the magneto",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A multi-grade oil such as 15W-50",
    options: [
      "is meant to be used only during engine break-in.",
      "must be mixed with mineral oil before it is used.",
      "flows thin when cold and protects like thick oil hot.",
      "is suitable only for operations in the summer months.",
    ],
    answer: 2,
    explain:
      "Multi-grade oil behaves like a low-viscosity oil for cold starts and like a high-viscosity oil at operating temperature, making it suitable year-round in many engines. Break-in usually uses straight mineral oil. Follow the engine manufacturer's specification.",
    reference: "TP 12880 AGK: lubricating systems, types, viscosity, grades and seasonal use",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A low-voltage warning light comes on in flight, and the ammeter shows a discharge. The usual first actions are to",
    options: [
      "check alternator switch and breaker; shed electrical load.",
      "turn the master switch off at once and leave it off.",
      "switch the magnetos to BOTH and continue normally.",
      "increase RPM to maximum and continue as planned.",
    ],
    answer: 0,
    explain:
      "An alternator problem means the battery is now powering everything. Check the alternator switch and breaker per the checklist, shed non-essential load to stretch battery life, and plan to land. The magnetos are unaffected, so the engine keeps running.",
    reference: "TP 12880 AGK: electrical system",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Most single-engine training aeroplanes, rolling to the left, rotate about which axis?",
    options: [
      "The lateral axis.",
      "The normal (vertical) axis.",
      "The propeller axis.",
      "The longitudinal axis.",
    ],
    answer: 3,
    explain:
      "Roll is movement about the longitudinal axis (nose to tail), controlled by the ailerons. Pitch is about the lateral axis (elevator), and yaw is about the normal or vertical axis (rudder). All three pass through the centre of gravity.",
    reference: "TP 12880 AGK: flight controls, aeroplane axes",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Mass balance weights on a control surface are fitted to",
    options: [
      "make the controls lighter to move.",
      "prevent control surface flutter.",
      "move the aircraft's CG forward.",
      "trim the aircraft automatically.",
    ],
    answer: 1,
    explain:
      "A weight ahead of the hinge line balances the control surface, preventing flutter: a rapid, self-feeding oscillation that can destroy the surface at high speed. Aerodynamic balances and tabs are used to lighten control forces.",
    reference: "TP 12880 AGK: static and dynamic balancing of controls",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Wingtip vortices are strongest when the aircraft is",
    options: [
      "flying fast, at a low angle of attack.",
      "flying slowly, at a high angle of attack.",
      "descending with full flaps at high speed.",
      "on the ground with the engine running.",
    ],
    answer: 1,
    explain:
      "Vortices come from air flowing around the wingtips from high pressure below to low pressure above. At high angles of attack (slow flight, takeoff, landing) the pressure difference is greatest, so vortices and induced drag are strongest.",
    reference: "TP 12880 AGK: aerofoils, wing tip vortices",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Compared with a short, broad wing, a long, narrow wing of the same area (high aspect ratio)",
    options: [
      "has more induced drag, because the wing is longer.",
      "stalls at a much lower angle of attack than a short wing.",
      "has less induced drag: better climb and glide.",
      "is used mainly on fighter aircraft for fast rolling.",
    ],
    answer: 2,
    explain:
      "High aspect ratio reduces the relative influence of the wingtip vortices, so induced drag is lower. Gliders use very high aspect ratios for long glides. Low aspect ratio wings are stronger and roll faster but have more induced drag.",
    reference: "TP 12880 AGK: design of the wing, aspect ratio",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Winglets improve performance mainly by",
    options: [
      "increasing directional stability at low airspeed.",
      "weakening wingtip vortices, cutting induced drag.",
      "adding a large amount of lift at high cruise speed.",
      "providing extra fuel storage space at the wingtips.",
    ],
    answer: 1,
    explain:
      "Winglets reduce the spillage of air around the wingtip, weakening the vortex and the induced drag, much like increasing the effective aspect ratio. The benefit is greatest in climb and cruise at higher weights.",
    reference: "TP 12880 AGK: wing tip vortices; design of the wing",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "In a steady climb at constant airspeed,",
    options: [
      "thrust exceeds drag, balancing drag plus part of weight.",
      "lift is much greater than weight, by the climb rate.",
      "thrust equals drag exactly, as in level cruise flight.",
      "the aircraft is accelerating, so it is not in equilibrium.",
    ],
    answer: 0,
    explain:
      "In a steady climb, part of the weight acts backward along the flight path, so thrust must exceed drag to balance drag plus that weight component. Lift is actually slightly less than weight in a steady climb. A steady climb is an equilibrium state, because nothing is accelerating.",
    reference: "TP 12880 AGK: forces acting on an aeroplane, equilibrium",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "With a forward CG (within limits), the aeroplane is",
    options: [
      "less stable, with lighter elevator forces than normal.",
      "more stable, with heavier elevator forces.",
      "unable to stall in any configuration or attitude.",
      "faster in cruise, with a noticeably lower fuel burn.",
    ],
    answer: 1,
    explain:
      "A forward CG gives more longitudinal stability and heavier elevator forces, and the tail must push down harder, which raises stall speed and lowers cruise speed slightly. Too far forward, there may not be enough elevator to flare for landing.",
    reference: "TP 12880 AGK: stability; effects of CG on performance",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A pilot flying VFR inadvertently enters cloud. The recommended action is to",
    options: [
      "descend steeply to get below the cloud as quickly as possible.",
      "climb at full power until clear on top of the cloud layer.",
      "level the wings on the AI and turn 180° gently on instruments.",
      "keep flying the planned route by feel until it clears.",
    ],
    answer: 2,
    explain:
      "Trust the instruments: keep the wings level, then make a gentle, coordinated turn (no more than rate one) through 180° on instruments to fly back out the way you came. Abrupt manoeuvres and flying by feel lead to spatial disorientation and loss of control.",
    reference: "TP 12880 AGK: instrument flying, loss of visual reference",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "For basic attitude instrument flying, the 'control' instruments are",
    options: [
      "the altimeter and the vertical speed indicator.",
      "the airspeed indicator and the turn coordinator.",
      "the heading indicator and the magnetic compass.",
      "the attitude indicator and the power instruments.",
    ],
    answer: 3,
    explain:
      "Attitude plus power equals performance. The pilot sets attitude on the attitude indicator and power on the tachometer or manifold pressure gauge (control instruments), then checks the result on the performance instruments: airspeed, altimeter, VSI, heading and turn.",
    reference: "TP 12880 AGK: instrument flying, control and performance instruments",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "A slip (for example a forward slip) is a useful technique to",
    options: [
      "steepen the descent without gaining airspeed.",
      "gain airspeed quickly during a climb.",
      "recover from a fully developed spin.",
      "reduce the stall speed for landing.",
    ],
    answer: 0,
    explain:
      "Crossing the controls (aileron one way, opposite rudder) presents the side of the fuselage to the airflow, adding drag and steepening the descent without increasing speed. A sideslip is also used to correct for crosswind on landing. Check the flight manual for any limits with flaps extended.",
    reference: "TP 12880 AGK: flight operations, sideslips",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Porpoising after touchdown (bouncing alternately on the nosewheel and main wheels) should usually be corrected by",
    options: [
      "pushing the nose down firmly onto the runway.",
      "applying hard, steady braking at once.",
      "pulling back sharply on each bounce.",
      "going around, then trying again.",
    ],
    answer: 3,
    explain:
      "Porpoising usually starts from touching down nosewheel first or too fast. Pilot inputs tend to get out of phase with the oscillation, making it worse and possibly collapsing the nose gear. The safest fix is to apply power and go around.",
    reference: "TP 12880 AGK: flight operations, porpoising",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Reverted rubber hydroplaning is caused by",
    options: [
      "a locked wheel skidding, with heat turning water to steam.",
      "standing water deeper than the tread at high ground speed.",
      "a thin film of water on a smooth or rubber-coated runway.",
      "slush thrown up from the nosewheel onto the main wheels.",
    ],
    answer: 0,
    explain:
      "Three types of hydroplaning: dynamic (tire lifted by standing water at high speed), viscous (a thin film on a smooth or rubber-coated surface), and reverted rubber (a locked tire skids, the heat turns water to steam and the rubber melts). Avoid locking the wheels on wet runways.",
    reference: "TP 12880 AGK: flight operations, hydroplaning",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Before starting a piston engine in very cold weather (around −20°C or colder), the usual practice is to",
    options: [
      "prime heavily and crank continuously until it fires.",
      "preheat the engine (and battery if possible).",
      "use extra carburettor heat during the start.",
      "start at full throttle to warm the engine quickly.",
    ],
    answer: 1,
    explain:
      "Cold oil barely flows and the battery is weak, so starting a cold-soaked engine causes heavy wear and can fail outright. Preheating, as the manufacturer recommends, protects the engine. Over-priming can cause an induction fire.",
    reference: "TP 12880 AGK: winter operations; TC AIM AIR 2.12",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "An aeroplane's moment is 86 350 lb-in and its weight is 2 090 lb. If 30 lb of fuel at an arm of 48 in is burned, the new CG is about",
    options: [
      "41.6 in.",
      "41.3 in.",
      "40.9 in.",
      "41.2 in.",
    ],
    answer: 3,
    explain:
      "New moment = 86 350 − (30 × 48) = 84 910 lb-in. New weight = 2 060 lb. CG = 84 910 ÷ 2 060 ≈ 41.2 in. Because the fuel arm (48 in) is aft of the CG, burning it moves the CG slightly forward.",
    reference: "TP 12880 AGK: weight and balance, CG calculation",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Zero fuel weight is",
    options: [
      "the weight of the aircraft with full fuel but no occupants.",
      "the maximum takeoff weight minus the usable fuel.",
      "the weight of the loaded aircraft without any usable fuel.",
      "the basic empty weight minus the unusable fuel.",
    ],
    answer: 2,
    explain:
      "Zero fuel weight is the loaded weight (empty weight, crew, passengers, baggage and cargo) with no usable fuel. Some aircraft have a maximum zero fuel weight, limiting what can be loaded in the cabin, because weight in the fuselage bends the wing more than fuel in the wings.",
    reference: "TP 12880 AGK: weight and balance, zero fuel weight",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "An overloaded aeroplane will have",
    options: [
      "a shorter takeoff run, because of greater wheel traction.",
      "a lower stall speed, because of greater wing loading.",
      "a higher stall speed, longer runs and poorer climb.",
      "improved stability and gust handling in all conditions.",
    ],
    answer: 2,
    explain:
      "Extra weight raises the stall speed and takeoff and landing speeds, lengthens the takeoff and landing roll, reduces climb performance and range, and can overstress the structure in turbulence or manoeuvres. The CG may also be outside limits.",
    reference: "TP 12880 AGK: effects of weight on performance",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Joint Rescue Coordination Centres (JRCCs) in Canada are located in",
    options: [
      "Victoria, Trenton and Halifax.",
      "Vancouver, Winnipeg and Montreal.",
      "Ottawa only.",
      "every province's capital city.",
    ],
    answer: 0,
    explain:
      "Canada's aeronautical search and rescue is coordinated by JRCCs in Victoria, Trenton and Halifax, each covering a large region. They are alerted by overdue flight plans or itineraries, ELT signals, and distress calls.",
    reference: "TC AIM SAR 2",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "Carbon monoxide causes hypoxia mainly because it",
    options: [
      "blocks the airways, so less air reaches the lungs.",
      "makes the blood too thin to carry red blood cells.",
      "slows the heart rate, so blood flow to the brain drops.",
      "binds to haemoglobin far more readily than oxygen.",
    ],
    answer: 3,
    explain:
      "CO binds to haemoglobin about 200 times more readily than oxygen, so less oxygen reaches the tissues (anaemic or hypaemic hypoxia). Smokers already carry some CO, which lowers their altitude tolerance. Symptoms include headache, dizziness and drowsiness.",
    reference: "TC AIM AIR 3.2.2",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "During descent, a pilot feels increasing ear pain and pressure. The best action is to",
    options: [
      "climb at once to a high altitude and stay there.",
      "swallow, yawn or use a gentle Valsalva; descend slower.",
      "descend faster to get the discomfort over with quickly.",
      "take an antihistamine in flight to clear the ears.",
    ],
    answer: 1,
    explain:
      "On descent, air must flow back into the middle ear through the Eustachian tube. Swallowing, yawning or a gentle Valsalva (pinch nose, gently blow) helps, and a slower descent gives time to equalize. Flying with a cold makes this much harder and can cause serious ear damage.",
    reference: "TP 12880 AGK: human factors, gas expansion effects",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "After a prolonged turn in cloud, a pilot rolls level and immediately feels a turn in the opposite direction, then banks back into the original turn. This is",
    options: [
      "the leans, which can lead to a 'graveyard spiral'.",
      "hypoxia.",
      "a somatogravic illusion caused by acceleration.",
      "a normal sensation that can be safely followed.",
    ],
    answer: 0,
    explain:
      "The inner ear adapts to a steady turn, so rolling out feels like turning the other way. A pilot who follows that feeling re-enters the original turn, loses altitude, and pulls back, tightening a spiral dive. Trust the attitude indicator.",
    reference: "TP 12880 AGK: human factors, orientation and disorientation",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "On a hot day, a pilot working on the ramp before a long flight should be especially careful to",
    options: [
      "avoid drinking water, to reduce bathroom breaks in flight.",
      "drink coffee instead of water to stay alert on the ramp.",
      "stay hydrated, since dehydration impairs judgment.",
      "skip meals, since digestion makes pilots sleepy.",
    ],
    answer: 2,
    explain:
      "Heat and dehydration cause fatigue, headache, and slower, poorer decisions, often before the pilot feels thirsty. Drink water regularly, avoid relying on caffeine, and eat properly before flying.",
    reference: "TP 12880 AGK: the pilot and the operating environment, heat and cold",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "A pilot feels pressure from passengers to fly in marginal weather to get to an event. A good defence is",
    options: [
      "personal minimums set in advance, and a readiness to cancel.",
      "taking off as planned and deciding in the air if needed.",
      "letting the most experienced passenger make the decision.",
      "flying lower than planned to stay under the cloud base.",
    ],
    answer: 0,
    explain:
      "Peer pressure and schedule pressure are major accident factors. Personal minimums decided in advance, without pressure, give a clear go/no-go standard. Tell passengers early that the flight may be delayed or cancelled for weather.",
    reference: "TP 12880 AGK: interpersonal relations; peer group pressures and goal conflicts",
  },
];
