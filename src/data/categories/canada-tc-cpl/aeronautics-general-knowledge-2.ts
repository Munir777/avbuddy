import type { Question } from "../../../types";

const SYSTEM = "Aeronautics - General Knowledge";

// Canada TC CPL -- Aeronautics General Knowledge batch 2. Engines (detonation,
// pre-ignition, carb/induction icing, mixture, fuel grades), electrical and
// vacuum failures, pitot-static errors, compass errors, airspeed markings,
// stability and controls, crosswind and hydroplaning, human factors.
// Numbers computed by script.

export const CANADA_TC_CPL_AERONAUTICS_2_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "Detonation is best described as",
    options: [
      "ignition of the charge by a hot spot before the spark.",
      "a backfire travelling out through the induction system.",
      "explosive burning of the charge after normal ignition.",
      "a misfire caused by a fouled or cracked spark plug.",
    ],
    answer: 2,
    explain:
      "Detonation is the explosive (instead of progressive) burning of the remaining charge, caused by high cylinder temperature and pressure: too-low fuel grade, too lean, high MP with low RPM. Pre-ignition is ignition from a hot spot before the spark fires.",
    reference: "TP 12881 Section 4 — Detonation/Pre-ignition",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Your first action if you suspect detonation in cruise is to",
    options: [
      "enrich the mixture and reduce power.",
      "lean the mixture a little further.",
      "increase the manifold pressure.",
      "close the cowl flaps to stabilize temps.",
    ],
    answer: 0,
    explain:
      "Lower cylinder temperature and pressure: enrich the mixture, reduce power, open the cowl flaps, and increase airspeed if possible. Leaning or closing the cowl flaps makes it worse.",
    reference: "TP 12881 Section 4 — Detonation",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Carburettor icing is most likely when the outside air temperature is about",
    options: [
      "−20 °C or colder in very dry air.",
      "above +35 °C only, and then mainly at full power.",
      "exactly 0 °C in clear, dry air.",
      "−5 to +30 °C in humid air, at low power.",
    ],
    answer: 3,
    explain:
      "Fuel vaporization and the venturi pressure drop can chill the intake by up to about 30 °C. Ice can form from roughly −5 to +30 °C in humid air, most readily at low power with a partly closed throttle.",
    reference: "TP 12881 Section 4 — Carburetor Icing",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Applying carburettor heat on a fixed-pitch engine with no ice present causes",
    options: [
      "an RPM increase and a leaner mixture.",
      "a small RPM drop and a richer mixture.",
      "no change in RPM or mixture at all.",
      "an RPM increase with no mixture change.",
    ],
    answer: 1,
    explain:
      "Warm air is less dense, so power drops and the mixture becomes richer. If ice is present, the RPM drops further at first (water ingestion), then rises as the ice melts.",
    reference: "TP 12881 Section 4 — Use of Carb Heat and Its Effects on Mixture",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A fuel-injected engine is NOT subject to fuel vaporization icing but can still suffer",
    options: [
      "carburettor ice forming in the venturi at low power.",
      "vapour lock in the injector nozzles.",
      "impact ice blocking the air intake or filter.",
      "icing of the magneto distributor.",
    ],
    answer: 2,
    explain:
      "With no carburettor venturi there is no vaporization ice, but impact ice can block the air filter or intake. The alternate air door (manual or automatic) opens an unfiltered source.",
    reference: "TP 12881 Section 4 — Fuel Injection (Icing, Alternate Air)",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "As you climb with the mixture left full rich, the mixture becomes",
    options: [
      "leaner, because the air becomes denser.",
      "unchanged, since the carburettor compensates for altitude.",
      "leaner, because of the lower temperature.",
      "richer, as air density falls but fuel flow doesn't.",
    ],
    answer: 3,
    explain:
      "Air density falls with altitude while the metered fuel stays about the same, so the mixture gets richer: rough running, plug fouling, higher fuel burn. Lean per the POH.",
    reference: "TP 12881 Section 4 — Fuel-Air Mixture/Mixture Controls",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "100LL aviation gasoline is dyed",
    options: ["red.", "green.", "blue.", "clear or straw-coloured."],
    answer: 2,
    explain:
      "100LL is blue. Jet fuel is clear to straw. Never put jet fuel in a piston engine: it causes severe detonation and engine failure. Check the grade and drain samples before flight.",
    reference: "TP 12881 Section 4 — Fuel Types (Colour/Properties)",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "In flight, the ammeter shows a steady discharge and the low-voltage light comes on. The most likely cause is",
    options: [
      "an overcharging battery.",
      "a failed vacuum pump.",
      "a blown radio fuse.",
      "a failed alternator.",
    ],
    answer: 3,
    explain:
      "A discharge means the battery is supplying the load, so the alternator (or its field circuit) has failed. Reduce the electrical load to stretch battery life, follow the checklist, and plan to land.",
    reference: "TP 12881 Section 4 — Electrical System (Ammeter/Load Meter)",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "In a typical light aircraft, a vacuum pump failure will affect",
    options: [
      "the attitude and heading indicators.",
      "the turn coordinator and airspeed indicator.",
      "the altimeter and vertical speed indicator.",
      "every gyro instrument, turn coordinator included.",
    ],
    answer: 0,
    explain:
      "The AI and HI are usually vacuum-driven. The turn coordinator is usually electric, giving a cross-check. Watch the suction gauge and any vacuum warning.",
    reference: "TP 12881 Section 6 — Attitude/Heading Indicator Power Sources",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "The pitot tube and its drain hole both become blocked by ice, but the static port stays clear. In a climb the airspeed indicator will",
    options: [
      "read zero throughout the climb.",
      "decrease as altitude increases.",
      "remain correct, since the static port is still clear.",
      "increase as altitude increases, like an altimeter.",
    ],
    answer: 3,
    explain:
      "Trapped pitot pressure stays constant while static pressure falls with height, so indicated airspeed rises in a climb and falls in a descent. Use pitot heat.",
    reference: "TP 12881 Section 6 — Airspeed Indicator Errors/Malfunctions",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Using the alternate static source inside an unpressurized cabin typically causes the airspeed indicator and altimeter to",
    options: [
      "read slightly lower.",
      "freeze at their last values.",
      "read slightly higher.",
      "read correctly.",
    ],
    answer: 2,
    explain:
      "Cabin air pressure is usually slightly lower than outside static pressure (venturi effect), so the altimeter and ASI read a little high and the VSI briefly shows a climb. Check the POH correction table.",
    reference: "TP 12881 Section 6 — Alternate Static (Source/Errors)",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "With the static port blocked in a descent, the altimeter will",
    options: [
      "show the descent normally.",
      "stay at the altitude where it blocked.",
      "read higher than the actual altitude as you descend.",
      "drop to read zero.",
    ],
    answer: 1,
    explain:
      "With static pressure trapped, the altimeter freezes and the VSI reads zero. The ASI will read low in a descent (and high in a climb).",
    reference: "TP 12881 Section 6 — Altimeter Errors/Malfunctions",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "In the Northern Hemisphere, accelerating on an easterly or westerly heading, the magnetic compass shows",
    options: [
      "a turn toward south.",
      "no error.",
      "rapid oscillation only.",
      "a turn toward north.",
    ],
    answer: 3,
    explain:
      "ANDS: Accelerate North, Decelerate South, an error on east and west headings caused by magnetic dip. In turns from north the compass lags; turning from south it leads (UNOS: undershoot north, overshoot south).",
    reference: "TP 12881 Section 6 — Turning and Acceleration Errors",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "When rolling out on north using the magnetic compass in the Northern Hemisphere, you should",
    options: [
      "roll out after the compass passes north.",
      "roll out exactly as it reaches north.",
      "roll out before the compass reads north.",
      "ignore the compass until wings are level.",
    ],
    answer: 2,
    explain:
      "UNOS: Undershoot North, Overshoot South. The compass lags on northerly headings, so roll out early, by roughly the latitude in degrees plus half the bank angle.",
    reference: "TP 12881 Section 6 — Turning Errors",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "The top of the white arc on an airspeed indicator marks",
    options: ["Vno.", "Vfe.", "Vs1.", "Va."],
    answer: 1,
    explain:
      "White arc: Vso (bottom) to Vfe (top), the flap operating range. Green: Vs1 to Vno. Yellow: caution range up to Vne (red line). Va is not marked.",
    reference: "TP 12881 Section 6 — Airspeed Indicator Markings",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "The limit load factor for a normal category aeroplane is",
    options: ["+2.5 g.", "+3.8 g.", "+4.4 g.", "+6.0 g."],
    answer: 1,
    explain: "Normal +3.8 g (−1.52 g), utility +4.4 g (−1.76 g), aerobatic +6.0 g (−3.0 g).",
    reference: "TP 12881 Section 5 — Structural Limitations; Section 7 — Normal/Utility Category",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Wing dihedral mainly improves",
    options: [
      "longitudinal stability.",
      "directional stability.",
      "lateral stability.",
      "stall characteristics.",
    ],
    answer: 2,
    explain:
      "When a wing drops in a sideslip, the low wing meets the relative airflow at a higher angle of attack and produces more lift, rolling the aircraft level. The fin gives directional stability; the CG–tail relationship gives longitudinal stability.",
    reference: "TP 12881 Section 5 — Stability; Dihedral",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Gyroscopic precession of the propeller causes a yaw when",
    options: [
      "the aircraft is in steady, straight and level cruise flight.",
      "the flaps are extended at a constant pitch attitude.",
      "the mixture is leaned during the cruise.",
      "the pitch attitude changes, e.g. raising a taildragger's tail.",
    ],
    answer: 3,
    explain:
      "A force applied to a spinning disc acts 90° later in the direction of rotation. Raising the tail (pitching the disc forward) on a clockwise-turning prop (seen from the cockpit) yaws the aircraft left.",
    reference: "TP 12881 Section 5 — Propellers (Gyroscopic Effect)",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "With a 20 kt wind 30° off the runway heading, the crosswind component is",
    options: ["5 kt.", "10 kt.", "17 kt.", "20 kt."],
    answer: 1,
    explain:
      "Crosswind = wind × sin(angle) = 20 × 0.5 = 10 kt. The headwind component is 20 × cos 30° ≈ 17 kt. (Rule of thumb: 30° ≈ half, 45° ≈ 0.7, 60° ≈ 0.9.)",
    reference: "TP 12881 Section 7 — Cross-wind Charts",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Tires inflated to 36 psi will start dynamic hydroplaning at about",
    options: ["36 kt.", "54 kt.", "72 kt.", "90 kt."],
    answer: 1,
    explain:
      "Minimum dynamic hydroplaning speed ≈ 9 × √(tire pressure in psi) = 9 × 6 = 54 kt (rotating tire). A non-rotating tire (touchdown) can hydroplane at lower speeds.",
    reference: "TP 12881 Section 7 — Hydro-planing",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Carbon monoxide poisoning is a form of",
    options: [
      "hypoxic hypoxia.",
      "stagnant hypoxia.",
      "histotoxic hypoxia (cells can't use oxygen).",
      "hypemic (anaemic) hypoxia.",
    ],
    answer: 3,
    explain:
      "CO binds to haemoglobin, reducing the blood's ability to carry oxygen (hypemic). Hypoxic: low oxygen pressure at altitude. Stagnant: poor circulation (e.g. high g). Histotoxic: cells can't use oxygen (alcohol, drugs).",
    reference: "TP 12881 Section 8 — Hypoxia",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "The antidote to the hazardous attitude \"Invulnerability\" is",
    options: [
      "\"Not so fast. Think first.\"",
      "\"Follow the rules.\"",
      "\"It could happen to me.\"",
      "\"I'm not helpless.\"",
    ],
    answer: 2,
    explain:
      "Invulnerability → \"It could happen to me.\" Anti-authority → \"Follow the rules.\" Impulsivity → \"Not so fast.\" Macho → \"Taking chances is foolish.\" Resignation → \"I'm not helpless.\"",
    reference: "TP 12881 Section 8 — Attitudes",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "\"Get-there-itis\" (plan continuation bias) is best countered by",
    options: [
      "carrying extra fuel and nothing else.",
      "personal minimums and decision points set before departure.",
      "flying faster to reach the destination before the weather does.",
      "letting ATC decide whether to continue.",
    ],
    answer: 1,
    explain:
      "Decide go/no-go criteria and diversion points while you are still on the ground, under no pressure. In flight, stress and sunk-cost thinking push pilots to continue.",
    reference: "TP 12881 Section 8 — Factors that Influence Decision-Making; Operating Pressures",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Entering cloud and losing visual reference, a pilot without instrument training is most at risk of",
    options: [
      "carburettor icing from the cloud moisture.",
      "hyperventilation only, with no real loss of aircraft control.",
      "disorientation leading to a graveyard spiral.",
      "failure of the magnetic compass.",
    ],
    answer: 2,
    explain:
      "The vestibular system can't sense a gradual bank. The aircraft enters a descending spiral, and pulling back only tightens it. Trust the instruments: level the wings first, then the pitch.",
    reference: "TP 12881 Section 6 — Loss of Visual Reference; Section 8 — Disorientation",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "A spin differs from a spiral dive in that in a spin",
    options: [
      "airspeed increases rapidly throughout.",
      "neither wing is stalled at any point in the manoeuvre.",
      "the g-load builds up quickly.",
      "airspeed stays low and a wing is stalled.",
    ],
    answer: 3,
    explain:
      "In a spin at least one wing is stalled and airspeed stays low. A spiral dive is unstalled, with rapidly increasing airspeed and g. Recovery differs: spin — power idle, ailerons neutral, opposite rudder, forward stick. Spiral — power off, level the wings, then ease out of the dive.",
    reference: "TP 12881 Section 7 — Spins; Spirals",
  },
];
