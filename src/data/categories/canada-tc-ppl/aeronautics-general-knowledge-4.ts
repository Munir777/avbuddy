import type { Question } from "../../../types";

// Canada TC PPL -- Aeronautics - General Knowledge, batch 4.
// Includes performance-chart questions using an original illustrative
// takeoff table (public/diagrams/ppl-takeoff-table.svg). All chart answers
// were computed from the table values before being written.
const SYSTEM = "Aeronautics - General Knowledge";

export const CANADA_TC_PPL_AERONAUTICS_4_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    diagram: "/diagrams/ppl-takeoff-table.svg",
    q: "Using the takeoff table shown, at a pressure altitude of 2 000 ft and 20°C, the distance to clear a 50 ft obstacle is",
    options: [
      "1 130 ft.",
      "1 720 ft.",
      "2 040 ft.",
      "2 440 ft.",
    ],
    answer: 2,
    explain:
      "Read across the 2 000 ft row to the 20°C column: 1 130 ft ground roll / 2 040 ft to clear 50 ft. Picking the ground-roll figure when the question asks for the 50 ft distance is the classic chart error.",
    reference: "TP 12880 AGK: use of performance charts, take-off charts",
  },
  {
    id: 2,
    system: SYSTEM,
    diagram: "/diagrams/ppl-takeoff-table.svg",
    q: "Using the takeoff table shown, at 2 000 ft and 20°C with a 9 kt headwind, the distance to clear 50 ft is about",
    options: [
      "1 836 ft.",
      "2 244 ft.",
      "2 040 ft.",
      "1 632 ft.",
    ],
    answer: 0,
    explain:
      "Note 1: decrease distances by 10% for each 9 kt of headwind. 2 040 × 0.9 = 1 836 ft. Applying 20% (1 632 ft) would be for 18 kt, and adding 10% (2 244 ft) gets the correction backwards.",
    reference: "TP 12880 AGK: use of performance charts",
  },
  {
    id: 3,
    system: SYSTEM,
    diagram: "/diagrams/ppl-takeoff-table.svg",
    q: "Using the takeoff table shown, at 2 000 ft and 20°C from a dry grass runway (no wind), the ground roll is about",
    options: [
      "1 130 ft.",
      "1 300 ft.",
      "1 436 ft.",
      "2 210 ft.",
    ],
    answer: 1,
    explain:
      "Note 2: add 15% of the ground roll figure. 1 130 × 0.15 ≈ 170 ft, so the ground roll is about 1 300 ft. The same 170 ft is added to the 50 ft distance (about 2 210 ft). Grass and other surfaces can lengthen takeoffs a lot more when wet or long.",
    reference: "TP 12880 AGK: effect of runway surfaces on take-off distance",
  },
  {
    id: 4,
    system: SYSTEM,
    diagram: "/diagrams/ppl-takeoff-table.svg",
    q: "Using the takeoff table shown, at a pressure altitude of 3 000 ft and 20°C, the distance to clear 50 ft is about",
    options: [
      "2 040 ft.",
      "2 440 ft.",
      "1 235 ft.",
      "2 240 ft.",
    ],
    answer: 3,
    explain:
      "3 000 ft is halfway between the 2 000 ft (2 040 ft) and 4 000 ft (2 440 ft) rows, so interpolate: (2 040 + 2 440) ÷ 2 = 2 240 ft. Using the lower row gives an optimistic, unsafe answer; if in doubt, use the more conservative figure.",
    reference: "TP 12880 AGK: use of performance charts",
  },
  {
    id: 5,
    system: SYSTEM,
    diagram: "/diagrams/ppl-takeoff-table.svg",
    q: "Comparing the rows and columns of the takeoff table shown, takeoff distance",
    options: [
      "decreases as pressure altitude and temperature increase.",
      "depends only on temperature, not on altitude.",
      "increases with pressure altitude and temperature.",
      "is the same at every pressure altitude shown.",
    ],
    answer: 2,
    explain:
      "Both higher pressure altitude and higher temperature increase density altitude, so the engine produces less power and the wing needs more true airspeed to lift off. Every number in the table grows to the right and downward.",
    reference: "TP 12880 AGK: effects of density altitude",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "As altitude increases, the indicated airspeed for best rate of climb (Vy)",
    options: [
      "decreases, while Vx increases, meeting at the ceiling.",
      "increases with altitude, while Vx decreases.",
      "stays exactly the same at every altitude.",
      "doubles at 10 000 ft compared with sea level.",
    ],
    answer: 0,
    explain:
      "Vy (IAS) decreases with altitude and Vx (IAS) increases slightly, until they are equal at the absolute ceiling, where the aircraft can no longer climb. Many flight manuals publish Vy for several altitudes.",
    reference: "TP 12880 AGK: best angle (Vx) and best rate (Vy)",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Vlo is",
    options: [
      "the maximum speed with the flaps extended.",
      "the maximum speed for operating the landing gear.",
      "the best rate of climb speed with gear down.",
      "the minimum control speed, one engine inoperative.",
    ],
    answer: 1,
    explain:
      "Vlo is the maximum speed for extending or retracting the landing gear. Vle is the maximum speed with the gear already extended (usually the same or higher). Vfe is the flap limit.",
    reference: "TP 12880 AGK: performance (V) speeds",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A common figure for the reference landing speed (Vref) of a light aeroplane is about",
    options: [
      "1.1 × Vs1.",
      "2.0 × Vso.",
      "1.3 × Vso.",
      "Vne − 20 kt.",
    ],
    answer: 2,
    explain:
      "Vref is commonly 1.3 × Vso, the stall speed in the landing configuration, giving a 30% margin. With Vso of 48 kt, that is about 62 kt. Add a gust factor in gusty conditions.",
    reference: "TP 12880 AGK: reference landing speed (Vref)",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Slow flight close to the stall is practised mainly so that the pilot",
    options: [
      "can cruise more economically at a lower power setting.",
      "learns low-speed handling to avoid stalls.",
      "can land faster on long, paved runways.",
      "can climb faster than at the published Vy.",
    ],
    answer: 1,
    explain:
      "In slow flight the controls are less effective, more power is needed (the back side of the power curve), and the margin above the stall is small. Recognizing it is vital for approaches, go-arounds and departures.",
    reference: "TP 12880 AGK: slow flight; stalls",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "The recommended recovery altitude for stall and spin practice should allow recovery to be completed",
    options: [
      "at any height, since recovery takes only a few feet.",
      "with margin, commonly no lower than 3 000 ft AGL.",
      "below 1 000 ft AGL, so the practice is realistic.",
      "only over open water, away from all terrain.",
    ],
    answer: 1,
    explain:
      "Stalls and spins can cost several hundred to over a thousand feet. Practice should be planned so recovery is complete with a safe margin (commonly no lower than 3 000 ft AGL, more if the flight manual says so), and never over built-up areas.",
    reference: "TP 12880 AGK: recommended safe recovery altitudes",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "The most dangerous phase for an unintentional stall/spin accident in the circuit is",
    options: [
      "level cruise at circuit height on the downwind leg.",
      "the takeoff roll, just before rotation speed.",
      "taxiing back to the ramp after a landing.",
      "an overshot turn to final tightened with rudder.",
    ],
    answer: 3,
    explain:
      "Overshooting the turn to final (often with a tailwind on base), then using rudder to tighten the turn, produces a skidding turn at low speed and low altitude: a classic stall/spin entry with no height to recover. Go around instead of forcing the turn.",
    reference: "TP 12880 AGK: stalls; spins; flight operations",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "An aeroplane in the normal category may be loaded",
    options: [
      "within the normal-category weight and CG envelope.",
      "to any weight, as long as the CG is within limits.",
      "to 10% over gross weight in smooth, calm air.",
      "beyond the aft CG limit if the passengers are light.",
    ],
    answer: 0,
    explain:
      "Weight and CG must both be inside the published envelope for the category in use. Exceeding gross weight or the CG limits reduces safety margins, can make the aircraft uncontrollable, and voids its certification basis.",
    reference: "TP 12880 AGK: weight and balance, CG limits",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "In a weight and balance calculation, an item placed ahead of the datum has",
    options: [
      "a positive arm and a positive moment.",
      "a negative arm, and so a negative moment.",
      "no effect at all on the CG position.",
      "an arm that is equal to its weight.",
    ],
    answer: 1,
    explain:
      "Arms aft of the datum are positive and arms forward of it are negative, so items ahead of the datum produce negative moments. Many light aircraft put the datum at the firewall or wing leading edge.",
    reference: "TP 12880 AGK: weight and balance, terms",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Basic empty weight includes",
    options: [
      "the airframe and the engine only, with nothing else.",
      "the pilot and a full load of usable fuel.",
      "everything on board, including the passengers.",
      "the aircraft, fixed equipment, unusable fuel and oil.",
    ],
    answer: 3,
    explain:
      "Basic empty weight is the aircraft with its fixed equipment, unusable fuel and, depending on the manual, full operating fluids including oil. It is the starting point for every weight and balance calculation.",
    reference: "TP 12880 AGK: weight and balance, empty weight",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A pilot wants to land on a short grass strip. The short-field landing technique involves",
    options: [
      "a fast, flat approach so that the aircraft stops quickly.",
      "touching down nosewheel first to shorten the roll.",
      "a stable approach, touchdown at minimum speed, then braking.",
      "landing with flaps up to reduce float in ground effect.",
    ],
    answer: 2,
    explain:
      "Short-field landings use a stabilized approach at the published speed (often with full flap), touching down at minimum speed close to the threshold, then retracting flap (if recommended) and braking firmly. Excess speed is what makes landings long.",
    reference: "TP 12880 AGK: normal, short, soft and rough field takeoffs and landings",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A soft-field takeoff technique aims to",
    options: [
      "lift off early, then accelerate in ground effect.",
      "hold the aircraft on the ground until well above Vr.",
      "hold full brakes on until full power is reached.",
      "take off with flaps up to reduce drag on the roll.",
    ],
    answer: 0,
    explain:
      "On a soft surface, keep the nosewheel light with back pressure, lift off as soon as possible at low speed, then level off in ground effect to accelerate to Vx or Vy before climbing. Holding it on the ground adds drag from the soft surface.",
    reference: "TP 12880 AGK: soft field takeoffs",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Wake turbulence from a helicopter in forward flight",
    options: [
      "is negligible, and can be ignored by light aircraft.",
      "is a hazard only when the helicopter is hovering.",
      "forms vortices like a wing's; strong behind large ones.",
      "only affects other helicopters, not aeroplanes.",
    ],
    answer: 2,
    explain:
      "In forward flight, a helicopter's rotor produces trailing vortices like a wing, and those from large helicopters can be stronger than from aeroplanes of similar weight. Hovering and air-taxiing helicopters also create strong downwash.",
    reference: "TC AIM AIR 2.9",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Before takeoff after de-icing with Type I fluid during active snowfall, the pilot must be sure that",
    options: [
      "the fluid will protect the aircraft for the whole flight.",
      "takeoff is within the holdover time, surfaces still clean.",
      "the fluid has fully dried on the wing surfaces.",
      "the engine has been run for at least 20 minutes.",
    ],
    answer: 1,
    explain:
      "Holdover time is how long the fluid protects against further accumulation in given conditions; Type I's is short. If it is exceeded, or contamination is seen, the aircraft must be de-iced again. The fluid only protects on the ground.",
    reference: "TC AIM AIR 2.12",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "When flying in turbulence, the pilot should fly at or below",
    options: [
      "Va for the current weight.",
      "Vne, the never-exceed speed.",
      "Vfe, the maximum flap speed.",
      "the top of the yellow arc.",
    ],
    answer: 0,
    explain:
      "Below Va, a strong gust will stall the wing before it can overstress the structure. Va is lower at lighter weights. Many flight manuals give a turbulence penetration speed, and the yellow arc is for smooth air only.",
    reference: "TP 12880 AGK: manoeuvring speed (Va); gust loads",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Under the threat and error management model, a pilot who notices too late that the fuel selector was left on an almost empty tank has experienced",
    options: [
      "a threat from outside the cockpit.",
      "a deliberate violation of the rules.",
      "an error by the pilot.",
      "an external condition beyond control.",
    ],
    answer: 2,
    explain:
      "Errors are the crew's own actions or omissions, such as a missed checklist item. Catching errors early, through checklists, cross-checks and good monitoring, stops them developing into an undesired aircraft state such as fuel starvation.",
    reference: "TP 12880 AGK: threat and error management",
  },
];
