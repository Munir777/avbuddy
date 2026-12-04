import type { Question } from "../../../types";

// Canada TC PPL -- Meteorology, batch 3.
// Original questions on topics not covered in batches 1 and 2.
const SYSTEM = "Meteorology";

export const CANADA_TC_PPL_METEOROLOGY_3_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "The actual (environmental) lapse rate is 3.5°C per 1 000 ft. Unsaturated air forced to rise in it will be",
    options: [
      "absolutely stable.",
      "neutral.",
      "absolutely unstable.",
      "stable until it saturates, then unchanged.",
    ],
    answer: 2,
    explain:
      "Rising unsaturated air cools at about 3°C per 1 000 ft (the dry adiabatic rate). If the surrounding air cools faster (3.5°C), the rising parcel stays warmer than its surroundings and keeps rising: absolute instability. A lapse rate less than the saturated rate is absolutely stable; one in between is conditionally unstable.",
    reference: "Meteorology theory: lapse rate and stability",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "An environmental lapse rate between the saturated and dry adiabatic rates describes air that is",
    options: [
      "absolutely stable, whether or not the air is saturated.",
      "conditionally unstable: unstable once saturated.",
      "absolutely unstable, whether or not the air is saturated.",
      "isothermal, with no temperature change at all with height.",
    ],
    answer: 1,
    explain:
      "If the air is lifted while unsaturated, it cools faster than its surroundings and sinks back (stable). Once saturated, it cools at the slower saturated rate, can become warmer than its surroundings and keep rising (unstable). This is a common setup for afternoon cumulus and thunderstorms.",
    reference: "Meteorology theory: lapse rate and stability",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "High clouds such as cirrus are composed mainly of",
    options: [
      "large supercooled water droplets.",
      "dust and smoke particles.",
      "warm water droplets.",
      "ice crystals.",
    ],
    answer: 3,
    explain:
      "High clouds form where the temperature is well below freezing, so they are made of ice crystals. That gives cirrus its wispy look and makes it a minor icing threat compared with mid- and low-level cloud containing supercooled water.",
    reference: "Meteorology theory: cloud classification",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "A halo around the sun or moon usually indicates",
    options: [
      "cirrostratus, often ahead of a warm front.",
      "a mature thunderstorm close to the observer.",
      "radiation fog forming over low ground overnight.",
      "an approaching dust storm with strong winds.",
    ],
    answer: 0,
    explain:
      "Halos are produced by light refracted through the ice crystals of cirrostratus. A thickening cirrostratus layer, followed by altostratus and lower cloud, is a classic sign of an approaching warm front.",
    reference: "Meteorology theory: cloud types and recognition",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Continuous moderate rain or snow from a thick, grey, featureless layer of cloud is typical of",
    options: [
      "cumulonimbus.",
      "cirrus.",
      "nimbostratus.",
      "altocumulus.",
    ],
    answer: 2,
    explain:
      "Nimbostratus is a thick, dark layer cloud producing continuous precipitation, usually ahead of a warm front, with low ceilings and poor visibility below. Cumulonimbus produces showers, often heavy, rather than steady precipitation.",
    reference: "Meteorology theory: cloud types; associated precipitation",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Mammatus (pouch-like) cloud on the underside of a thunderstorm anvil indicates",
    options: [
      "the storm is dissipating and is now safe to fly under.",
      "severe turbulence in and around the storm.",
      "fog will form after the storm passes.",
      "smooth air below the anvil.",
    ],
    answer: 1,
    explain:
      "Mammatus forms in strong sinking air under the anvil and is a sign of a vigorous storm with severe turbulence. Never fly under an anvil, which can also drop hail.",
    reference: "Meteorology theory: clouds, associated turbulence",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "An 'embedded' thunderstorm is especially dangerous because",
    options: [
      "it only occurs at night, when cloud tops are hard to see.",
      "it produces no turbulence until it starts to dissipate.",
      "it always produces tornadoes and large hail at the surface.",
      "it is hidden inside layer cloud and can't be seen to avoid.",
    ],
    answer: 3,
    explain:
      "Embedded cumulonimbus is surrounded by stratiform cloud or haze, so a pilot in or near that cloud cannot see it. Forecasts (GFA, SIGMET) and PIREPs are the main warnings. VFR pilots should stay well clear of areas forecast to have embedded CB.",
    reference: "Meteorology theory: thunderstorms; TC AIM MET 5",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A typical microburst",
    options: [
      "is under about 4 km across and lasts about 5–15 minutes.",
      "covers hundreds of kilometres and lasts for several days.",
      "only occurs when heavy rain is reaching the ground below.",
      "produces strong updrafts only, with no downdrafts at all.",
    ],
    answer: 0,
    explain:
      "A microburst is a small, intense downdraft (under about 4 km across) that spreads out on hitting the ground, usually lasting 5 to 15 minutes. It can occur with 'dry' storms where rain evaporates before reaching the ground (virga), so it is not always obvious.",
    reference: "Meteorology theory: thunderstorm hazards, microbursts",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "The 'first gust' or gust front of a thunderstorm",
    options: [
      "always arrives after the heaviest rain has passed.",
      "is a warm, calm area that comes just ahead of the storm.",
      "brings sudden wind shifts and gusts ahead of the storm.",
      "is felt only by aircraft flying above 10 000 ft ASL.",
    ],
    answer: 2,
    explain:
      "Cold outflow from the storm spreads out ahead of it as a gust front, with sudden wind shifts, strong gusts and low-level wind shear, sometimes well before the rain arrives. That is dangerous for takeoff and landing.",
    reference: "Meteorology theory: thunderstorm hazards, gust fronts",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "In winter, lake-effect snow squalls form when",
    options: [
      "very cold air crosses open, warmer lake water.",
      "warm, moist air moves over a frozen lake surface.",
      "a warm front stalls over the Prairies for several days.",
      "the wind is completely calm over a large lake at night.",
    ],
    answer: 0,
    explain:
      "Cold air picks up heat and moisture from open water, becomes unstable, and forms bands of heavy snow squalls downwind, such as along the lee shores of the Great Lakes. Visibility can drop to near zero within a few miles of clear air.",
    reference: "Meteorology theory: air mass modification",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "In the northern hemisphere, air circulates around a high-pressure area",
    options: [
      "anticlockwise, with rising air and cloud in the centre.",
      "clockwise, with sinking air and generally fair weather.",
      "clockwise, with rising air and thick, heavy cloud.",
      "in a straight line from the high toward the nearest low.",
    ],
    answer: 1,
    explain:
      "Highs (anticyclones) turn clockwise in the northern hemisphere, with subsiding air that usually brings fair weather, though haze, fog and low stratus can be trapped under the inversion. Lows turn anticlockwise with rising air and cloud.",
    reference: "Meteorology theory: pressure systems",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A trough of low pressure is",
    options: [
      "an elongated area of high pressure extending from a high.",
      "the region of light winds between two highs and two lows.",
      "a closed circular area of high pressure with light winds.",
      "an elongated area of low pressure, often with cloud.",
    ],
    answer: 3,
    explain:
      "A trough is an elongated extension of low pressure, often with convergence, cloud and precipitation along it. A ridge is an elongated area of high pressure. A col is the region between two highs and two lows.",
    reference: "Meteorology theory: pressure systems and their variations",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "In the lower atmosphere, pressure decreases with height by roughly",
    options: [
      "1 in Hg per 100 ft.",
      "0.1 in Hg per 1 000 ft.",
      "1 in Hg per 1 000 ft.",
      "10 in Hg per 1 000 ft.",
    ],
    answer: 2,
    explain:
      "Near sea level, pressure drops about 1 in Hg (about 34 hPa) per 1 000 ft. That is why a 1-inch altimeter setting error gives roughly a 1 000 ft altitude error.",
    reference: "Meteorology theory: atmospheric pressure and altimetry",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "As the temperature falls overnight while the moisture content stays the same, relative humidity",
    options: [
      "increases.",
      "decreases.",
      "stays the same.",
      "becomes zero.",
    ],
    answer: 0,
    explain:
      "Cooler air can hold less water vapour, so the same amount of moisture is a larger percentage of capacity: relative humidity rises. When it reaches 100%, the temperature has reached the dewpoint and fog, dew or frost can form.",
    reference: "Meteorology theory: relative humidity and dewpoint",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "When water vapour condenses into cloud, it",
    options: [
      "absorbs heat from the air, cooling it rapidly.",
      "has no effect at all on the temperature of the air.",
      "makes the air heavier, so the parcel begins to sink.",
      "releases latent heat, warming the air.",
    ],
    answer: 3,
    explain:
      "Condensation releases latent heat. That is why saturated rising air cools more slowly (about 1.5°C per 1 000 ft) than dry air (3°C), and why the energy released can drive vigorous convection in thunderstorms.",
    reference: "Meteorology theory: moisture, saturated and dry adiabatic lapse rates",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Frost is most likely to form on a parked aircraft",
    options: [
      "on a cloudy, windy night with temperatures above freezing.",
      "on a clear, calm night when surfaces cool below 0°C.",
      "during a warm, sunny afternoon with high humidity.",
      "while steady rain is falling at about +5°C.",
    ],
    answer: 1,
    explain:
      "Clear skies let surfaces radiate heat away, and calm wind prevents mixing, so the skin of the aircraft can drop below freezing and below the dewpoint, and frost forms by deposition. A cold-soaked wing can frost over even when the air is slightly above 0°C.",
    reference: "Meteorology theory: sublimation; TP 12880 AGK: frozen contaminants",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Clear air turbulence (CAT) is most often associated with",
    options: [
      "fog banks along the coast in summer.",
      "warm fronts at the surface in winter.",
      "jet streams and shear at high altitude.",
      "sea breezes on sunny afternoons.",
    ],
    answer: 2,
    explain:
      "CAT is turbulence in cloud-free air, most commonly near the jet stream where wind speed changes sharply with height or distance. It is mainly a concern for high-altitude aircraft, but it shows how wind shear creates turbulence.",
    reference: "Meteorology theory: turbulence, wind shear",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Radiation fog usually dissipates",
    options: [
      "as the ground warms or the wind increases.",
      "only when a cold front passes through the area.",
      "when the temperature drops further overnight.",
      "when the wind becomes completely calm at dawn.",
    ],
    answer: 0,
    explain:
      "Radiation fog clears when the surface warms after sunrise or when stronger wind mixes drier air down. Under a thick fog layer or in winter, with little solar heating, it may persist all day. Cooling or calm conditions make it thicker.",
    reference: "Meteorology theory: fog formation and types",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A SIGMET is issued for hazards such as",
    options: [
      "light icing and light turbulence over a wide area.",
      "scattered cloud at 3 000 ft over high terrain.",
      "a change of the runway in use at a major airport.",
      "severe icing, severe turbulence, embedded CB.",
    ],
    answer: 3,
    explain:
      "SIGMETs warn of weather hazardous to all aircraft: severe icing, severe turbulence, thunderstorms (obscured, embedded, frequent or in squall lines), volcanic ash, and similar. AIRMETs cover less severe hazards that matter mainly to light aircraft and are not already in the GFA.",
    reference: "TC AIM MET 5",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Forecast winds are 260/25 at 3 000 ft and 280/35 at 6 000 ft. For planning a cruise at 4 500 ft, a reasonable estimate is",
    options: [
      "260° at 25 kt.",
      "270° at 30 kt.",
      "280° at 35 kt.",
      "300° at 45 kt.",
    ],
    answer: 1,
    explain:
      "4 500 ft is halfway between the 3 000 ft and 6 000 ft levels, so interpolate halfway in both direction and speed: about 270° at 30 kt. Remember FB winds are true.",
    reference: "TC AIM MET 9.2",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Smoke from a large forest fire can affect a VFR flight by",
    options: [
      "improving visibility near the ground as the smoke rises.",
      "only affecting the airspace above 18 000 ft ASL.",
      "cutting visibility widely and causing turbulence near the fire.",
      "lowering the freezing level over the burned area.",
    ],
    answer: 2,
    explain:
      "Forest fire smoke can lower visibility over hundreds of miles, especially looking into the sun, and fire areas bring turbulence from convection, firefighting aircraft, and flight restrictions (no flight below 3 000 ft AGL within 5 NM unless permitted).",
    reference: "TP 12880 Meteorology: other hazards, forest fires; CAR 601.15",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Haze reduces visibility most when the pilot is",
    options: [
      "looking down-sun.",
      "flying above the haze layer.",
      "at night with no moon.",
      "looking into the sun.",
    ],
    answer: 3,
    explain:
      "Haze particles scatter sunlight, so looking toward the sun the whole layer glows and visibility can be far lower than reported. Looking away from the sun, visibility is usually better. Haze is common under subsidence inversions.",
    reference: "Meteorology theory: haze and smoke",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "A tropical cyclone that reaches the Canadian east coast in late summer or fall",
    options: [
      "brings only light winds and drizzle by the time it arrives.",
      "can bring strong winds, heavy rain and low cloud widely.",
      "only affects aircraft flying above FL 300 over the ocean.",
      "always weakens completely before it reaches land.",
    ],
    answer: 1,
    explain:
      "Hurricanes and their post-tropical remnants can bring very strong winds, heavy rain, low ceilings, poor visibility and turbulence to the Maritimes and Newfoundland, often over a very wide area. They often stay dangerous as they become post-tropical storms.",
    reference: "TP 12880 Meteorology: other hazards, hurricanes",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "The safest way to observe a solar eclipse in flight is",
    options: [
      "to look at it directly through sunglasses.",
      "to look at it through the windshield, which filters ultraviolet light.",
      "not to look directly at the sun at all, since this can cause permanent eye damage.",
      "to look at it only when the sun is partly covered.",
    ],
    answer: 2,
    explain:
      "Looking at the sun during an eclipse, even when it is mostly covered, can cause permanent retinal damage. Sunglasses and windshields do not protect the eyes. Eclipses also attract heavy aircraft traffic and can change local winds and temperature briefly.",
    reference: "TP 12880 Meteorology: other hazards, eclipse",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "25°C is equal to",
    options: [
      "77°F.",
      "45°F.",
      "57°F.",
      "98°F.",
    ],
    answer: 0,
    explain:
      "°F = (°C × 9/5) + 32 = (25 × 1.8) + 32 = 77°F. Canadian aviation weather uses Celsius, but some flight manuals and US sources use Fahrenheit.",
    reference: "Meteorology theory: units of measurement",
  },
];
