import type { Question } from "../../../types";

const SYSTEM = "Aeronautics - General Knowledge";

// Canada TC CPL -- Aeronautics General Knowledge batch 1. Covers the TP 12881
// items marked essential for commercial applicants: load factor vs stall
// speed, CG effects, weight shift, propellers, turbocharging, critical
// surface contamination (TC AIM AIR 2.12), CRFI, and human factors.
// Calculations were done by script before writing.

export const CANADA_TC_CPL_AERONAUTICS_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "An aeroplane stalls at 50 kt in level flight. In a level 60° banked turn, its stall speed is approximately",
    options: [
      "50 kt.",
      "60 kt.",
      "71 kt.",
      "100 kt.",
    ],
    answer: 2,
    explain:
      "A level 60° bank gives a load factor of 2 (1/cos 60°). Stall speed rises with the square root of load factor: 50 × √2 ≈ 71 kt. It does not double.",
    reference: "TP 12881 Section 5 — Load Factor and Stalling Speed",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "As an aeroplane's weight decreases, its manoeuvring speed (Va)",
    options: [
      "increases.",
      "decreases.",
      "stays the same.",
      "increases only with flaps extended.",
    ],
    answer: 1,
    explain:
      "Va is the speed at which the aircraft stalls before exceeding its limit load. A lighter aircraft reaches the limit load factor at a lower speed, so Va goes down roughly with the square root of the weight ratio. The published Va is for maximum weight.",
    reference: "TP 12881 Section 7 — Manoeuvring Speed (Va)",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Compared with a forward CG, an aft CG (within limits) results in",
    options: [
      "a higher stall speed but noticeably better longitudinal stability.",
      "a higher stall speed and a lower cruise speed.",
      "no measurable change in stall speed or cruise speed.",
      "a lower stall speed, slightly faster cruise and less stability.",
    ],
    answer: 3,
    explain:
      "An aft CG needs less tail down-force, so the wing carries less load: lower stall speed and less induced drag (slightly faster cruise). The trade-off is reduced longitudinal stability and lighter control forces. Beyond the aft limit, stall/spin recovery may become impossible.",
    reference: "TP 12881 Section 7 — Effects of Weight and CG on Performance",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "An aeroplane weighs 2 400 lb with its CG at station 40.0. To move the CG to 39.0, how much cargo must be moved from station 100 to station 60?",
    options: [
      "24 lb.",
      "40 lb.",
      "60 lb.",
      "96 lb.",
    ],
    answer: 2,
    explain: "Weight moved = total weight × CG change / distance moved = 2 400 × 1.0 / 40 = 60 lb.",
    reference: "TP 12881 Section 7 — Weight and Balance (Load Adjustment)",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "As altitude increases, the best angle of climb speed (Vx) and best rate of climb speed (Vy)",
    options: [
      "converge, meeting at the absolute ceiling.",
      "both stay constant in IAS at every altitude.",
      "diverge, moving further apart with altitude.",
      "both increase in IAS as altitude increases.",
    ],
    answer: 0,
    explain:
      "Vx (IAS) increases slightly and Vy (IAS) decreases with altitude. They meet at the absolute ceiling, where only one speed sustains level flight and no climb is possible.",
    reference: "TP 12881 Section 7 — Vx / Vy",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "For maximum glide range, a heavier aeroplane should glide at",
    options: [
      "a lower airspeed, covering a longer distance.",
      "a higher airspeed, covering the same distance.",
      "the same airspeed, but covering a shorter distance.",
      "its best angle of climb speed, Vx.",
    ],
    answer: 1,
    explain:
      "Best glide range depends on the maximum L/D ratio, which doesn't change with weight. A heavier aircraft must fly faster to reach the angle of attack for best L/D, but covers the same distance (it gets there sooner). Wind changes the distance; weight doesn't.",
    reference: "TP 12881 Section 7 — Gliding for Range",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Flying for maximum endurance means flying at the speed that gives",
    options: [
      "maximum L/D, which gives minimum total drag.",
      "Vno, the maximum structural cruising speed.",
      "maximum ground speed for the wind conditions.",
      "minimum power required (lowest fuel flow).",
    ],
    answer: 3,
    explain:
      "Endurance (time aloft) is greatest at minimum power required, which means minimum fuel flow per hour. Range (distance) is greatest near maximum L/D, a somewhat higher speed.",
    reference: "TP 12881 Section 7 — Flying for Range / Endurance",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A turbocharger primarily",
    options: [
      "holds sea-level manifold pressure up to its critical altitude.",
      "raises the effective octane rating of the fuel.",
      "cools the cylinders during high-power operation.",
      "removes any need to lean the mixture at higher altitudes.",
    ],
    answer: 0,
    explain:
      "Exhaust gas drives a turbine that compresses the intake air, so the engine keeps sea-level (or rated) manifold pressure up to the critical altitude. Watch for overboosting, high CHT/EGT and a slower throttle response.",
    reference: "TP 12881 Section 4 — Turbo-charging",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "With a constant-speed propeller, increasing manifold pressure while the RPM is too low can cause",
    options: [
      "an overspeed of the propeller beyond its red line limit.",
      "carburettor icing from the higher airflow.",
      "excessive cylinder pressure and possible detonation.",
      "an over-lean mixture at the idle setting.",
    ],
    answer: 2,
    explain:
      "High MP with low RPM overstresses the engine (high cylinder pressure, detonation risk). The usual sequence: to increase power, RPM up then MP up. To reduce power, MP down then RPM down.",
    reference: "TP 12881 Section 5 — Fixed/Variable Pitch Propellers",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Frost, ice or snow with the roughness of medium to coarse sandpaper on a wing's leading edge and upper surface can reduce lift by as much as",
    options: [
      "5%.",
      "10%.",
      "30%.",
      "75%.",
    ],
    answer: 2,
    explain:
      "Test data show up to 30% loss of lift and 40% increase in drag. That raises the stall speed and changes control and handling. This is the basis of the Clean Aircraft Concept: no takeoff with contamination adhering to critical surfaces.",
    reference: "TC AIM AIR 2.12.2",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Cold-soaked fuel in the wing tanks after a flight is most likely to cause",
    options: [
      "vapour lock when the engine is next started.",
      "fuel gelling regardless of outside temperature.",
      "carburettor icing only, not airframe icing.",
      "clear ice above the tanks, even above freezing.",
    ],
    answer: 3,
    explain:
      "Fuel can be much colder than ambient (drops of up to 18 °C after a two-hour flight). Drizzle or rain falling on the cold wing freezes into hard-to-see clear ice, which has been reported even at +8 to +14 °C. Often it can be found only by touch.",
    reference: "TC AIM AIR 2.12.2 (Cold-Soaking Phenomenon)",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Final assurance that an aeroplane is free of critical surface contamination before takeoff rests with",
    options: [
      "the PIC's pre-takeoff inspection.",
      "the de-icing crew's verbal report alone.",
      "the holdover time table, used on its own.",
      "the dispatcher who released the flight.",
    ],
    answer: 0,
    explain:
      "The PIC must determine that critical surfaces are clean. Verification from trained, qualified personnel can meet the requirement, but holdover times are only guides. Final assurance rests in the pre-takeoff inspection.",
    reference: "TC AIM AIR 2.12.2",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A CRFI is NOT reported when the runway is covered by",
    options: [
      "bare ice with no sand applied.",
      "slush, water, wet snow, or dry snow over 1 inch.",
      "compacted snow, whether it has been sanded or not.",
      "sand spread over a layer of ice.",
    ],
    answer: 1,
    explain:
      "Decelerometer readings are inaccurate on water, slush, wet snow, and dry snow over 1 inch deep, so no CRFI is given in those conditions. CRFI tables are used with ice and compacted snow (sanded or not).",
    reference: "TC AIM AGA 1.1.3; AIR 1.6",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Adverse yaw in a turn entry is caused by",
    options: [
      "the corkscrewing propeller slipstream.",
      "down-force from the horizontal stabilizer during the roll.",
      "more induced drag on the rising (outside) wing.",
      "too much rudder applied in the entry.",
    ],
    answer: 2,
    explain:
      "The lowered aileron on the rising wing increases its lift and induced drag, yawing the nose away from the turn. Differential or Frise ailerons and coordinated rudder counter it.",
    reference: "TP 12881 Section 5 — Adverse Yaw/Aileron Drag",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Washout in a wing means that",
    options: [
      "the tip has more incidence than the root, so the tip stalls first, ahead of the root.",
      "the tip has less incidence than the root, so the root stalls first.",
      "the wing is built with no dihedral at all.",
      "vortex generators are fitted near the tip.",
    ],
    answer: 1,
    explain:
      "Twisting the wing so the tip sits at a lower incidence makes the root reach the critical angle first. That keeps aileron control through the stall and reduces the tendency to drop a wing.",
    reference: "TP 12881 Section 5 — Design of the Wing (Wash In/Wash Out)",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Ground effect during the landing flare",
    options: [
      "increases induced drag, causing an early touchdown.",
      "has no measurable effect once below 10 ft.",
      "decreases lift as the wing nears the runway.",
      "reduces induced drag, so a fast approach floats.",
    ],
    answer: 3,
    explain:
      "Within about one wingspan of the surface, downwash and wingtip vortices are reduced, so induced drag drops and effective lift rises. A fast approach floats. On takeoff, an aircraft can lift off before it can climb out of ground effect.",
    reference: "TP 12881 Section 7 — Ground Effect",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "An early symptom of carbon monoxide poisoning is",
    options: [
      "headache and drowsiness.",
      "euphoria and blue fingernails.",
      "tingling in the fingers from fast breathing.",
      "joint pain.",
    ],
    answer: 0,
    explain:
      "CO causes headache, drowsiness, dizziness and impaired judgment. It binds to haemoglobin much more readily than oxygen. If suspected: heat off, fresh air in, oxygen if available, land. Tingling from fast breathing points to hyperventilation; joint pain to decompression sickness.",
    reference: "TP 12881 Section 8 — Toxic Hazards (Carbon Monoxide)",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "In Threat and Error Management, an \"undesired aircraft state\" is",
    options: [
      "any external threat such as weather or terrain.",
      "an aircraft defect entered in the journey log after a flight.",
      "a position, speed or configuration error that reduces margins.",
      "any deviation from the company's written SOPs.",
    ],
    answer: 2,
    explain:
      "TEM chain: threats (external, e.g. weather or terrain) and errors (crew actions or inactions) that are poorly managed lead to an undesired aircraft state, such as being unstable on approach or at the wrong altitude. Recognising and recovering from the UAS before it becomes an incident is the last line of defence.",
    reference: "TP 12881 Section 8 — Threat and Error Management",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Which over-the-counter medication most commonly makes a pilot unfit to fly?",
    options: [
      "Saline nasal spray for congestion.",
      "Sedating antihistamines.",
      "Vitamin C tablets taken daily.",
      "Calcium supplements with meals.",
    ],
    answer: 1,
    explain:
      "Sedating antihistamines (common in cold and allergy remedies) impair alertness and judgment, sometimes without the person noticing. Check with a CAME before flying on any new medication.",
    reference: "TP 12881 Section 8 — Medications",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Hyperventilation and hypoxia can be hard to tell apart in flight. A safe first response when unsure is to",
    options: [
      "breathe faster to raise blood oxygen levels.",
      "climb immediately to get above the affected layer of air.",
      "ignore it, since both resolve on their own.",
      "use oxygen (or descend) and slow the breathing rate.",
    ],
    answer: 3,
    explain:
      "Supplemental oxygen or descending corrects hypoxia, and slowing the breathing (talking aloud helps) corrects hyperventilation. Doing both is safe whichever one it is. Breathing faster makes hyperventilation worse.",
    reference: "TP 12881 Section 8 — Hypoxia/Hyperventilation",
  },
];
