import type { Question } from "../../../types";

const SYSTEM = "Meteorology";

// Canada TC PPL -- Meteorology batch 10: core facts asked a second way
// (reverse questions, scenarios, "which is NOT", decoding in the other
// direction), the way TC tends to re-test the same knowledge.

export const CANADA_TC_PPL_METEOROLOGY_10_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "On a clear night with high humidity, which of these is most likely to PREVENT radiation fog from forming?",
    options: [
      "Calm wind.",
      "A wind of 15 kt or more.",
      "A small temperature–dew point spread.",
      "Moist ground after rain.",
    ],
    answer: 1,
    explain:
      "Radiation fog needs clear skies, moist air and light wind (roughly 2–5 kt). A stronger wind mixes the cooled surface layer with warmer air above, giving low stratus at most instead of fog. Calm air may give only dew or shallow fog.",
    reference: "TP 12880 Meteorology: fog",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Which type of fog can form, and persist, even with a moderate wind?",
    options: ["Radiation fog.", "Advection fog.", "Ice fog.", "Steam fog."],
    answer: 1,
    explain:
      "Advection fog forms when moist air moves over a colder surface (cold water or snow), so it needs wind to bring the air in and can last with winds up to about 15 kt. It often covers large areas and may persist day and night.",
    reference: "TP 12880 Meteorology: fog",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Moist air flowing westward from the prairies toward the foothills near Calgary is most likely to produce",
    options: [
      "upslope fog or stratus.",
      "a warm, dry chinook descending the lee slopes.",
      "radiation fog over the low ground at night.",
      "sea smoke.",
    ],
    answer: 0,
    explain:
      "An easterly flow toward rising terrain lifts and cools the air adiabatically; if it's moist enough, upslope fog or stratus forms. A chinook is the opposite: a warm, dry westerly descending the lee side of the Rockies.",
    reference: "TP 12880 Meteorology: fog, orographic effects",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Layered cloud with steady precipitation and smooth air is a sign of",
    options: ["unstable air.", "a thunderstorm.", "stable air.", "a microburst."],
    answer: 2,
    explain:
      "Stable air resists vertical motion, so lifted air spreads out in layers: stratiform cloud, steady precipitation, smooth air and often poor visibility. Unstable air gives cumuliform cloud, showers and turbulence.",
    reference: "TP 12880 Meteorology: stability",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "The surface temperature at a sea-level aerodrome is +10°C. Assuming the standard lapse rate, the freezing level is at about",
    options: ["2 000 ft.", "5 000 ft.", "10 000 ft.", "3 300 ft."],
    answer: 1,
    explain:
      "The standard lapse rate is about 2°C per 1 000 ft. Losing 10°C takes about 5 000 ft. Actual lapse rates vary, so use the freezing level on the GFA.",
    reference: "TP 12880 Meteorology: temperature lapse rates",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A parcel of unsaturated air at +25°C at the surface is lifted to 4 000 ft without reaching saturation. Its temperature is now about",
    options: ["+17°C.", "+21°C.", "+13°C.", "+5°C."],
    answer: 2,
    explain:
      "Unsaturated air cools at the dry adiabatic rate, about 3°C per 1 000 ft: 25 − (4 × 3) = +13°C. +17°C would be the standard (environmental) lapse rate of 2°C per 1 000 ft.",
    reference: "TP 12880 Meteorology: adiabatic lapse rates",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "On a surface weather chart, the strongest winds are expected where",
    options: [
      "the isobars are farthest apart on the chart.",
      "isobars are tightly packed.",
      "the surface pressure is at its highest.",
      "there are no fronts drawn anywhere nearby.",
    ],
    answer: 1,
    explain:
      "Closely spaced isobars mean a steep pressure gradient and strong wind. Widely spaced isobars, often near the centre of a high, mean light wind.",
    reference: "TP 12880 Meteorology: pressure and wind",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "In the northern hemisphere, the wind is blowing from the south. The area of low pressure is most likely",
    options: ["to the east.", "to the north.", "to the south.", "to the west."],
    answer: 3,
    explain:
      "Buys Ballot's law: stand with your back to the wind (facing north here) and the low is on your left: to the west.",
    reference: "TP 12880 Meteorology: Buys Ballot's law",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Approaching a warm front, the first clouds a pilot is likely to see are",
    options: [
      "cumulonimbus building along the front.",
      "cirrus.",
      "fog.",
      "a broken layer of stratocumulus.",
    ],
    answer: 1,
    explain:
      "The warm front's gentle slope means its cloud arrives from high to low: cirrus, then cirrostratus, altostratus and finally nimbostratus with steady precipitation near the surface front.",
    reference: "TP 12880 Meteorology: fronts",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Which of the following is NOT needed for a thunderstorm to form?",
    options: [
      "Plenty of moisture.",
      "Unstable air.",
      "A lifting action.",
      "An inversion.",
    ],
    answer: 3,
    explain:
      "Thunderstorms need moisture, an unstable lapse rate and a lifting trigger (heating, fronts, terrain). A surface inversion is stable air and works against them.",
    reference: "TP 12880 Meteorology: thunderstorms",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Freezing rain striking an aircraft usually forms",
    options: ["rime ice.", "frost.", "clear (glaze) ice.", "no ice, since it is rain."],
    answer: 2,
    explain:
      "Large supercooled drops don't freeze instantly: they spread back over the surface before freezing, forming clear, heavy, hard-to-remove ice. Rime comes from small droplets freezing on impact.",
    reference: "TP 12880 Meteorology: aircraft icing",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Snow pellets (GS) or hail in a report suggest that the cloud producing them is",
    options: [
      "stratus in stable air.",
      "convective, with strong updrafts.",
      "fog.",
      "high cirrus.",
    ],
    answer: 1,
    explain:
      "Pellets and hail grow as particles are carried up and down through supercooled cloud, which takes strong updrafts. Expect cumulonimbus or towering cumulus, with turbulence and icing nearby.",
    reference: "TP 12880 Meteorology: precipitation, thunderstorms",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "In a METAR, broken cloud with a base of 2 500 ft is coded",
    options: ["BKN025.", "BKN250.", "SCT025.", "OVC025."],
    answer: 0,
    explain:
      "Cloud bases are in hundreds of feet AGL: 2 500 ft = 025. BKN = 5 to 7 oktas, SCT = 3 to 4, OVC = 8.",
    reference: "TC AIM MET 8.3",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A METAR reports 'FEW008 SCT015 BKN030 OVC080'. The ceiling is",
    options: ["800 ft.", "1 500 ft.", "3 000 ft.", "8 000 ft."],
    answer: 2,
    explain:
      "The ceiling is the lowest layer reported as broken or overcast (or the vertical visibility). FEW and SCT layers don't form a ceiling, so it's BKN030: 3 000 ft AGL.",
    reference: "TC AIM MET 8.3",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A low, wedge-shaped 'shelf' cloud along the leading edge of an approaching thunderstorm marks",
    options: [
      "the gust front, with a sudden wind shift, strong gusts and turbulence.",
      "the end of the storm.",
      "a warm front.",
      "a calm area that is safe for landing.",
    ],
    answer: 0,
    explain:
      "The shelf (arcus) cloud forms where the storm's cold outflow undercuts warm air. As it passes, expect a sharp wind shift, strong gusts, wind shear and a temperature drop, often before any rain. Don't take off or land with it approaching.",
    reference: "TP 12880 Meteorology: thunderstorms, gust fronts",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Frontal fog usually forms",
    options: [
      "behind a cold front in dry air.",
      "ahead of a warm front, when rain falling from the warm air evaporates into the cold air below.",
      "over the sea.",
      "on clear nights in a high.",
    ],
    answer: 1,
    explain:
      "Rain falling from the warm air aloft evaporates into the colder air near the surface and saturates it, producing fog over a wide area ahead of the warm front, together with low cloud and precipitation.",
    reference: "TP 12880 Meteorology: fog, fronts",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "In a TAF, 'TEMPO' indicates conditions that are expected to",
    options: [
      "last for the rest of the forecast period.",
      "change gradually and then persist.",
      "fluctuate briefly.",
      "vanish.",
    ],
    answer: 2,
    explain:
      "TEMPO describes temporary fluctuations (each under 1 hour, together under half the period). BECMG describes a lasting change over the period given; FM marks a rapid, lasting change from a set time.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Smooth, lens-shaped clouds that stay stationary downwind of mountains in a strong wind indicate",
    options: [
      "a front.",
      "mountain waves.",
      "radiation fog forming later in the night.",
      "smooth, calm air at every altitude aloft.",
    ],
    answer: 1,
    explain:
      "Standing lenticular clouds mark the crests of mountain waves. The air in them may look smooth, but rotors beneath and downdrafts in the waves can be severe. If moisture is lacking, waves can exist with no cloud at all.",
    reference: "TP 12880 Meteorology: mountain waves",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "At dusk, the temperature is 10°C, the dew point 9°C, the sky is clearing and the wind is light. Overnight, a pilot should expect",
    options: [
      "a thunderstorm late in the evening.",
      "steadily improving visibility.",
      "strong, gusty winds after midnight.",
      "fog by morning.",
    ],
    answer: 3,
    explain:
      "A 1°C spread, clear skies and light wind are the classic recipe for radiation fog: the ground cools at night and the air reaches its dew point.",
    reference: "TP 12880 Meteorology: fog",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Climbing from the surface to 3 000 ft AGL in the northern hemisphere, a pilot will usually find the wind",
    options: [
      "backs and decreases.",
      "veers and increases.",
      "stays the same.",
      "becomes calm.",
    ],
    answer: 1,
    explain:
      "Surface friction slows the wind and turns it toward low pressure. Above the friction layer the wind is stronger and turns clockwise (veers) to blow nearly parallel to the isobars.",
    reference: "TP 12880 Meteorology: wind and friction",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A pilot flies in clear air several miles downwind of a large thunderstorm, beneath its anvil. The main hazard is",
    options: [
      "fog.",
      "hail falling from the anvil.",
      "frost.",
      "None of the above; it is safe outside the cloud.",
    ],
    answer: 1,
    explain:
      "Hail can be thrown out of the top of a storm and fall from the anvil miles away from the main cell, in apparently clear air. Never fly under the anvil.",
    reference: "TP 12880 Meteorology: thunderstorms",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "A col on a weather chart is an area",
    options: [
      "of very strong winds between two lows.",
      "between two highs and two lows, with light, variable winds.",
      "of low pressure stretched along a line.",
      "of rising terrain.",
    ],
    answer: 1,
    explain:
      "A col is the saddle between two highs and two lows. The pressure gradient is weak, so winds are light and variable; fog or thunderstorms may develop depending on moisture and season. A trough is an elongated area of low pressure.",
    reference: "TP 12880 Meteorology: pressure systems",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Moist air blown against a mountain range usually brings",
    options: [
      "clear skies on the windward side and cloud on the lee side.",
      "cloud and precipitation on the windward side and drier air on the lee side.",
      "fog on both sides.",
      "no change in weather.",
    ],
    answer: 1,
    explain:
      "Forced (orographic) lift cools the air on the windward slopes, producing cloud and precipitation. Having lost moisture, the air warms faster as it descends the lee side, giving a drier 'rain shadow' (and, in Alberta, the chinook).",
    reference: "TP 12880 Meteorology: orographic lift",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "An air mass labelled 'cA' is",
    options: [
      "continental arctic.",
      "maritime arctic: cold and moist.",
      "hot, dry air.",
      "maritime tropical: warm and moist.",
    ],
    answer: 0,
    explain:
      "The small letter is the source surface (c = continental, dry; m = maritime, moist) and the capital the source region (A = arctic, P = polar, T = tropical). cA is the bitterly cold, dry air of a Canadian winter.",
    reference: "TP 12880 Meteorology: air masses",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "A cold air mass moving over a much warmer surface becomes",
    options: [
      "more stable, with fog and stratus.",
      "warmer and drier, with no cloud.",
      "no change.",
      "unstable.",
    ],
    answer: 3,
    explain:
      "Heating from below steepens the lapse rate and makes the air unstable: cumuliform cloud, showers (such as lake-effect snow) and bumpy air. Warm air over a cold surface becomes stable instead.",
    reference: "TP 12880 Meteorology: air masses, stability",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "Lake-effect snow squalls in Ontario are most likely in",
    options: [
      "late spring, with warm air over cold lakes.",
      "late fall and early winter.",
      "summer.",
      "any season when the lakes are frozen over.",
    ],
    answer: 1,
    explain:
      "Arctic air crossing open, relatively warm Great Lakes water picks up heat and moisture, becomes unstable and dumps heavy snow in narrow bands downwind. Once the lakes freeze over, the effect largely stops.",
    reference: "TP 12880 Meteorology: air masses, local weather",
  },
];
