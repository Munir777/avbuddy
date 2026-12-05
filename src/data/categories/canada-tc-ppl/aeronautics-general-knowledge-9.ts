import type { Question } from "../../../types";

const SYSTEM = "Aeronautics - General Knowledge";

// Canada TC PPL -- AGK batch 9: winter operations (fuel tank condensation,
// crankcase breather icing, cold batteries, taxiing on ice and snow,
// whiteout and glassy-water landings). Original questions; standard
// Canadian winter-operations practice (TP 12880 syllabus).

export const CANADA_TC_PPL_AERONAUTICS_9_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "To reduce water contamination in the fuel, an aircraft parked overnight in cold weather should normally have its tanks",
    options: [
      "left nearly empty.",
      "filled.",
      "opened to vent moisture.",
      "drained completely.",
    ],
    answer: 1,
    explain:
      "Air in the empty part of a tank contains moisture that condenses on cold tank walls overnight. Full tanks leave little air space. Sump the tanks before flight in any case.",
    reference: "TP 12880 AGK: fuel systems, winter operations",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "In very cold weather, a frozen crankcase breather line can",
    options: [
      "improve engine cooling in the climb.",
      "push oil out of the engine.",
      "make the oil pressure gauge read zero with no other effect.",
      "stop both magnetos from producing a spark.",
    ],
    answer: 1,
    explain:
      "Moisture in the breather gases can freeze at the outlet and block it. Pressure builds in the crankcase and can blow oil out through seals or the filler, leading to oil loss. Winterization kits and a check of the breather outlet guard against this.",
    reference: "TP 12880 AGK: engines, winter operations",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Compared with a warm day, a lead-acid aircraft battery in very cold weather",
    options: [
      "delivers more starting power than usual.",
      "no change.",
      "delivers much less power.",
      "charges faster in flight, so starting is easier.",
    ],
    answer: 2,
    explain:
      "Cold slows the battery's chemistry, cutting its output, just when thick oil makes the engine hardest to crank. Preheating the engine (and keeping the battery warm or charged) makes starts much easier. A discharged battery can also freeze.",
    reference: "TP 12880 AGK: electrical systems, winter operations",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "When taxiing on an icy or snow-covered surface, the pilot should",
    options: [
      "go faster.",
      "rely mainly on differential braking to steer.",
      "taxi slowly and expect poor braking.",
      "All of the above.",
    ],
    answer: 2,
    explain:
      "Brakes and nosewheel steering may be nearly useless on ice. Taxi slowly, leave room to stop, and be careful of wind and propeller blast turning the aircraft. Keep clear of snowbanks with the wingtips and propeller.",
    reference: "TP 12880 AGK: flight operations, winter operations",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Landing on a snow surface in flat light or whiteout, with no reliable height cues, a safe technique is to",
    options: [
      "flare at the usual height, using the snow as a reference.",
      "hold a constant, low rate of descent.",
      "dive steeply so the surface becomes visible sooner.",
      "land with full power and the flaps retracted.",
    ],
    answer: 1,
    explain:
      "Without depth cues you can't judge the flare. Establish a landing attitude and a low, constant rate of descent with power, near a reference such as trees or a shoreline if possible, and hold it until contact. The same method is used for glassy water.",
    reference: "TP 12880 AGK: flight operations; TC AIM AIR 2.12.7",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Glassy (calm, mirror-like) water is hazardous for seaplane landings because",
    options: [
      "it causes the floats to stick to the surface.",
      "it is hard.",
      "height is very hard to judge.",
      "it produces strong mechanical turbulence near the surface.",
    ],
    answer: 2,
    explain:
      "A mirror-smooth surface reflects the sky and gives no texture to judge height, so pilots may fly into the water or flare too high. Use the glassy-water technique: power-on, constant attitude and low rate of descent, starting over a shoreline reference.",
    reference: "TP 12880 AGK: flight operations, seaplanes",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "After a cold-weather start, the oil pressure should rise",
    options: [
      "within the POH time limit.",
      "never.",
      "slowly over about 10 minutes, which is normal in the cold.",
      "only once the engine reaches full power on run-up.",
    ],
    answer: 0,
    explain:
      "Thick, cold oil can take a little longer to show pressure, but if it doesn't come up within the POH time, shut down to avoid damage. Warm up at the recommended RPM before run-up, and don't take off until the oil temperature is in range.",
    reference: "TP 12880 AGK: engines, winter operations",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Snow or ice blocking the static port(s) after the aircraft is parked outside can cause",
    options: [
      "pitot-static instruments to read wrongly.",
      "only the magnetic compass to read wrongly.",
      "the attitude indicator to tumble during takeoff.",
      "nothing.",
    ],
    answer: 0,
    explain:
      "All three pressure instruments use static pressure. A blocked static port freezes the altimeter and VSI and makes the ASI read wrongly. Check the ports during the walk-around, especially after snow, freezing rain or washing.",
    reference: "TP 12880 AGK: pitot-static instruments",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "A wheel-ski aircraft lands on snow after sitting with warm skis on wet snow. On the next start, the skis may",
    options: [
      "slide more easily.",
      "be frozen to the surface.",
      "have no effect on the takeoff.",
      "make the aircraft yaw toward the warmer ski.",
    ],
    answer: 1,
    explain:
      "Skis warmed by movement melt a thin layer of snow; when parked, it refreezes and can lock them down. Park on poles, boughs or planks, or move the aircraft before it freezes in, and check the skis are free before applying power.",
    reference: "TP 12880 AGK: flight operations, ski operations",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "An engine cover and preheater are used before a winter flight. The main reason for preheating is to",
    options: [
      "melt snow on the wings.",
      "warm the oil and engine so they turn freely and lubricate properly at start.",
      "dry the fuel.",
      "charge the battery.",
    ],
    answer: 1,
    explain:
      "Cold oil is thick: the engine is hard to crank and oil reaches the bearings slowly, so most wear happens in cold starts. Preheating the engine (and oil) makes starting easier and safer for the engine. It does nothing for snow or frost on the airframe.",
    reference: "TP 12880 AGK: engines, winter operations",
  },
];
