import type { Question } from "../../../types";

const SYSTEM = "Aeronautics - General Knowledge";

// Canada TC PPL -- AGK batch 10: core facts asked a second way (reverse
// questions, scenarios, "which still works", cause and effect), the way TC
// tends to re-test the same knowledge. Standard theory (TP 12880 syllabus),
// cross-checked against the FAA PHAK and TC AIM AIR.

export const CANADA_TC_PPL_AERONAUTICS_10_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Compared with the same aeroplane flown light, a heavily loaded aeroplane",
    options: [
      "stalls at a higher IAS.",
      "stalls at a lower indicated airspeed than when light.",
      "stalls at exactly the same indicated airspeed as when light.",
      "cannot stall at all, because of its extra momentum.",
    ],
    answer: 0,
    explain:
      "More weight needs more lift, so the wing reaches its critical angle of attack at a higher speed. The stall angle of attack itself doesn't change.",
    reference: "TP 12880 AGK: stalls",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Loading an aeroplane so the CG is behind the aft limit can",
    options: [
      "make it more stable and easier to recover from a spin.",
      "make recovery difficult or impossible.",
      "nothing.",
      "only affect the fuel consumption in cruise.",
    ],
    answer: 1,
    explain:
      "An aft CG shortens the tail's lever arm: pitch stability falls, the controls get light and the aeroplane may not recover from a stall or spin. A forward CG raises the stall speed and makes the nose heavy for landing.",
    reference: "TP 12880 AGK: weight and balance",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "An aeroplane lifts off in ground effect at a speed below the normal lift-off speed. As it climbs out of ground effect it may",
    options: [
      "speed up.",
      "climb more steeply than it did in ground effect.",
      "need noticeably less power to hold its speed.",
      "sink back.",
    ],
    answer: 3,
    explain:
      "Near the ground, induced drag is reduced, so an aeroplane can fly below its normal minimum speed. Leaving ground effect brings back full induced drag; without enough speed it can settle or stall. Accelerate in ground effect before climbing.",
    reference: "TP 12880 AGK: ground effect",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Taking off from an aerodrome with a high density altitude, a pilot should expect",
    options: [
      "a shorter takeoff roll.",
      "a longer takeoff roll and a lower rate of climb.",
      "no change if the indicated airspeeds are the same.",
      "more engine power.",
    ],
    answer: 1,
    explain:
      "Thin air reduces engine power, propeller thrust and wing lift. The indicated speeds for lift-off are the same, but the true speed (and ground roll) is higher, and the climb is weaker.",
    reference: "TP 12880 AGK: aircraft performance, density altitude",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Which of these REDUCES the takeoff ground roll?",
    options: [
      "Taking off uphill.",
      "Wet grass.",
      "A headwind.",
      "A higher aerodrome temperature.",
    ],
    answer: 2,
    explain:
      "A headwind lowers the ground speed needed to reach lift-off airspeed. An upslope, wet grass, soft ground, high temperature and high elevation all lengthen the roll.",
    reference: "TP 12880 AGK: takeoff performance",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Dutch roll (a combined rolling and yawing oscillation) tends to occur in aeroplanes that have",
    options: [
      "strong lateral stability and relatively weak directional stability.",
      "strong directional stability and weak lateral stability.",
      "no dihedral at all.",
      "a forward CG.",
    ],
    answer: 0,
    explain:
      "It's the opposite of spiral instability: strong dihedral effect and a relatively small fin let the aircraft wallow, the nose tracing a figure-eight. Designers balance the two; light trainers rarely show much Dutch roll.",
    reference: "TP 12880 AGK: stability",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A pilot suspects carburettor ice and applies full carburettor heat. If ice is present, the RPM will normally",
    options: [
      "rise immediately and stay higher than before.",
      "no change.",
      "drop, then rise.",
      "drop and stay low until the heat is removed.",
    ],
    answer: 2,
    explain:
      "Hot air is less dense, so power drops when heat is applied, and melting ice may make the engine run rough briefly. As the ice clears, the RPM recovers. Leave heat on fully until it does.",
    reference: "TP 12880 AGK: carburettor icing",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Using AVGAS of a lower grade than the engine manufacturer specifies can lead to",
    options: [
      "lower cylinder head temperatures.",
      "detonation and engine damage.",
      "better fuel economy.",
      "carburettor icing.",
    ],
    answer: 1,
    explain:
      "Lower-grade fuel has less resistance to detonation (explosive combustion), which causes high temperatures, power loss and engine damage. If the correct grade isn't available, a higher grade is acceptable; a lower one is not.",
    reference: "TP 12880 AGK: fuels, detonation",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "During engine start, flames appear from the induction system (an induction fire from over-priming). The usual first action, unless the POH says otherwise, is to",
    options: [
      "stop cranking immediately and leave the aircraft at once.",
      "keep cranking.",
      "pump it.",
      "switch the master off and wait for the fire to burn out.",
    ],
    answer: 1,
    explain:
      "Continued cranking (or a start) usually sucks the flames through the engine. If the fire continues, follow the POH: shut off fuel and mixture, master and magnetos off, and evacuate with an extinguisher ready. Pumping the throttle makes it worse.",
    reference: "TP 12880 AGK: emergencies, engine fire on start",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "In a typical light aeroplane, the vacuum pump fails. Which instrument will continue to work normally?",
    options: [
      "The attitude indicator.",
      "The heading indicator.",
      "The turn coordinator.",
      "None of the above; all gyros fail together.",
    ],
    answer: 2,
    explain:
      "The attitude and heading indicators are usually vacuum-driven and will slowly become unreliable. The turn coordinator is normally electric, which gives a backup for bank information. Watch the suction gauge.",
    reference: "TP 12880 AGK: gyroscopic instruments",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Many light aeroplanes use a stabilator (all-moving tailplane). Its anti-servo tab",
    options: [
      "moves opposite to the stabilator, to help the pilot move it.",
      "moves with it, adding feel.",
      "is only used to set trim while on the ground.",
      "replaces the rudder for directional control.",
    ],
    answer: 1,
    explain:
      "A stabilator is very powerful, so the anti-servo tab moves the same way as its trailing edge to resist movement and give the pilot feel. It usually doubles as the trim tab.",
    reference: "TP 12880 AGK: flight controls",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Small vanes called vortex generators are fitted on the upper surface of some wings to",
    options: [
      "reduce fuel consumption in high-speed cruise.",
      "delay flow separation.",
      "create a large part of the wing's lift by themselves.",
      "de-ice.",
    ],
    answer: 1,
    explain:
      "Each vane creates a small vortex that mixes fast-moving air into the boundary layer, so the flow stays attached to higher angles of attack. Common on STOL modifications for bush aircraft.",
    reference: "TP 12880 AGK: theory of flight, boundary layer",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "In the northern hemisphere, a pilot using only the magnetic compass wants to roll out of a turn on a heading of north. The pilot should",
    options: [
      "roll out exactly when the compass reads 360°.",
      "roll out early, before the compass reaches north.",
      "roll out after the compass passes north.",
      "fly straight and wait for the compass to settle first.",
    ],
    answer: 1,
    explain:
      "Turning toward north, the compass lags behind the turn, so roll out before it reads north (undershoot north). Toward south, it leads, so roll out after it passes south (overshoot south).",
    reference: "TP 12880 AGK: magnetic compass errors",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "As altitude increases, the time of useful consciousness without supplemental oxygen",
    options: [
      "gets shorter.",
      "gets longer.",
      "stays the same.",
      "depends only on the temperature.",
    ],
    answer: 0,
    explain:
      "TUC is the time a pilot can still act effectively after losing oxygen supply. It falls quickly with altitude, from many minutes at around 18 000 ft to well under a minute at high flight levels.",
    reference: "TC AIM AIR 3.2; TP 12880 AGK: human factors",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A nervous passenger is breathing rapidly and complains of tingling fingers and dizziness at 3 000 ft. The most likely cause and treatment is",
    options: [
      "hypoxia; the passenger needs to climb higher.",
      "hyperventilation; slow the breathing.",
      "CO.",
      "airsickness; descend immediately to a lower altitude.",
    ],
    answer: 1,
    explain:
      "Over-breathing removes too much carbon dioxide, causing tingling, dizziness and anxiety. Slowing the breathing (talking, breathing into a cupped hand) restores the balance. At 3 000 ft hypoxia is very unlikely.",
    reference: "TP 12880 AGK: human factors, hyperventilation",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "After a long, gentle turn in cloud, a pilot rolls wings level and feels as if the aircraft is turning the other way. This illusion is",
    options: [
      "the black hole effect on approach.",
      "the somatogravic illusion.",
      "the leans.",
      "autokinesis from staring at a light.",
    ],
    answer: 2,
    explain:
      "In a prolonged turn the inner ear's fluid stops signalling rotation. Rolling level then feels like a turn in the opposite direction, so the pilot may lean or bank back into the original turn. Trust the instruments.",
    reference: "TC AIM AIR 3.7; TP 12880 AGK: spatial disorientation",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "On a dark-night takeoff, the acceleration gives a pilot a false sensation of pitching up. The danger is that the pilot",
    options: [
      "overclimbs.",
      "descends into the ground.",
      "stalls in the turn after takeoff.",
      "turns the wrong way after takeoff.",
    ],
    answer: 1,
    explain:
      "The somatogravic illusion makes forward acceleration feel like a nose-up attitude. Without a visual horizon, the pilot may lower the nose toward the terrain. Fly the attitude indicator and confirm a positive climb.",
    reference: "TP 12880 AGK: visual illusions",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Flying over sloping cloud tops, a pilot may unconsciously bank to align the wings with the clouds. This illusion is called",
    options: [
      "a false horizon.",
      "autokinesis.",
      "the leans.",
      "empty-field myopia.",
    ],
    answer: 0,
    explain:
      "Sloping cloud tops, ground lights or a shoreline can be mistaken for the horizon. Cross-check the attitude indicator. Autokinesis is a stationary light that seems to move; the leans is a vestibular illusion.",
    reference: "TP 12880 AGK: visual illusions",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A pilot with a head cold descends rapidly and feels sharp ear pain that won't clear. The TC AIM advises the pilot to",
    options: [
      "continue the descent faster to get it over with.",
      "climb back toward the original altitude, clear the ears, then descend gradually.",
      "hold the breath until landing.",
      "ignore it; it always clears on the ground.",
    ],
    answer: 1,
    explain:
      "A swollen Eustachian tube can let air out on the climb but block it from returning on the descent. If swallowing, yawning or a gentle Valsalva doesn't work, climb back up (telling ATC), clear the ears, and descend slowly. Better still, don't fly with a cold.",
    reference: "TC AIM AIR 3.6",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "An aeroplane with strong directional stability (large fin) but weak lateral stability tends, when disturbed into a gentle bank, to",
    options: [
      "self-level.",
      "drift into a spiral dive.",
      "enter a Dutch roll that grows with each cycle.",
      "pitch up steeply into a stall from the bank.",
    ],
    answer: 1,
    explain:
      "This is spiral instability: the fin keeps yawing the nose into the turn faster than the dihedral can level the wings, so bank and descent build up slowly. Most light aircraft are mildly spirally unstable, which is why an unattended aircraft in cloud ends up in a spiral dive.",
    reference: "TP 12880 AGK: stability",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "To recover from a spiral dive (airspeed increasing rapidly in a steep descending turn), the correct sequence is",
    options: [
      "pull back hard first, then level the wings.",
      "reduce power, level wings, then pull up gently.",
      "add power and apply opposite rudder.",
      "lower full flaps to slow down.",
    ],
    answer: 1,
    explain:
      "Pulling back while banked only tightens the spiral and overstresses the airframe. Reduce power, roll wings level with coordinated aileron and rudder, then raise the nose gently.",
    reference: "TP 12880 AGK: spiral dives",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Many wings are built with washout (less angle of incidence at the tip than the root). The purpose is to",
    options: [
      "make the wingtips stall first, before the root.",
      "keep the ailerons working at the stall.",
      "increase the aeroplane's cruise speed.",
      "reduce the structural weight of the wing.",
    ],
    answer: 1,
    explain:
      "With the tips at a lower angle of attack, the stall starts near the root. The pilot feels buffet early and the ailerons, out at the tips, still have attached airflow, which reduces the tendency to drop a wing and spin.",
    reference: "TP 12880 AGK: wing design, stalls",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "When the aeroplane is lighter than maximum gross weight, the design manoeuvring speed (Va)",
    options: [
      "is higher.",
      "is lower.",
      "doesn't change.",
      "no longer applies.",
    ],
    answer: 1,
    explain:
      "A lighter aeroplane reaches the limit load factor at a lower speed, because a given gust or control input accelerates it more. The Va in the POH is usually for maximum weight, so use a lower speed when light.",
    reference: "TP 12880 AGK: manoeuvring speed",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Landing behind a large aircraft that has just landed, a light-aircraft pilot should plan to touch down",
    options: [
      "before the large aircraft's touchdown point.",
      "at the same point.",
      "beyond the large aircraft's touchdown point.",
      "anywhere, since vortices dissipate on landing.",
    ],
    answer: 2,
    explain:
      "Wake vortices stop being generated where the large aircraft touched down. Stay above its glide path and land beyond that point. On takeoff behind one, lift off before its rotation point.",
    reference: "TC AIM AIR 2.9; TP 12880 AGK: wake turbulence",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "In normal flight, most of a wing's lift comes from",
    options: [
      "increased pressure under the wing.",
      "reduced pressure over the upper surface.",
      "the propeller slipstream.",
      "the wingtip vortices.",
    ],
    answer: 1,
    explain:
      "Air accelerating over the cambered upper surface has lower pressure (Bernoulli), and that suction contributes most of the lift. The higher pressure under the wing adds the rest. The downwash behind the wing is the same lift seen from Newton's third law.",
    reference: "TP 12880 AGK: theory of flight, lift",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "Fuel contaminated with water is most reliably detected by",
    options: [
      "checking the fuel gauges before engine start.",
      "sumping each drain point.",
      "smell.",
      "listening during the engine run-up.",
    ],
    answer: 1,
    explain:
      "Water is heavier than fuel and settles in the sumps, visible as beads or a separate layer in the sample. Drain each sump (and the strainer) before every flight, and after refuelling or rain.",
    reference: "TP 12880 AGK: fuel systems",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "If an engine fails shortly after takeoff at low altitude, the generally recommended action is to",
    options: [
      "turn back to the runway immediately.",
      "glide ahead, holding speed.",
      "climb.",
      "restart the engine before doing anything else.",
    ],
    answer: 1,
    explain:
      "Below a safe height, a turn back usually ends in a stall or spin. Lower the nose at once to hold the glide speed and pick a landing area within about 30° either side of the nose.",
    reference: "TP 12880 AGK: emergencies, engine failure after takeoff",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "The oleo (oleo-pneumatic) strut on a landing gear",
    options: [
      "steers.",
      "cushions landing loads.",
      "is part of the hydraulic brake system.",
      "retracts the landing gear in flight.",
    ],
    answer: 1,
    explain:
      "Oil flowing through an orifice damps the impact while the compressed gas acts as a spring. Check its extension on the walk-around: a flat oleo reduces propeller clearance on the nosewheel.",
    reference: "TP 12880 AGK: landing gear",
  },
];
