import type { Question } from "../../../types";

// Canada TC PPL -- Aeronautics - General Knowledge, batch 2.
// Original questions on topics not covered in batch 1. Weight-shift, glide
// and load-factor answers were computed numerically before being written.
const SYSTEM = "Aeronautics - General Knowledge";

export const CANADA_TC_PPL_AERONAUTICS_2_QUESTIONS: Question[] = [
  // ---- Engines and systems ----
  {
    id: 1,
    system: SYSTEM,
    q: "During the run-up magneto check, switching to one magneto produces no RPM drop at all. This most likely indicates",
    options: [
      "both magnetos and their plugs are in perfect condition.",
      "the carburettor heat control is stuck in the on position.",
      "the mixture is too rich for an accurate magneto check.",
      "a broken P-lead or switch fault, so a magneto may stay live.",
    ],
    answer: 3,
    explain:
      "A small RPM drop on each magneto is normal, because the engine is running on one plug per cylinder. No drop at all suggests the 'off' side is not actually being grounded, usually from a broken P-lead or ignition switch fault. That magneto stays live, and the propeller could fire if turned by hand. It needs maintenance before flight.",
    reference: "TP 12880 AGK: engines, principle of the magneto",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "After starting a piston engine, if oil pressure does not rise within the time stated in the flight manual (typically about 30 seconds), the pilot should",
    options: [
      "increase RPM to help the oil pump build pressure.",
      "shut the engine down.",
      "taxi slowly to let the oil warm up.",
      "apply carburettor heat to thin the oil.",
    ],
    answer: 1,
    explain:
      "Without oil pressure, the engine is running without lubrication and can be damaged within seconds. Shut it down and have it checked. Adding RPM makes the damage worse.",
    reference: "TP 12880 AGK: lubricating systems; engine limitations and operations",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Cowl flaps on an air-cooled engine are normally",
    options: [
      "closed on the ground and for takeoff, so the engine warms up quickly.",
      "open in cruise, to keep the cylinder head temperature as low as possible.",
      "open on the ground and in the climb; closed or partly closed in cruise.",
      "kept fully closed at all times, except when fighting an engine fire.",
    ],
    answer: 2,
    explain:
      "On the ground and in the climb, airspeed is low and power is high, so maximum cooling is needed: cowl flaps open. In cruise and descent there is more cooling airflow, so they are closed or partly closed to avoid over-cooling and reduce drag.",
    reference: "TP 12880 AGK: engines, methods of cooling",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "A carburetted engine is normally shut down by",
    options: [
      "moving the mixture to idle cut-off.",
      "turning the magneto switch off at high RPM.",
      "closing the fuel selector and waiting.",
      "turning off the master switch.",
    ],
    answer: 0,
    explain:
      "Moving the mixture to idle cut-off starves the engine of fuel, so it stops cleanly and leaves little fuel in the cylinders. Only then are the magnetos switched off. Shutting down on the magnetos can leave a combustible mixture behind and allow dieseling.",
    reference: "TP 12880 AGK: carburation, mixture controls",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "The engine primer must be locked in after starting because",
    options: [
      "it would otherwise slowly drain the battery during flight.",
      "fuel could be drawn in, making the mixture far too rich.",
      "an unlocked primer blocks the carburettor heat valve open.",
      "the primer knob also controls the cowl flaps when pulled.",
    ],
    answer: 1,
    explain:
      "An unlocked primer can let fuel be sucked into the intake, enriching the mixture enough to cause rough running or even engine stoppage. Primers spray fuel directly into the intake ports for starting only.",
    reference: "TP 12880 AGK: fuel system, primers",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "If a fuel tank vent becomes blocked in flight,",
    options: [
      "fuel will flow faster, because the tank is pressurized.",
      "the fuel quantity gauge will read full.",
      "nothing happens, since vents are only used during refuelling.",
      "a partial vacuum forms in the tank, and fuel flow can reduce or stop.",
    ],
    answer: 3,
    explain:
      "As fuel is used, air must enter the tank through the vent to replace it. A blocked vent (for example by ice or an insect nest) lets a vacuum develop, which can starve the engine and, in some tanks, collapse the tank. Check the vents during preflight.",
    reference: "TP 12880 AGK: fuel system, venting",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "When sampling fuel from the sumps before flight, water appears",
    options: [
      "as a separate bead or layer at the bottom of the sample.",
      "as a thin, shiny film floating on top of the fuel.",
      "mixed evenly through it, giving a cloudy blue colour.",
      "only as a smell of kerosene, with no visible sign.",
    ],
    answer: 0,
    explain:
      "Water is heavier than gasoline, so it collects in the lowest points of the tanks and appears as a distinct bead or layer at the bottom of the sampler. Keep draining until the samples are clean. Ice, sediment, and the wrong fuel colour or smell are also reasons not to fly.",
    reference: "TP 12880 AGK: fuel contamination and deterioration",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Automotive gasoline (MOGAS) may be used in an aircraft engine",
    options: [
      "in any engine certified for 80-octane AVGAS, without approval.",
      "whenever AVGAS is unavailable at the aerodrome, as a backup.",
      "only if the aircraft and engine are approved for it (e.g. STC).",
      "in any engine at all, as long as it is mixed 50/50 with 100LL.",
    ],
    answer: 2,
    explain:
      "MOGAS may only be used if the aircraft and engine are approved for it (usually by STC), with any limitations followed. It is more prone to vapour lock and carburettor icing than AVGAS, and some blends with alcohol are not acceptable.",
    reference: "TP 12880 AGK: fuels; TP 10737",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "A circuit breaker pops in flight. Good practice is to",
    options: [
      "hold it in firmly with a finger until the system works again.",
      "reset it once after it cools; if it pops again, leave it out.",
      "replace it with a higher-rated breaker as soon as you land.",
      "keep resetting it as often as needed until it stays in.",
    ],
    answer: 1,
    explain:
      "A circuit breaker protects wiring from overload. A single reset after a short cooling period is usually acceptable, but if it trips again there is a real fault, and forcing it can cause an electrical fire. Follow the flight manual for the affected system.",
    reference: "TP 12880 AGK: electrical system, circuit breakers and fuses",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "On a constant-speed propeller aircraft, to reduce power for cruise the pilot normally",
    options: [
      "reduces RPM first with the prop lever, then reduces MP.",
      "reduces MP with the throttle first, then reduces RPM.",
      "moves the throttle and prop levers fully back together.",
      "leans the mixture first, then brings the throttle back.",
    ],
    answer: 1,
    explain:
      "To reduce power: throttle (manifold pressure) back first, then propeller (RPM). To increase power: propeller forward first, then throttle. This sequence avoids high manifold pressure at low RPM, which over-stresses the engine.",
    reference: "TP 12880 AGK: propellers, variable pitch; engine limitations",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "With a fixed-pitch propeller and the throttle left alone, entering a dive makes the RPM",
    options: [
      "increase, as airflow drives the propeller faster.",
      "decrease, because the engine has more load on it.",
      "stay constant, because a governor holds the RPM.",
      "drop to idle automatically to protect the engine.",
    ],
    answer: 0,
    explain:
      "With a fixed-pitch propeller, RPM changes with airspeed: it increases in a dive (risking an overspeed beyond the red line) and decreases in a climb. Only a constant-speed propeller has a governor holding RPM.",
    reference: "TP 12880 AGK: propellers, fixed pitch",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "In flight, the suction (vacuum) gauge reads well below its normal green range. The pilot should suspect",
    options: [
      "an alternator failure, shown first on the suction gauge.",
      "a blocked pitot tube affecting the vacuum line.",
      "a vacuum failure: expect the AI and HI to become unreliable.",
      "carburettor ice reducing the engine-driven pump's output.",
    ],
    answer: 2,
    explain:
      "Low suction means the vacuum-driven gyros (usually the attitude and heading indicators) will slow down and give wrong indications, often gradually. Cross-check against the turn coordinator, compass and outside references.",
    reference: "TP 12880 AGK: other aircraft systems, vacuum",
  },

  // ---- Theory of flight ----
  {
    id: 13,
    system: SYSTEM,
    q: "Bernoulli's principle states that, in a moving fluid, as speed increases",
    options: [
      "pressure increases.",
      "temperature increases.",
      "density increases.",
      "pressure decreases.",
    ],
    answer: 3,
    explain:
      "In a moving fluid, total energy is constant, so where the speed rises the static pressure falls. Air speeding up over the curved upper surface of a wing gives lower pressure above, contributing to lift. Newton's third law (air deflected down, wing pushed up) describes the same lift from another angle.",
    reference: "TP 12880 AGK: principles of flight, Bernoulli's theorem",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "At a constant angle of attack, if airspeed doubles, lift becomes",
    options: [
      "twice as great, as lift is proportional to speed.",
      "four times as great, since lift varies with speed squared.",
      "half as great, because the wing needs less lift.",
      "unchanged, because angle of attack is constant.",
    ],
    answer: 1,
    explain:
      "Lift is proportional to the square of the airspeed (L = CL × ½ρV² × S). Doubling the speed gives 2² = 4 times the lift at the same angle of attack. That is why angle of attack must be reduced as speed increases to stay level.",
    reference: "TP 12880 AGK: forces acting on an aeroplane, lift",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A wing stalls when",
    options: [
      "airspeed drops below the bottom of the white arc, in any configuration.",
      "the nose is raised more than 15° above the horizon at any airspeed.",
      "it exceeds its critical angle of attack, at any speed or attitude.",
      "engine power is reduced to idle while the nose is held up high.",
    ],
    answer: 2,
    explain:
      "A stall happens when the critical angle of attack is exceeded and the airflow separates. It can happen at any speed or attitude, for example in a steep turn or a sharp pull-up at high speed. The published stall speeds only apply at 1 g and a given weight and configuration.",
    reference: "TP 12880 AGK: stalls; relative airflow and angle of attack",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "The standard spin recovery for most light aeroplanes (check the flight manual) is",
    options: [
      "power idle, ailerons neutral, opposite rudder, elevator forward.",
      "full power, full back elevator, and ailerons against the rotation.",
      "ailerons against the rotation, keeping power and elevator unchanged.",
      "rudder in the direction of rotation, power idle, and full back elevator.",
    ],
    answer: 0,
    explain:
      "The usual sequence is: Power idle, Ailerons neutral, Rudder full opposite to the rotation, Elevator forward (PARE). When rotation stops, centralize the rudder and recover from the dive smoothly. Using ailerons against the spin can make it worse.",
    reference: "TP 12880 AGK: spins",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "The main difference between a spin and a spiral dive is that in a spiral dive",
    options: [
      "the wing is stalled and airspeed stays low.",
      "the aircraft rotates about its vertical axis at a constant low speed.",
      "only the rudder can be used for recovery.",
      "the wing is not stalled, and airspeed is high and increasing.",
    ],
    answer: 3,
    explain:
      "A spin is a stalled condition with low, steady airspeed and autorotation. A spiral dive is not stalled: the nose is low, the bank steep, and airspeed increases rapidly. Recover from a spiral by reducing power, levelling the wings, then easing out of the dive, without pulling hard while banked.",
    reference: "TP 12880 AGK: spirals; spins",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "An aeroplane with a glide ratio of 10:1 is gliding at 5 000 ft AGL with no wind. It can glide about",
    options: [
      "5 NM.",
      "8 NM.",
      "10 NM.",
      "50 NM.",
    ],
    answer: 1,
    explain:
      "10:1 means 10 ft forward for every foot of height: 5 000 × 10 = 50 000 ft, which is about 8.2 NM (one NM is about 6 076 ft). A headwind reduces this and a tailwind extends it.",
    reference: "TP 12880 AGK: gliding for range",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "When gliding into a strong headwind, to cover the greatest distance over the ground the pilot should",
    options: [
      "fly slightly faster than the normal best glide speed.",
      "fly slower than best glide speed to stay in the air longer.",
      "lower the flaps to increase lift.",
      "keep exactly the published best glide speed.",
    ],
    answer: 0,
    explain:
      "In a headwind, a slightly higher speed reduces the time spent exposed to the wind and improves distance over the ground. In a tailwind, a slightly lower speed takes more advantage of the wind. Flaps add drag and shorten the glide.",
    reference: "TP 12880 AGK: gliding for range",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Compared with a lightly loaded aeroplane, the same aeroplane at maximum weight has",
    options: [
      "a shorter glide distance from the same height, since it sinks faster.",
      "a lower stall speed, because the extra weight improves stability.",
      "a higher best glide speed, but about the same glide distance.",
      "a lower best glide speed, giving a longer glide from the same height.",
    ],
    answer: 2,
    explain:
      "The best lift/drag ratio (and so the maximum glide distance in still air) does not depend on weight, but a heavier aircraft must fly faster to achieve it. Weight raises the stall speed and Va too.",
    reference: "TP 12880 AGK: gliding; effects of change of weight",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "To fly for maximum endurance (longest time aloft), the pilot uses",
    options: [
      "the best-range airspeed and the matching power setting.",
      "maximum continuous power at the highest safe altitude.",
      "an airspeed close to the never-exceed speed.",
      "less power and airspeed than for best range.",
    ],
    answer: 3,
    explain:
      "Endurance is about the lowest fuel flow per hour, which occurs at a low power setting and a speed well below the best-range speed. Range is about the lowest fuel per mile. Endurance is useful when holding or waiting for weather to clear.",
    reference: "TP 12880 AGK: flying for range; flying for endurance",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "In a level 45° banked turn, the load factor is about",
    options: [
      "1.15 g.",
      "1.41 g.",
      "2.0 g.",
      "1.0 g.",
    ],
    answer: 1,
    explain:
      "Load factor in a level turn = 1 ÷ cos(bank). At 45°, 1 ÷ 0.707 ≈ 1.41 g. At 30° it is 1.15 g, and at 60° it is 2.0 g. Above about 45°, it climbs very quickly.",
    reference: "TP 12880 AGK: forces acting on an aircraft during manoeuvres",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "In a level turn, the force that pulls the aeroplane toward the centre of the turn is",
    options: [
      "the horizontal component of lift.",
      "the rudder's side force.",
      "thrust from the propeller.",
      "centrifugal force from the engine.",
    ],
    answer: 0,
    explain:
      "Banking tilts the lift vector. Its horizontal component provides the centripetal force that turns the aircraft, while its vertical component must still balance weight, so total lift (and angle of attack) must increase. The rudder only keeps the turn coordinated.",
    reference: "TP 12880 AGK: centrifugal and centripetal force",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "At the same bank angle, increasing true airspeed",
    options: [
      "decreases the radius of turn and increases the rate.",
      "has no effect on radius or rate of turn.",
      "decreases both the radius and the rate of turn.",
      "increases the radius of turn and decreases the rate.",
    ],
    answer: 3,
    explain:
      "At a given bank, a faster aircraft makes a wider, slower turn. To turn tightly, as in a canyon or a steep turn to avoid terrain, slow down and increase the bank, staying well above the stall speed for that bank.",
    reference: "TP 12880 AGK: bank and speed vs rate and radius of turn",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "A trim tab on the elevator moves",
    options: [
      "in the same direction as the elevator movement it produces.",
      "opposite to the elevator, and airflow on it holds the elevator.",
      "only when the autopilot is engaged and holding altitude.",
      "up and down together with the stabilizer, as one surface.",
    ],
    answer: 1,
    explain:
      "A trim tab deflects opposite to the desired elevator movement: tab up pushes the elevator down (nose down). Airflow on the tab holds the elevator in position, removing the control force the pilot would otherwise hold.",
    reference: "TP 12880 AGK: trim and trimming devices",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "An aeroplane that is displaced in pitch and then oscillates with decreasing amplitude back to its original attitude shows",
    options: [
      "positive static and positive dynamic stability.",
      "neutral static stability.",
      "negative dynamic stability.",
      "positive static stability but negative dynamic stability.",
    ],
    answer: 0,
    explain:
      "Positive static stability is the initial tendency to return toward the original attitude. Positive dynamic stability means the oscillations that follow die out over time. If they grew, the aircraft would have negative dynamic stability.",
    reference: "TP 12880 AGK: stability, inherent stability",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "Stall strips on the leading edge near the wing root",
    options: [
      "make the root stall first, so the ailerons remain effective.",
      "make the tips stall first, giving a sharper stall warning.",
      "reduce induced drag in cruise.",
      "replace the need for a stall warning horn.",
    ],
    answer: 0,
    explain:
      "Stall strips are small sharp wedges that trip the airflow near the root at high angles of attack. The root then stalls before the tips, so the ailerons keep working and the stall is gentler, with buffet felt on the tail as a warning.",
    reference: "TP 12880 AGK: design of the wing, wing fences, stall strips",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "Leading-edge slots allow a wing to",
    options: [
      "fly faster in cruise, with less drag from the wing.",
      "reach a higher angle of attack before the airflow separates.",
      "carry more fuel in the extra space at the leading edge.",
      "reduce lift for steeper descents, as spoilers do.",
    ],
    answer: 1,
    explain:
      "A slot ducts high-pressure air from below the wing to the upper surface, energizing the boundary layer and delaying separation. The wing can reach a higher angle of attack and maximum lift, lowering the stall speed. Spoilers do the opposite and reduce lift.",
    reference: "TP 12880 AGK: design of the wing, slots and slats",
  },

  // ---- Flight instruments ----
  {
    id: 29,
    system: SYSTEM,
    q: "When the alternate static source (inside the cabin) is selected in an unpressurized aeroplane, the altimeter and airspeed indicator usually",
    options: [
      "read slightly lower than with the normal static source.",
      "stop working entirely until the normal source is reselected.",
      "read exactly the same as they did on the normal source.",
      "read slightly higher than with the normal static source.",
    ],
    answer: 3,
    explain:
      "Cabin pressure is usually a little lower than outside static pressure because of airflow around the fuselage. Lower static pressure makes the altimeter read higher and the ASI read faster, and the VSI may briefly show a climb when the source is selected. The flight manual gives corrections.",
    reference: "TP 12880 AGK: pitot static system, alternate static source and errors",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "The basic altimeter works by",
    options: [
      "measuring the difference between pitot and static pressure.",
      "sealed aneroid capsules that respond to static pressure.",
      "timing radio signals reflected back from the ground below.",
      "sensing the drop in outside air temperature with altitude.",
    ],
    answer: 1,
    explain:
      "A pressure altimeter is an aneroid barometer calibrated in feet. As static pressure falls with height, the sealed capsules expand and drive the pointers. The setting window (Kollsman window) adjusts it to the current altimeter setting. A radar altimeter measures height with radio signals.",
    reference: "TP 12880 AGK: altimeter, principles of operation",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "A vacuum-driven attitude indicator may show a slight nose-up pitch during",
    options: [
      "deceleration, for example when power is reduced.",
      "a steady climb at constant airspeed.",
      "acceleration, such as on the takeoff roll.",
      "level flight at a constant cruise speed.",
    ],
    answer: 2,
    explain:
      "Acceleration can make the attitude indicator show a false climb (nose up), and deceleration a false descent. That is one reason to cross-check other instruments and the outside view, especially after takeoff in poor visibility.",
    reference: "TP 12880 AGK: attitude indicator, errors",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "Gyroscopic precession means that a force applied to the rim of a spinning gyro",
    options: [
      "acts 90° further on, in the direction of rotation.",
      "acts at exactly the point on the rim where it was applied.",
      "is cancelled out completely by the gyro's rigidity in space.",
      "acts at the point 180° around from where it was applied.",
    ],
    answer: 0,
    explain:
      "A force on a spinning rotor is felt 90° later in the direction of rotation. This is how the turn coordinator senses turns, and it also explains why raising the tail of a taildragger on takeoff causes a left yaw.",
    reference: "TP 12880 AGK: gyroscope, precession",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "Rigidity in space is the property of a gyroscope that",
    options: [
      "makes it precess 90° when a force is applied to its rim.",
      "makes it slow down gradually after the power source fails.",
      "makes it align itself with magnetic north, like a compass.",
      "keeps its spin axis fixed in space unless a force acts on it.",
    ],
    answer: 3,
    explain:
      "A spinning gyro resists changes to the direction of its spin axis. The attitude and heading indicators rely on this, because the aircraft moves around a gyro whose axis stays put. Precession is the second gyro property.",
    reference: "TP 12880 AGK: gyroscope, inertia (rigidity in space)",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "A magnetic compass should be considered unserviceable if",
    options: [
      "its reading swings briefly in moderate turbulence.",
      "it has a large bubble, or discoloured or leaking fluid.",
      "it lags slightly when turning from a northerly heading.",
      "its deviation card shows corrections of 2° to 3°.",
    ],
    answer: 1,
    explain:
      "The compass fluid damps the card's movement. A large bubble, leakage or discoloured fluid means the card can swing wildly or stick. Brief swings in turbulence and turning errors are normal, and small deviations are recorded on the card.",
    reference: "TP 12880 AGK: magnetic compass, compass serviceability",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "A common instrument-scanning error is",
    options: [
      "cross-checking each instrument against the others.",
      "returning to the attitude indicator between other instruments.",
      "using outside references when they are available.",
      "fixating on one instrument and neglecting the others.",
    ],
    answer: 3,
    explain:
      "Fixation (staring at one instrument), omission (leaving one out of the scan) and emphasis (relying too heavily on one) are the classic scan errors. A good scan keeps returning to the attitude indicator and cross-checks performance instruments.",
    reference: "TP 12880 AGK: instrument flying, instrument scan and interpretation",
  },

  // ---- Flight operations, weight and balance ----
  {
    id: 36,
    system: SYSTEM,
    q: "An aeroplane weighs 2 400 lb with its CG at 40.0 in aft of datum. A 60 lb bag is moved from 30 in to 90 in aft of datum. The new CG is",
    options: [
      "40.0 in, since total weight is unchanged.",
      "41.5 in aft of datum.",
      "38.5 in aft of datum.",
      "43.0 in aft of datum.",
    ],
    answer: 1,
    explain:
      "Change in CG = weight moved × distance moved ÷ total weight = 60 × 60 ÷ 2 400 = 1.5 in. The bag moved aft, so the CG moves aft: 40.0 + 1.5 = 41.5 in. Total weight is unchanged, but the moment is not.",
    reference: "TP 12880 AGK: weight and balance, load adjustment",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "Runway 27 is so numbered because",
    options: [
      "it is the 27th runway built at that aerodrome.",
      "its true bearing is 027°.",
      "its magnetic direction is approximately 270°.",
      "it is 2 700 ft long.",
    ],
    answer: 2,
    explain:
      "Runway numbers are the magnetic direction rounded to the nearest 10°, with the last zero dropped. Runway 27 faces about 270° magnetic, and its other end is Runway 09. In the northern domestic airspace, runways are numbered by true direction.",
    reference: "TP 12880 AGK: flight operations, runway numbering",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "The runway area before a displaced threshold may be used",
    options: [
      "for takeoff and roll-out, but not for touchdown.",
      "only for parking aircraft and for run-ups.",
      "for touchdown, but never for takeoff.",
      "for nothing at all, as it is permanently closed.",
    ],
    answer: 0,
    explain:
      "A displaced threshold is marked with white arrows leading to the threshold bar. The area before it is runway that can be used for takeoff and the landing roll-out, but landings must touch down beyond the threshold. Chevrons mark areas that cannot be used at all.",
    reference: "TP 12880 AGK: flight operations, displaced threshold",
  },
  {
    id: 39,
    system: SYSTEM,
    q: "Taxiing a nosewheel aeroplane with a strong quartering tailwind from the left, the controls should be positioned",
    options: [
      "control wheel left (toward the wind), elevator full back.",
      "ailerons neutral and the elevator held full back.",
      "control wheel right, with the elevator held neutral.",
      "control wheel right (away from wind), elevator down.",
    ],
    answer: 3,
    explain:
      "With a quartering tailwind, 'dive away from the wind': control wheel turned away from the wind and pushed forward, so the wind cannot get under the left wing or the tail. With a quartering headwind, 'climb into the wind': wheel turned toward the wind and elevator neutral.",
    reference: "TP 12880 AGK: flight operations, taxiing; effects of wind",
  },
  {
    id: 40,
    system: SYSTEM,
    q: "Compared with a level, paved, dry runway, takeoff distance is increased by",
    options: [
      "a downslope runway that helps acceleration.",
      "a stronger headwind component on the runway.",
      "an upslope runway, or long wet grass.",
      "a lower density altitude at the aerodrome.",
    ],
    answer: 2,
    explain:
      "An upslope, soft or wet surface, long grass, snow and slush all slow acceleration and lengthen the takeoff roll. The flight manual or TC guidance gives correction factors. A headwind, downslope and low density altitude all shorten it.",
    reference: "TP 12880 AGK: effect of runway surfaces; upslope and downslope runway",
  },
  {
    id: 41,
    system: SYSTEM,
    q: "When crossing a mountain ridge in a light aeroplane, the recommended technique is to",
    options: [
      "cross at 90° to the ridge, at minimum height, to spend less time over it.",
      "approach at about 45°, high enough to cross, with room to turn away.",
      "fly along the lee side of the ridge, where the air is usually smoothest.",
      "cross only in the strongest winds of the day, when the air is well mixed.",
    ],
    answer: 1,
    explain:
      "Approaching at about 45° lets you turn away toward lower terrain if downdrafts are stronger than expected. Cross with ample height (often 1 000 to 2 000 ft above the ridge), and remember that the lee side has downdrafts and turbulence.",
    reference: "TP 12880 AGK: flight operations, mountain flying",
  },
  {
    id: 42,
    system: SYSTEM,
    q: "Type I de-icing fluid, compared with Type IV,",
    options: [
      "gives a much longer holdover time than Type IV.",
      "is used only on engine intakes, not on wings.",
      "is thickened, so it stays on the wing during the takeoff run.",
      "is applied hot to remove ice but protects only briefly.",
    ],
    answer: 3,
    explain:
      "Type I is unthickened and is mainly used heated to remove frost, ice and snow; it offers very limited anti-icing protection. Types II and IV are thickened and give longer holdover times, with Type IV the longest. The holdover time decides how long you have before takeoff.",
    reference: "TC AIM AIR 2.12",
  },
  {
    id: 43,
    system: SYSTEM,
    q: "After a forced landing in a remote area with no injuries, the general advice is to",
    options: [
      "stay with the aircraft, which searchers can spot more easily.",
      "walk toward the nearest road as soon as it is light enough.",
      "leave a note and set out along the planned route of flight.",
      "turn the ELT off to save the battery for later.",
    ],
    answer: 0,
    explain:
      "An aircraft is far easier to spot than a person on foot, and it provides shelter and equipment. Stay with it, keep the ELT on, prepare signals (three fires in a triangle is a recognized distress signal), and conserve energy.",
    reference: "TP 12880 AGK: search and rescue, survival basic techniques",
  },

  // ---- Human factors ----
  {
    id: 44,
    system: SYSTEM,
    q: "On approach to an upsloping runway, a pilot without experience of it tends to feel",
    options: [
      "too low, and so flies a higher-than-normal approach.",
      "too high, and so flies a lower-than-normal approach.",
      "no difference, since slope cannot be seen from the air.",
      "too fast, and so slows down too much.",
    ],
    answer: 1,
    explain:
      "An upsloping runway looks longer and steeper, as if you were high, so pilots tend to descend too low. A narrow or long runway has the same effect. A downsloping or wide runway gives the opposite illusion. Use a VASIS or PAPI where available.",
    reference: "TP 12880 AGK: human factors, visual illusions",
  },
  {
    id: 45,
    system: SYSTEM,
    q: "Rapid acceleration in cloud or on a dark night (for example, during a go-around) can create the illusion that the aeroplane is",
    options: [
      "pitching nose-up, which can lead to pushing the nose down.",
      "banking to the left, which can lead to a right roll input.",
      "descending, which can lead the pilot to climb too steeply.",
      "flying level, when it is actually in a gentle turn.",
    ],
    answer: 0,
    explain:
      "The somatogravic illusion: forward acceleration feels like a nose-up tilt, so a pilot without visual references may push forward and fly into the ground. Deceleration feels like nose-down. The answer is to trust the attitude indicator.",
    reference: "TP 12880 AGK: human factors, vestibular illusions",
  },
  {
    id: 46,
    system: SYSTEM,
    q: "For collision avoidance in daylight, an effective visual scan technique is to",
    options: [
      "sweep the eyes continuously across the windshield without stopping.",
      "look straight ahead only, since that is where traffic comes from.",
      "move the eyes in short steps of about 10°, pausing on each sector.",
      "check outside once every 5 minutes, then concentrate on the instruments.",
    ],
    answer: 2,
    explain:
      "The eyes only detect objects well when they stop. Scanning in steps of about 10°, pausing roughly a second on each sector, works much better than a continuous sweep. A target on a collision course shows little relative movement and grows only at the last moment.",
    reference: "TP 12880 AGK: visual scanning techniques; TC AIM AIR 3.5",
  },
  {
    id: 47,
    system: SYSTEM,
    q: "At night, a dim light is often easier to see by",
    options: [
      "looking slightly to one side of it, using off-centre vision.",
      "staring directly at it without blinking.",
      "turning up the bright white cockpit lights.",
      "closing one eye to concentrate on it.",
    ],
    answer: 0,
    explain:
      "The centre of the retina (the cones) works poorly in low light. The rods, which surround it, are more sensitive at night, so looking 10° to 20° off-centre makes dim objects easier to see. Full dark adaptation takes about 30 minutes and is lost quickly with bright light.",
    reference: "TP 12880 AGK: visual scanning techniques; TC AIM AIR 3.5",
  },
  {
    id: 48,
    system: SYSTEM,
    q: "The hazardous attitude 'invulnerability' is countered by the thought",
    options: [
      "'Follow the rules; they are usually right.'",
      "'Not so fast; think first.'",
      "'Taking chances is foolish.'",
      "'It could happen to me.'",
    ],
    answer: 3,
    explain:
      "The five hazardous attitudes and their antidotes: anti-authority, 'follow the rules'; impulsivity, 'not so fast, think first'; invulnerability, 'it could happen to me'; macho, 'taking chances is foolish'; resignation, 'I'm not helpless'.",
    reference: "TP 12880 AGK: aviation psychology, hazardous attitudes",
  },
  {
    id: 49,
    system: SYSTEM,
    q: "The 'IMSAFE' checklist is used to",
    options: [
      "check the aircraft's emergency and survival equipment.",
      "assess the pilot's own fitness to fly before each flight.",
      "brief passengers on seat belts, exits and equipment.",
      "decide whether the forecast weather is suitable for VFR.",
    ],
    answer: 1,
    explain:
      "IMSAFE is a personal checklist: Illness, Medication, Stress, Alcohol, Fatigue and Eating (or Emotion). Any 'no' is a reason to reconsider flying, because pilot condition is one of the most common factors in accidents.",
    reference: "TP 12880 AGK: the pilot and the operating environment",
  },
  {
    id: 50,
    system: SYSTEM,
    q: "In threat and error management, a 'threat' is",
    options: [
      "an error made by the pilot, such as a wrong frequency.",
      "an undesired aircraft state, such as being fast on final.",
      "an outside condition that raises risk, such as weather.",
      "a deliberate violation of the regulations by the crew.",
    ],
    answer: 2,
    explain:
      "Threats come from outside the crew (weather, terrain, traffic, ATC, aircraft defects, passengers). Errors are the crew's own actions or omissions. Unmanaged threats and errors can lead to an undesired aircraft state, the last chance to recover before an incident.",
    reference: "TP 12880 AGK: aviation psychology, threat and error management",
  },
];
