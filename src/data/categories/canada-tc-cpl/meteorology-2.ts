import type { Question } from "../../../types";

const SYSTEM = "Meteorology";

// Canada TC CPL -- Meteorology batch 2. TAF coding (validity, FM/BECMG/
// TEMPO/PROB, VC), TAF wind shear criteria, METAR elements, SIGMET, plus
// theory: standard atmosphere, air masses, fronts, thunderstorm life cycle,
// icing types, fog, mountain waves, local winds, pressure systems.
// Product facts checked against TC AIM 2026-2 MET 7 and 8.

export const CANADA_TC_CPL_METEOROLOGY_2_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "The maximum period of validity of a Canadian TAF is",
    options: [
      "12 hours.",
      "24 hours.",
      "30 hours.",
      "36 hours.",
    ],
    answer: 2,
    explain:
      "Up to 30 hours (some have staggered issue times and shorter periods). A TAF is valid from the moment it is issued until amended, replaced by the next scheduled TAF, or its period ends.",
    reference: "TC AIM MET 7",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "In a TAF, \"FM281100\" means",
    options: [
      "a rapid, permanent change from 1100Z on the 28th.",
      "a gradual change taking place between 2800Z and 1100Z.",
      "a temporary change lasting until 1100Z.",
      "that the whole TAF is valid from 2811Z.",
    ],
    answer: 0,
    explain:
      "FM = from: a rapid, permanent change. Everything before it is superseded, and a complete new forecast follows, including unchanged elements. The time is in hours and minutes UTC.",
    reference: "TC AIM MET 7 (Permanent change group (rapid))",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "A TAF uses \"BECMG 3012/3014\". The change described will occur",
    options: [
      "suddenly, at exactly 1200Z on the 30th.",
      "temporarily, for less than an hour at a time in that period.",
      "with a 30% probability in that period.",
      "gradually, between 1200Z and 1400Z on the 30th.",
    ],
    answer: 3,
    explain:
      "BECMG is a gradual permanent change over the stated period (normally 1–2 h, never more than 4 h). Elements not listed stay as before. For planning, improving conditions apply at the end of the period and deteriorating ones at the beginning.",
    reference: "TC AIM MET 7 (BECMG)",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "\"TEMPO\" in a TAF is used only when each fluctuation is expected to last",
    options: [
      "more than one hour each, whatever the total.",
      "under 30 minutes each, totalling no more than a quarter of the period.",
      "under an hour each, totalling no more than half the period.",
      "for the whole of the stated TEMPO period.",
    ],
    answer: 2,
    explain:
      "TEMPO: each occurrence lasts less than one hour, and if they recur, the total time does not exceed half of the TEMPO period. Longer conditions call for BECMG or FM.",
    reference: "TC AIM MET 7 (TEMPO)",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "\"PROB30 2817/2821 TSRA\" in a TAF means",
    options: [
      "thunderstorms lasting 30 minutes from 1700Z.",
      "a 30% chance of TS with rain, 1700Z to 2100Z on the 28th.",
      "thunderstorms expected within 30 NM of the site.",
      "30% of the forecast area being covered by thunderstorms with rain.",
    ],
    answer: 1,
    explain:
      "PROB30/PROB40 = 30% or 40% probability during the stated whole-hour period. PROB is restricted to aviation hazards such as thunderstorms, freezing precipitation and low-level wind shear.",
    reference: "TC AIM MET 7 (PROB)",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "In a TAF, \"VCSH\" places the showers",
    options: [
      "5 to 10 NM from the centre of the runways.",
      "within 5 SM of the station, but not at it.",
      "directly over the aerodrome itself.",
      "more than 10 NM from the aerodrome.",
    ],
    answer: 0,
    explain:
      "In a TAF, VC means 5–10 NM from the centre of the runway complex. In a METAR, VC means observed within 5 SM but not at the station. The meaning differs slightly between the two codes.",
    reference: "TC AIM MET 7 (NOTE on VC)",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A TAF wind shear (WS) group may be included for non-convective shear when the vector difference exceeds",
    options: [
      "10 kt within 500 ft AGL.",
      "50 kt within 3 000 ft AGL.",
      "15 kt at any height.",
      "25 kt within 500 ft AGL.",
    ],
    answer: 3,
    explain:
      "Guidelines: vector magnitude over 25 kt within 500 ft AGL, over 40 kt within 1 000 ft, over 50 kt within 1 500 ft, or a PIREP of 20 kt or more IAS loss or gain within 1 500 ft AGL.",
    reference: "TC AIM MET 7 (Wind shear)",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "In a TAF, visibility greater than 6 statute miles is written as",
    options: [
      "9999.",
      "6SM+.",
      "P6SM.",
      "CAVOK.",
    ],
    answer: 2,
    explain: "Canadian TAFs give visibility in SM: fractions up to 3 SM, whole miles to 6 SM, then P6SM.",
    reference: "TC AIM MET 7 (Prevailing visibility)",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "In a TAF, a gust group (G) is added when the maximum gust is forecast to exceed the mean speed by",
    options: [
      "10 kt or more.",
      "5 kt or more.",
      "15 kt or more.",
      "20 kt or more.",
    ],
    answer: 0,
    explain: "Gusts are included when they are forecast to exceed the mean speed by 10 kt or more. Wind is given to the nearest 10° true.",
    reference: "TC AIM MET 7 (Wind)",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "In a Canadian METAR, the remark \"SC4AC2\" means",
    options: [
      "stratocumulus at 400 ft and altocumulus at 200 ft.",
      "4 cloud layers in total, 2 of them broken.",
      "4 oktas of stratocumulus and 2 of altocumulus.",
      "4 inches of snow cover and 2 inches of ice.",
    ],
    answer: 2,
    explain:
      "Canadian METAR remarks give cloud type and the amount each layer adds, in oktas, from the lowest up. SC4AC2 = 4/8 stratocumulus and 2/8 altocumulus (6/8 total).",
    reference: "TC AIM MET 8 (Remarks)",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A METAR altimeter group \"A3006\" means",
    options: [
      "300.6 hPa.",
      "1006 hPa.",
      "3 006 ft.",
      "30.06 in. Hg.",
    ],
    answer: 3,
    explain: "Altimeter in hundredths of an inch: put a decimal point after the second digit. A3006 = 30.06 in. Hg.",
    reference: "TC AIM MET 8",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A METAR wind shear group such as \"WS RWY24\" reports shear",
    options: [
      "above 10 000 ft over the airport, as reported in recent PIREPs.",
      "forecast to occur in the next 24 hours.",
      "measured by the anemometer at 2 400 ft.",
      "within 1 500 ft AGL on runway 24's takeoff or approach path.",
    ],
    answer: 3,
    explain: "It reports low-level wind shear within 1 500 ft AGL along the takeoff or approach path of that runway. \"WS ALL RWY\" applies to all runways.",
    reference: "TC AIM MET 8 (Wind shear)",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A SIGMET is valid for",
    options: [
      "1 hour.",
      "4 hours.",
      "2 hours.",
      "6 hours.",
    ],
    answer: 1,
    explain:
      "SIGMETs are valid for 4 hours and may be issued up to 4 hours before the phenomenon begins. A WS SIGMET must be updated every 4 hours while the phenomenon continues.",
    reference: "TC AIM MET 6.6",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Which phenomenon would generate a SIGMET rather than an AIRMET?",
    options: [
      "Moderate icing.",
      "Visibility below 3 SM.",
      "Severe turbulence.",
      "Isolated towering cumulus.",
    ],
    answer: 2,
    explain:
      "Severe turbulence, severe icing, severe mountain wave, embedded or frequent thunderstorms, squall lines, volcanic ash and tropical cyclones are SIGMET phenomena. The moderate-intensity and lower items belong in AIRMETs.",
    reference: "TC AIM MET 5.2, 6",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "In the ICAO standard atmosphere, the sea level temperature and pressure are",
    options: [
      "0 °C and 1000 hPa (29.53 in. Hg).",
      "20 °C and 1013.25 hPa (29.92 in. Hg).",
      "15 °C and 1000 hPa (29.53 in. Hg).",
      "15 °C and 1013.25 hPa (29.92 in. Hg).",
    ],
    answer: 3,
    explain:
      "ISA: 15 °C and 1013.25 hPa (29.92 in. Hg) at sea level, temperature falling about 2 °C per 1 000 ft to the tropopause (about 36 000 ft, −56.5 °C).",
    reference: "TP 12881 Section 3 — The Standard Atmosphere",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "The 500 hPa upper air chart represents conditions at approximately",
    options: [
      "5 000 ft.",
      "18 000 ft.",
      "10 000 ft.",
      "34 000 ft.",
    ],
    answer: 1,
    explain: "Approximate heights: 850 hPa ≈ 5 000 ft, 700 hPa ≈ 10 000 ft, 500 hPa ≈ 18 000 ft, 250 hPa ≈ 34 000 ft.",
    reference: "TP 12881 Section 3 — Upper Air Charts",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Continental arctic (cA) air moving south over the open Great Lakes in early winter typically produces",
    options: [
      "clear skies and calm winds over the lakes.",
      "widespread freezing rain on the upwind shores.",
      "snow squalls on the downwind shores.",
      "radiation fog only, clearing by midday.",
    ],
    answer: 2,
    explain:
      "Very cold, dry air is heated and moistened from below by open water, becomes unstable, and produces convective cloud and lake-effect snow squalls on the lee shores.",
    reference: "TP 12881 Section 3 — Air Masses (Modification)",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Compared with a warm front, a typical cold front has",
    options: [
      "a steeper slope and a narrow, often convective band.",
      "a gentler slope and a much wider band of stratiform weather.",
      "no cloud, since the air behind it is dry.",
      "a slower speed of movement than a warm front.",
    ],
    answer: 0,
    explain:
      "Cold fronts are steeper (about 1:50 to 1:100) and move faster, giving a narrow band of cumuliform cloud, showers and possibly thunderstorms. Warm fronts are shallow (about 1:200), with widespread stratiform cloud and precipitation well ahead of the surface front.",
    reference: "TP 12881 Section 3 — Fronts (Cold Front, Warm Front)",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "The mature stage of a thunderstorm begins when",
    options: [
      "the first cumulus cloud forms.",
      "the anvil top spreads out downwind at the tropopause.",
      "updrafts stop.",
      "precipitation starts reaching the ground.",
    ],
    answer: 3,
    explain:
      "Cumulus stage: updrafts only. Mature stage: begins when rain reaches the surface, with updrafts and downdrafts side by side. This is the most violent stage (gust fronts, hail, lightning). Dissipating stage: downdrafts dominate.",
    reference: "TP 12881 Section 3 — Thunderstorms (Structure/Development)",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Hail can be encountered",
    options: [
      "only inside the visible rain shaft at the core of the storm.",
      "only below the freezing level in the cloud.",
      "in clear air under the anvil, miles from the core.",
      "only with air mass thunderstorms in summer.",
    ],
    answer: 2,
    explain: "Hail can be thrown out of the anvil and fall in clear air several miles from the storm core. Give thunderstorms a wide berth, especially downwind under the anvil.",
    reference: "TP 12881 Section 3 — Thunderstorm Hazards",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Large supercooled droplets freezing slowly as they flow back over the wing form",
    options: [
      "clear ice.",
      "rime ice.",
      "hoar frost.",
      "mixed ice only below −20 °C.",
    ],
    answer: 0,
    explain:
      "Large drops freeze slowly, spreading into clear (glaze) ice: heavy, hard to remove, and it distorts the airfoil. Small droplets freeze instantly, trapping air, as rime. Hoar frost forms by deposition (sublimation) in clear air.",
    reference: "TP 12881 Section 3 — Aircraft Icing",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Hoar frost on an aircraft in flight is most likely when",
    options: [
      "flying through cumulus cloud at −5 °C.",
      "a cold-soaked aircraft descends into warm, moist air.",
      "flying in freezing rain below a warm layer of air aloft.",
      "flying in very dry air at −40 °C.",
    ],
    answer: 1,
    explain:
      "Water vapour deposits directly as ice crystals on a surface below freezing, such as a cold-soaked airframe moving into warmer, moister air. It can obscure windows and, on the ground, must be removed before takeoff.",
    reference: "TP 12881 Section 3 — Aircraft Icing (Hoar Frost)",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Advection fog forms when",
    options: [
      "the ground cools by radiation on a calm night.",
      "moist air is forced up a sloping terrain.",
      "rain falls into a layer of colder air.",
      "moist air moves over a colder surface.",
    ],
    answer: 3,
    explain:
      "Advection fog forms when warm, moist air is cooled to its dew point by moving over colder land or water. Unlike radiation fog, it can form with wind and persist day and night. Upslope and frontal fog are other types.",
    reference: "TP 12881 Section 3 — Fog Types",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "With a temperature of 18 °C and a dew point of 10 °C at the surface, the base of convective cloud is roughly",
    options: [
      "3 200 ft AGL.",
      "800 ft AGL.",
      "1 800 ft AGL.",
      "8 000 ft AGL.",
    ],
    answer: 0,
    explain:
      "The spread closes at about 2.5 °C per 1 000 ft in a rising parcel (roughly 400 ft per °C). 8 °C × 400 ≈ 3 200 ft AGL.",
    reference: "TP 12881 Section 3 — Moisture (Cloud Formation)",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Lenticular clouds over a mountain range most likely indicate",
    options: [
      "mountain waves, with possible rotor turbulence below.",
      "an approaching cold front, moving in from the west within hours.",
      "a stable atmosphere with calm winds aloft.",
      "fog forming in the valleys within the hour.",
    ],
    answer: 0,
    explain:
      "Standing lenticular clouds mark the crests of mountain waves. Expect strong up- and downdrafts, and rotor turbulence (sometimes marked by roll cloud) below the crests on the lee side.",
    reference: "TP 12881 Section 3 — Turbulence (Orographic)",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "A katabatic wind is",
    options: [
      "warm air rising up a sunlit slope during the afternoon heating.",
      "an onshore breeze from a cooler sea.",
      "a low-level branch of the polar jet stream.",
      "cold, dense air flowing down a slope, usually at night.",
    ],
    answer: 3,
    explain:
      "Katabatic winds are downslope drainage of cold, dense air, often at night or off ice caps, and can be strong. Anabatic winds are upslope winds from daytime heating.",
    reference: "TP 12881 Section 3 — Wind (Katabatic/Anabatic)",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "In the Northern Hemisphere, standing with your back to the wind, low pressure is",
    options: [
      "to your left.",
      "to your right.",
      "directly ahead.",
      "directly behind.",
    ],
    answer: 0,
    explain:
      "Buys Ballot's law: in the NH, with your back to the wind, low pressure is on your left. Flying toward a low, you experience drift to the right.",
    reference: "TP 12881 Section 3 — Wind (Coriolis)",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "Flying from a high-pressure area toward a low without resetting the altimeter, the aircraft's true altitude will",
    options: [
      "increase, so the aircraft will be higher than indicated.",
      "stay the same, since the altimeter compensates.",
      "decrease, so the aircraft will be lower than indicated.",
      "change only if the outside temperature changes.",
    ],
    answer: 2,
    explain:
      "The altimeter follows a constant pressure surface, which slopes down toward low pressure. The aircraft descends while indicating the same altitude: \"from high to low, look out below.\"",
    reference: "TP 12881 Section 3 — Altimetry (High to Low)",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "Closely spaced isobars on a surface chart indicate",
    options: [
      "light winds and stable conditions.",
      "an area of high pressure.",
      "widespread fog and low cloud over the area.",
      "a strong gradient and strong winds.",
    ],
    answer: 3,
    explain: "Wind strength is proportional to the pressure gradient. Close isobars mean strong winds; widely spaced isobars mean light winds.",
    reference: "TP 12881 Section 3 — Isobars; Pressure Gradient",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "A squall line is",
    options: [
      "a line of advection fog lying along a coastline in summer.",
      "a line of active thunderstorms, often ahead of a cold front.",
      "a stationary front with no movement.",
      "a line of lenticular clouds over mountains.",
    ],
    answer: 1,
    explain:
      "A squall line is a band of thunderstorms, often 50–300 NM ahead of a fast-moving cold front. It can carry the most severe thunderstorm hazards and is a SIGMET phenomenon.",
    reference: "TP 12881 Section 3 — Squall Lines",
  },
];
