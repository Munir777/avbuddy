import type { Question } from "../../../types";

// Canada TC PPL -- Aeronautics - General Knowledge, batch 6.
// Includes CG-envelope and crosswind-chart questions using original SVG
// illustrations (public/diagrams/ppl-cg-envelope.svg,
// ppl-crosswind-chart.svg). Chart answers were computed from the plotted
// geometry before being written.
const SYSTEM = "Aeronautics - General Knowledge";

export const CANADA_TC_PPL_AERONAUTICS_6_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    diagram: "/diagrams/ppl-cg-envelope.svg",
    q: "Using the CG envelope shown, an aeroplane weighing 2 200 lb with its CG at 42.0 in is",
    options: [
      "within both the normal and utility envelopes.",
      "inside normal, but outside utility.",
      "outside both categories, too far aft.",
      "within the utility category only.",
    ],
    answer: 1,
    explain:
      "At 2 200 lb, the normal envelope runs from about 36.8 in to 47.3 in, so 42.0 in is inside. The utility envelope ends at 40.5 in, so the aircraft is outside it. It must not be flown in the utility category (for example spins) at this loading.",
    reference: "TP 12880 AGK: weight and balance, CG limits; normal and utility category",
  },
  {
    id: 2,
    system: SYSTEM,
    diagram: "/diagrams/ppl-cg-envelope.svg",
    q: "Using the CG envelope shown, an aeroplane weighing 2 400 lb with its CG at 37.0 in is",
    options: [
      "within the normal category.",
      "too far aft.",
      "within the utility category.",
      "too far forward for that weight.",
    ],
    answer: 3,
    explain:
      "At higher weights the forward limit slopes back: at 2 400 lb it is about 38.2 in. A CG of 37.0 in is ahead of it, so the aircraft is out of limits (nose-heavy). Moving baggage aft or reducing weight would fix it.",
    reference: "TP 12880 AGK: weight and balance, CG limits",
  },
  {
    id: 3,
    system: SYSTEM,
    diagram: "/diagrams/ppl-cg-envelope.svg",
    q: "Using the CG envelope shown, the maximum weight for operation in the utility category is",
    options: [
      "2 450 lb.",
      "1 950 lb.",
      "2 200 lb.",
      "2 600 lb.",
    ],
    answer: 2,
    explain:
      "The dashed utility envelope tops out at 2 200 lb, while the normal envelope goes to 2 450 lb. Utility operations allow higher load factors (+4.4 g), so they come with a lower weight and a more limited CG range.",
    reference: "TP 12880 AGK: normal and utility category",
  },
  {
    id: 4,
    system: SYSTEM,
    diagram: "/diagrams/ppl-cg-envelope.svg",
    q: "Using the CG envelope shown, a loading of 2 450 lb with the CG at 48.0 in is",
    options: [
      "too far aft, beyond the aft limit.",
      "within the normal category limits.",
      "too far forward for that weight.",
      "acceptable if the flight is short.",
    ],
    answer: 0,
    explain:
      "The aft limit is 47.3 in at all weights shown, so 48.0 in is behind it. An aft CG outside limits reduces stability and can make stall or spin recovery impossible. Redistribute the load before flight.",
    reference: "TP 12880 AGK: weight and balance; effects of CG",
  },
  {
    id: 5,
    system: SYSTEM,
    diagram: "/diagrams/ppl-cg-envelope.svg",
    q: "Using the CG envelope shown, the forward CG limit at 2 200 lb in the normal category is about",
    options: [
      "35.0 in.",
      "36.8 in.",
      "38.5 in.",
      "40.5 in.",
    ],
    answer: 1,
    explain:
      "The forward limit slopes from 35.0 in at 1 950 lb to 38.5 in at 2 450 lb. 2 200 lb is halfway, so the limit is about 35.0 + 1.75 = 36.8 in. 35.0 in only applies at 1 950 lb and below.",
    reference: "TP 12880 AGK: weight and balance, CG limits",
  },
  {
    id: 6,
    system: SYSTEM,
    diagram: "/diagrams/ppl-cg-envelope.svg",
    q: "On the CG envelope shown, a loading at 1 900 lb with the CG at 39.0 in falls",
    options: [
      "outside both envelopes shown.",
      "inside the normal category only.",
      "inside the utility category only.",
      "inside both envelopes.",
    ],
    answer: 3,
    explain:
      "At 1 900 lb, the utility envelope runs from 35.0 to 40.5 in and the normal from 35.0 to 47.3 in, so 39.0 in is inside both. The aircraft may be operated in either category, within that category's other limits.",
    reference: "TP 12880 AGK: normal and utility category",
  },
  {
    id: 7,
    system: SYSTEM,
    diagram: "/diagrams/ppl-crosswind-chart.svg",
    q: "Using the crosswind chart shown, a 30 kt wind at 60° to the runway gives a crosswind component of about",
    options: [
      "15 kt.",
      "30 kt.",
      "26 kt.",
      "20 kt.",
    ],
    answer: 2,
    explain:
      "Follow the 60° line out to the 30 kt arc, then read down to the crosswind scale: about 26 kt (30 × sin 60°). Reading across to the headwind scale gives about 15 kt.",
    reference: "TP 12880 AGK: use of performance charts, crosswind charts",
  },
  {
    id: 8,
    system: SYSTEM,
    diagram: "/diagrams/ppl-crosswind-chart.svg",
    q: "Using the crosswind chart shown, a 40 kt wind at 20° to the runway gives a headwind component of about",
    options: [
      "38 kt.",
      "14 kt.",
      "20 kt.",
      "40 kt.",
    ],
    answer: 0,
    explain:
      "On the 20° line at the 40 kt arc, read across to the headwind scale: about 38 kt. The crosswind is about 14 kt. A small angle means most of the wind is headwind.",
    reference: "TP 12880 AGK: use of performance charts, crosswind charts",
  },
  {
    id: 9,
    system: SYSTEM,
    diagram: "/diagrams/ppl-crosswind-chart.svg",
    q: "An aeroplane has a maximum demonstrated crosswind of 15 kt. Using the chart shown with a 25 kt wind, the largest angle between wind and runway giving no more than 15 kt of crosswind is about",
    options: [
      "60°.",
      "15°.",
      "45°.",
      "37°.",
    ],
    answer: 3,
    explain:
      "Find where the 25 kt arc meets the 15 kt crosswind line: about 37° (sin⁻¹ 0.6). At larger angles the crosswind exceeds 15 kt. Choose a runway closer to the wind direction or wait for the wind to ease.",
    reference: "TP 12880 AGK: crosswind charts; flight operations",
  },
  {
    id: 10,
    system: SYSTEM,
    diagram: "/diagrams/ppl-crosswind-chart.svg",
    q: "Using the crosswind chart shown, a wind at 90° to the runway at 20 kt gives",
    options: [
      "a 20 kt headwind and no crosswind.",
      "a 20 kt crosswind, no headwind.",
      "10 kt crosswind and 10 kt headwind.",
      "14 kt crosswind and 14 kt headwind.",
    ],
    answer: 1,
    explain:
      "At 90° the whole wind is crosswind (20 kt) and there is no headwind component, so the takeoff and landing ground roll get no help from the wind. 14 and 14 is the 45° case.",
    reference: "TP 12880 AGK: crosswind charts",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Compared with a 'climb' propeller, a fixed-pitch 'cruise' propeller has",
    options: [
      "a finer pitch, for better takeoff performance.",
      "a coarser pitch: faster cruise, poorer climb.",
      "variable pitch, controlled by the pilot.",
      "the same pitch, but with more blades.",
    ],
    answer: 1,
    explain:
      "A coarser (cruise) pitch takes a bigger bite of air per revolution, which is efficient at higher speeds but loads the engine at low speed, reducing takeoff RPM and climb. A climb propeller has finer pitch for the opposite trade-off.",
    reference: "TP 12880 AGK: propellers, fixed pitch",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Pre-flight, the oil quantity should be checked",
    options: [
      "only after the flight, while the engine is hot.",
      "with the dipstick, before every flight.",
      "only at the annual inspection by an AME.",
      "from the oil pressure gauge, engine stopped.",
    ],
    answer: 1,
    explain:
      "Check oil quantity before every flight against the flight manual limits. Too little reduces lubrication and cooling; too much can be thrown out through the breather. The oil pressure gauge only works with the engine running.",
    reference: "TP 12880 AGK: lubricating systems",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "An electric trim system runs away (moves on its own) in flight. The pilot should",
    options: [
      "hold the attitude and disconnect the trim.",
      "let the trim run all the way to its stop.",
      "switch off both magnetos at once.",
      "increase speed to overcome the trim force.",
    ],
    answer: 0,
    explain:
      "Hold the aircraft's attitude against the trim force, then disconnect the electric trim per the checklist (trim disconnect switch or circuit breaker) and use manual trim if available. Increasing speed usually makes the forces worse.",
    reference: "TP 12880 AGK: trim and trimming devices",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A stall warning system on many light aeroplanes is triggered by",
    options: [
      "the ASI dropping below the green arc.",
      "a leading-edge vane sensing high AoA.",
      "the VSI showing a rate of descent.",
      "the control column reaching full aft.",
    ],
    answer: 1,
    explain:
      "A tab, vane or reed near the leading edge senses the airflow change as the angle of attack approaches the critical value, triggering a horn or light shortly before the stall, at any airspeed. Ice can make it unreliable.",
    reference: "TP 12880 AGK: stalls; aircraft systems",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "On a dark night over unlit terrain (a 'black hole' approach), pilots tend to",
    options: [
      "fly a higher, steeper approach than normal.",
      "fly a low approach, risking landing short.",
      "see the runway too close and stop descending.",
      "experience no visual illusions at all.",
    ],
    answer: 1,
    explain:
      "With no lights between the aircraft and the runway, the runway seems higher and farther than it is, and pilots tend to fly a low approach, sometimes into terrain short of the runway. Use VASIS or PAPI, or fly a normal descent profile by altitude and distance.",
    reference: "TP 12880 AGK: visual illusions; TC AIM AIR 3",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Staring at a single light on a dark night can make it appear to move. This is",
    options: [
      "flicker vertigo.",
      "empty-field myopia.",
      "autokinesis.",
      "the leans.",
    ],
    answer: 2,
    explain:
      "Autokinesis is the apparent movement of a fixed light stared at against a dark background. Keep the eyes moving and cross-check the instruments. Flicker vertigo comes from flickering light, such as sun through a propeller.",
    reference: "TP 12880 AGK: visual illusions",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Sunlight flickering through a rotating propeller at certain frequencies can cause",
    options: [
      "flicker vertigo.",
      "hypoxia.",
      "the leans.",
      "carbon monoxide poisoning.",
    ],
    answer: 0,
    explain:
      "Light flickering at roughly 4 to 20 times a second (through a propeller or rotor) can cause flicker vertigo. Changing RPM, looking away, or changing heading relative to the sun breaks the effect.",
    reference: "TP 12880 AGK: visual illusions",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "At night, a sloping cloud bank or a line of ground lights can be mistaken for",
    options: [
      "an airport rotating beacon.",
      "the horizon, so the pilot banks to match it.",
      "another aircraft on a collision course.",
      "a lit runway seen end-on.",
    ],
    answer: 1,
    explain:
      "A false horizon makes the pilot align the wings with the wrong reference. At night or in poor visibility, cross-check the attitude indicator often.",
    reference: "TP 12880 AGK: visual illusions",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Time of useful consciousness is",
    options: [
      "how long a pilot can stay awake on a long flight.",
      "the time needed for full dark adaptation.",
      "the time a pilot can act usefully without oxygen.",
      "the minimum rest period between two flights.",
    ],
    answer: 2,
    explain:
      "Time of useful consciousness shrinks dramatically with altitude: a matter of minutes at 25 000 ft and seconds higher up. The first casualty is judgment, which is why hypoxia is so dangerous.",
    reference: "TC AIM AIR 3.2.1",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Before takeoff at a high-elevation aerodrome on a hot day, with a normally aspirated engine and fixed-pitch propeller, the pilot should expect",
    options: [
      "more power and a shorter takeoff roll.",
      "the same performance as at sea level.",
      "less power, a longer roll and poorer climb.",
      "better climb because the air is warm.",
    ],
    answer: 2,
    explain:
      "High density altitude cuts engine power, propeller efficiency and lift together. Calculate takeoff and climb performance from the flight manual, lean for best power if the manual allows, and consider lighter loads or a cooler time of day.",
    reference: "TP 12880 AGK: effects of density altitude and humidity",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A nosewheel that shimmies (oscillates rapidly side to side) on the takeoff roll should be",
    options: [
      "ignored, since it stops once the aircraft is airborne.",
      "written up and inspected before further flight.",
      "corrected by steering harder against the oscillation.",
      "corrected by braking harder during the roll.",
    ],
    answer: 1,
    explain:
      "Shimmy (rapid side-to-side oscillation) usually points to a worn shimmy damper, tire or steering linkage. It can damage the gear and should be written in the journey log and inspected before further flight.",
    reference: "TP 12880 AGK: landing gear",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Brake fade after repeated heavy braking is caused by",
    options: [
      "low tire pressure.",
      "cold brake components.",
      "overheated brakes losing effectiveness.",
      "too little hydraulic fluid in the strut.",
    ],
    answer: 2,
    explain:
      "Repeated or prolonged heavy braking overheats discs and pads, reducing friction. Plan landings so heavy braking isn't needed, and avoid riding the brakes while taxiing.",
    reference: "TP 12880 AGK: landing gear, brakes",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "When flying with a heading indicator after vigorous manoeuvring, the pilot should",
    options: [
      "trust it, since manoeuvring cannot affect it.",
      "re-align it with the compass in steady flight.",
      "set it to 000° and leave it there.",
      "switch it off for the rest of the flight.",
    ],
    answer: 1,
    explain:
      "Steep manoeuvres can cause precession or even tumble an older heading indicator. Once straight, level and steady, re-align it with the magnetic compass.",
    reference: "TP 12880 AGK: heading indicator, errors and limitations",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Empty-field myopia is",
    options: [
      "the eyes relaxing to near focus with nothing to see.",
      "a fear of large open spaces, such as over water.",
      "loss of night vision after exposure to bright light.",
      "colour blindness developing at high altitude.",
    ],
    answer: 0,
    explain:
      "With no features to focus on (haze, featureless cloud or sky), the eyes relax to a near focus of a metre or two, so distant aircraft are missed. Periodically focus on a distant object, such as a wingtip or the horizon, to reset.",
    reference: "TC AIM AIR 3.5",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Vapour lock in a fuel system is",
    options: [
      "water freezing in the fuel lines in winter.",
      "a blocked fuel tank vent.",
      "fuel vapour bubbles blocking fuel flow.",
      "the fuel selector jamming between tanks.",
    ],
    answer: 2,
    explain:
      "Hot fuel or low pressure (at altitude or after a hot shutdown) can boil volatile fuel in the lines, forming vapour that interrupts flow. MOGAS is more prone to it. Electric boost pumps and following the flight manual's hot-start procedure help.",
    reference: "TP 12880 AGK: fuel system, vapour lock",
  },
];
