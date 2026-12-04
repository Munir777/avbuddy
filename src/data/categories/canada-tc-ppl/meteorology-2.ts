import type { Question } from "../../../types";

// Canada TC PPL -- Meteorology, batch 2.
// Original questions. Report, forecast and reporting-criteria items are
// checked against the TC AIM MET section (October 2026 edition); theory
// items are standard meteorology.
const SYSTEM = "Meteorology";

export const CANADA_TC_PPL_METEOROLOGY_2_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "A METAR reports 'VV002'. This means",
    options: [
      "visibility is 2 SM, measured in the vertical direction only.",
      "sky obscured; vertical visibility 200 ft, which is a ceiling.",
      "variable winds at 2 kt, too light to give a single direction.",
      "a cloud layer at 2 000 ft with variable amounts of coverage.",
    ],
    answer: 1,
    explain:
      "VV gives vertical visibility in hundreds of feet when the sky is obscured (for example by fog or heavy snow). VV002 means 200 ft. It counts as a ceiling, just like a BKN or OVC layer.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "In a METAR, the cloud amount 'SCT' means",
    options: [
      "1 to 2 oktas (eighths) of the sky covered.",
      "5 to 7 oktas of the sky covered.",
      "8 oktas, the whole sky covered.",
      "3 to 4 oktas of the sky covered.",
    ],
    answer: 3,
    explain:
      "FEW = 1–2 oktas, SCT (scattered) = 3–4, BKN (broken) = 5–7, OVC (overcast) = 8. Only BKN, OVC and VV form a ceiling.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "A METAR wind group reads '26015G25KT 230V300'. The '230V300' means",
    options: [
      "the wind direction is varying between 230° and 300° true.",
      "the wind speed is varying between 23 kt and 30 kt in gusts.",
      "the runway in use is alternating between Runway 23 and Runway 30.",
      "visibility is varying between 2 SM and 3 SM in the observation.",
    ],
    answer: 0,
    explain:
      "A group such as 230V300 after the wind means the direction is varying between 230° and 300° true. Here the mean wind is 260° at 15 kt, gusting 25 kt. Expect a changing crosswind on approach.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "In the remarks of a Canadian METAR, 'SC6AC2' means",
    options: [
      "6 hundred ft stratocumulus base and 2 hundred ft altocumulus base.",
      "stratocumulus covering 6 oktas and altocumulus covering 2 oktas.",
      "6 SM visibility under stratocumulus, 2 SM under altocumulus.",
      "6 reports of stratocumulus and 2 of altocumulus in the past hour.",
    ],
    answer: 1,
    explain:
      "Canadian METAR remarks list each cloud layer's type and its opacity (sky coverage) in oktas, from the lowest layer up. SC6AC2 means stratocumulus 6/8 and altocumulus 2/8. Heights are given in the main cloud groups, not in the remarks.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A TAF contains 'FM041800 24012KT P6SM SCT040'. From 1800Z on the 4th,",
    options: [
      "conditions gradually change to those listed over the next 2 hours.",
      "the listed conditions occur temporarily for less than an hour.",
      "the listed conditions replace the previous forecast completely.",
      "there is a 40% chance of the listed conditions.",
    ],
    answer: 2,
    explain:
      "FM (from) starts a new, self-contained part of the forecast; everything before it is replaced. BECMG is a gradual change, TEMPO is temporary, and PROB gives a probability. P6SM means visibility greater than 6 SM.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A TAF validity group reads '0418/0518'. The forecast covers",
    options: [
      "04:18Z to 05:18Z on the same day.",
      "1800Z on the 4th to 1800Z on the 5th.",
      "the 4th to the 18th of the month.",
      "1800Z on the 4th for 5 hours and 18 minutes.",
    ],
    answer: 1,
    explain:
      "Date/time groups are DDHH: day of the month, then the hour in UTC. 0418/0518 runs from 1800Z on the 4th to 1800Z on the 5th, a 24-hour forecast.",
    reference: "TC AIM MET 7",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A corrected METAR is identified by",
    options: [
      "the letters CCA after the date and time group.",
      "the word AMD placed at the very start of the report.",
      "the letters COR added at the end of the remarks section.",
      "the code word SPECI used in place of the word METAR.",
    ],
    answer: 0,
    explain:
      "A corrected report carries the code CCA (then CCB, CCC for later corrections) after the date and time group. AMD marks an amended forecast (TAF), and SPECI is a special observation.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Turbulence reported as 'intermittent' occurs",
    options: [
      "less than one third of the time it is encountered.",
      "more than two thirds of the time it is encountered.",
      "only while the aircraft is inside cloud.",
      "from one third to two thirds of the time it is encountered.",
    ],
    answer: 3,
    explain:
      "Occasional: less than 1/3 of the time. Intermittent: 1/3 to 2/3. Continuous: more than 2/3. A good PIREP gives location, time, intensity, in or near cloud, altitude and aircraft type.",
    reference: "TC AIM MET 2.2.2",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Turbulence that causes changes in altitude or attitude, with the aircraft remaining in positive control, and makes occupants feel definite strain against their seat belts, is reported as",
    options: [
      "light turbulence, or light chop if it is rhythmic.",
      "moderate turbulence, with the aircraft in positive control.",
      "severe turbulence, since the occupants are thrown about.",
      "extreme turbulence, if it lasts more than one minute.",
    ],
    answer: 1,
    explain:
      "Moderate turbulence causes changes in altitude or attitude but the aircraft stays in positive control, usually with variations in airspeed. Occupants feel definite strain against belts and unsecured objects move. In severe turbulence the aircraft may be momentarily out of control.",
    reference: "TC AIM MET 2.2.2, Table 2.2",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Icing in which even short encounters are potentially hazardous, so de-icing or anti-icing equipment or diversion is needed, is reported as",
    options: [
      "severe, with immediate diversion necessary.",
      "trace, perceptible but not yet hazardous.",
      "moderate, needing ice protection or a diversion.",
      "light, a problem only if flight continues over an hour.",
    ],
    answer: 2,
    explain:
      "Light icing: a problem only if flight continues for over an hour. Moderate: even short encounters are potentially hazardous, so de-icing/anti-icing equipment or diversion is needed. Severe: the equipment cannot control the hazard and immediate diversion is necessary. For an aircraft without ice protection, any icing calls for leaving the conditions.",
    reference: "TC AIM MET 2.2, Table 2.3",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "An FB group for 34 000 ft reads '7510-52'. The forecast wind is",
    options: [
      "750° — an impossible direction, so the group is in error.",
      "075° true at 10 kt.",
      "250° true at 110 kt.",
      "250° true at 10 kt.",
    ],
    answer: 2,
    explain:
      "When the wind is 100 kt or more, 50 is added to the direction digits. Seeing 75, subtract 50 to get 25 (250°) and add 100 to the speed: 10 + 100 = 110 kt. Temperature is −52°C.",
    reference: "TC AIM MET 9.2",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "In an FB forecast, the group '9900' means",
    options: [
      "the forecast for that level is missing or not available.",
      "wind from 990°, which is treated as an error code.",
      "wind from 360° true at 99 kt.",
      "light and variable wind, less than 5 kt.",
    ],
    answer: 3,
    explain:
      "9900 indicates light and variable wind, less than 5 kt. A missing forecast is shown differently, and directions above 360° are only used in the +50 high-speed encoding.",
    reference: "TC AIM MET 9.2",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Each set of GFA charts consists of",
    options: [
      "a clouds and weather chart plus an icing, turbulence and freezing level chart.",
      "a single chart showing forecast surface pressure and fronts only.",
      "a surface analysis chart plus a 250 hPa upper-air jet stream chart.",
      "observed METARs plotted on a regional map for the previous 12 hours.",
    ],
    answer: 0,
    explain:
      "For each of three times (start, +6 h, +12 h), there is a clouds and weather chart and an icing, turbulence and freezing level chart, six charts per issue, plus the IFR outlook for a further 12 hours.",
    reference: "TC AIM MET 4",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "ATIS broadcasts are identified by a phonetic letter and give wind direction in",
    options: [
      "degrees true, exactly as in METARs and TAFs.",
      "degrees grid, referenced to the polar grid.",
      "points of the compass only, such as 'north-west'.",
      "degrees magnetic, in the southern domestic airspace.",
    ],
    answer: 3,
    explain:
      "ATIS and tower winds are magnetic (in the SDA) so they can be compared directly with runway headings, which are magnetic. METAR and TAF winds are true. Pilots confirm they have the ATIS by quoting its letter on first contact.",
    reference: "TC AIM MET 1; RAC 4.4",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "On a surface weather map, isobars that are close together indicate",
    options: [
      "light winds.",
      "an area of fog.",
      "strong winds.",
      "a temperature inversion.",
    ],
    answer: 2,
    explain:
      "Closely spaced isobars mean a steep pressure gradient and strong winds; widely spaced isobars mean light winds. Above the friction layer, the wind blows roughly parallel to the isobars.",
    reference: "Meteorology theory: pressure gradient and wind",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Above the friction layer, the wind blows",
    options: [
      "about parallel to the isobars, low pressure on the left (NH).",
      "straight across the isobars from high pressure toward low pressure.",
      "about parallel to the isobars, with low pressure on the right (NH).",
      "in the same direction as the surface wind, at the same speed.",
    ],
    answer: 0,
    explain:
      "Away from friction, the pressure gradient force is balanced by the Coriolis force and the wind (the geostrophic wind) blows parallel to the isobars. In the northern hemisphere, low pressure is on the left with your back to the wind. Near the surface, friction makes the wind cross the isobars toward low pressure.",
    reference: "Meteorology theory: deflection caused by the earth's rotation",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Station pressure differs from sea-level pressure in that station pressure is",
    options: [
      "already corrected to sea level so that stations can be compared.",
      "always equal to 29.92 in Hg at every reporting station.",
      "the actual pressure at the station's elevation.",
      "measured only at stations located at sea level on the coast.",
    ],
    answer: 2,
    explain:
      "Station pressure is the actual atmospheric pressure at the station. Sea-level pressure is station pressure reduced to mean sea level so that stations at different elevations can be compared on a weather map. The altimeter setting is a similar sea-level-reduced value used to set altimeters.",
    reference: "Meteorology theory: station pressure and sea level pressure",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Standard sea-level pressure of 29.92 in Hg is equal to",
    options: [
      "1000 hPa.",
      "1013.2 hPa.",
      "1029.9 hPa.",
      "992.0 hPa.",
    ],
    answer: 1,
    explain:
      "29.92 in Hg = 1013.2 hPa (millibars). Altimeter settings in Canada are given in inches of mercury, while many weather charts use hectopascals.",
    reference: "Meteorology theory: units of pressure measurement",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Horizontal transfer of heat by moving air is called",
    options: [
      "convection.",
      "radiation.",
      "conduction.",
      "advection.",
    ],
    answer: 3,
    explain:
      "Advection is horizontal transport of heat (or moisture) by moving air. Convection is vertical transport. Radiation is heat transfer by electromagnetic waves, such as the earth cooling on a clear night.",
    reference: "Meteorology theory: heating and cooling of the atmosphere",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Drizzle typically falls from",
    options: [
      "low stratus cloud.",
      "cumulonimbus during the mature stage.",
      "high, thin cirrostratus that produces halos.",
      "towering cumulus in the late afternoon.",
    ],
    answer: 0,
    explain:
      "Drizzle (very small drops) falls from low, layered stratus cloud and often comes with poor visibility and low ceilings. Showers fall from cumuliform clouds. In sub-zero temperatures, drizzle becomes freezing drizzle, which is a serious icing hazard.",
    reference: "Meteorology theory: precipitation",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Ice pellets (PL) at the surface suggest that",
    options: [
      "the entire atmosphere above the station is below freezing.",
      "there is above-freezing air aloft; freezing rain may be near.",
      "thunderstorms are certain to develop within the next hour.",
      "the temperature at the surface is above +5°C and rising.",
    ],
    answer: 1,
    explain:
      "Ice pellets form when rain falls from a warm layer aloft and refreezes in a deep cold layer below. They show an inversion aloft, the same structure that produces freezing rain, so freezing rain may be found nearby or at other levels.",
    reference: "Meteorology theory: precipitation, aircraft icing",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Sublimation is the change of state from",
    options: [
      "liquid directly to vapour, as when a puddle dries up.",
      "vapour to liquid, as when dew forms on grass.",
      "solid to liquid, as when snow melts in the sun.",
      "solid to vapour, or vapour to solid.",
    ],
    answer: 3,
    explain:
      "Sublimation is the change between solid and vapour without passing through the liquid state (deposition is the gas-to-solid direction). Hoar frost forms by deposition. Condensation is gas to liquid, and evaporation is liquid to gas.",
    reference: "Meteorology theory: sublimation and condensation",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Steam fog (sea smoke) forms when",
    options: [
      "very cold air moves over much warmer water.",
      "warm moist air moves over cold water.",
      "moist air is forced up a slope.",
      "rain falls through cold air near the surface.",
    ],
    answer: 0,
    explain:
      "Steam fog forms when cold air passes over warmer water: water evaporates into the cold air and immediately condenses. It is common over open water in late fall and winter and can cause icing. Warm air over cold water forms advection fog instead.",
    reference: "Meteorology theory: fog types",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Upslope fog forms when",
    options: [
      "cold air drains down into a valley on a clear, calm night.",
      "cold air moves out over the warm water of a large lake.",
      "moist air flows up rising ground and cools to its dewpoint.",
      "smoke particles mix with haze over a large industrial city.",
    ],
    answer: 2,
    explain:
      "Upslope fog forms when moist stable air flows up gradually rising ground and cools as it rises, reaching saturation. It is common east of the Rockies with easterly winds, and can persist as long as the upslope wind continues.",
    reference: "Meteorology theory: fog types",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Ice fog is most likely",
    options: [
      "on warm, humid summer nights near the coast, after a sea breeze.",
      "in extreme cold near towns and airports that release water vapour.",
      "when freezing rain falls onto an existing layer of snow cover.",
      "near thunderstorms in the late afternoon, in very moist air.",
    ],
    answer: 1,
    explain:
      "In extreme cold, water vapour from engines, chimneys and vehicles freezes directly into tiny ice crystals that hang in the air. Ice fog can form quickly near northern towns and airports, even from an aircraft's own engine run-up.",
    reference: "Meteorology theory: fog types",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "A squall line is",
    options: [
      "a narrow line of thunderstorms, often ahead of a cold front.",
      "a long line of stratus and drizzle along a slow warm front.",
      "a band of strong winds in the upper troposphere (jet stream).",
      "a line of advection fog lying along a coastline in summer.",
    ],
    answer: 0,
    explain:
      "A squall line is a narrow band of active thunderstorms, often 50 to 300 miles ahead of a fast-moving cold front. It can bring severe turbulence, hail, heavy rain, strong gusts and tornadoes, and is usually too continuous for light aircraft to get around.",
    reference: "Meteorology theory: thunderstorms, squall lines",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "Air mass thunderstorms are most likely to develop",
    options: [
      "early in the morning, after a clear and calm night.",
      "only along fronts, at any time of day and in any season.",
      "in the afternoon, from surface heating of moist, unstable air.",
      "at night over cold, snow-covered land in the winter months.",
    ],
    answer: 2,
    explain:
      "Air mass thunderstorms are triggered by surface heating within a single moist, unstable air mass, so they usually develop in the afternoon and die off in the evening. Frontal thunderstorms can occur at any time of day because the front provides the lift.",
    reference: "Meteorology theory: thunderstorm types, air mass and frontal",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "Hail from a thunderstorm",
    options: [
      "only falls directly beneath the core of the storm cell.",
      "always melts before reaching levels below 10 000 ft ASL.",
      "is only a hazard to aircraft parked on the ground.",
      "can fall miles from the storm, even under the anvil.",
    ],
    answer: 3,
    explain:
      "Hail can fall from the anvil or be ejected several miles from the visible storm, sometimes in clear air. That is one reason to avoid thunderstorms by a wide margin (around 20 NM for severe storms) and never to fly under an anvil.",
    reference: "Meteorology theory: thunderstorm hazards",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "Dust devils (dust whirls) are most common",
    options: [
      "on hot, sunny afternoons over dry, open ground.",
      "on cold, clear nights over fresh snow cover.",
      "in fog along coastlines in the early morning.",
      "behind a warm front, during steady rain.",
    ],
    answer: 0,
    explain:
      "Dust devils form when strong surface heating creates a very unstable layer near the ground, typically on hot, sunny afternoons over dry fields and runways. They can be strong enough to upset a light aircraft during takeoff, landing or taxi.",
    reference: "TP 12880 Meteorology: other hazards, dust devils",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "A TROWAL is",
    options: [
      "a trough of low pressure at the surface just ahead of a warm front.",
      "a trough of warm air aloft in an occluding low, bringing cloud.",
      "a type of fog that forms over large lakes in late autumn.",
      "a mountain wave cloud found on the lee side of a ridge.",
    ],
    answer: 1,
    explain:
      "A TROWAL (TRough Of Warm air ALoft) is a tongue of warm air lifted aloft in an occluding low. It can produce an extensive band of cloud and precipitation well away from the surface fronts, including significant snowfall in Canada.",
    reference: "TP 12880 Meteorology: fronts, trowal and upper front",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "Maritime polar air that moves inland over warmer ground in summer usually becomes",
    options: [
      "more stable, with fog and drizzle forming.",
      "very warm and dry, with widespread haze.",
      "less stable, with cumulus and showers.",
      "completely cloud-free for several days.",
    ],
    answer: 2,
    explain:
      "Heating from below increases instability, so cool, moist maritime polar air moving over warmer land develops cumuliform cloud and showers. Air cooled from below becomes more stable, which favours fog and stratus.",
    reference: "Meteorology theory: air mass modification",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "Subsidence (sinking air) under a high-pressure area usually produces",
    options: [
      "thunderstorms and heavy showers, mainly in the afternoon.",
      "warm, dry, stable air, often with haze under an inversion.",
      "rapidly lowering ceilings, with freezing rain and ice pellets.",
      "strong, gusty surface winds and widespread blowing snow.",
    ],
    answer: 1,
    explain:
      "Sinking air warms by compression, dries out and becomes very stable, often forming a subsidence inversion. Skies are usually clear, but haze, smoke and pollution can be trapped below the inversion and reduce visibility.",
    reference: "Meteorology theory: subsidence and convergence",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "A chinook wind east of the Rockies is",
    options: [
      "a cold, dense wind flowing down the slopes at night.",
      "a sea breeze that has moved inland from the Pacific coast.",
      "a moist upslope wind that brings fog and low cloud.",
      "a warm, dry, gusty wind descending the lee slopes.",
    ],
    answer: 3,
    explain:
      "Air that loses its moisture as precipitation on the windward side descends the lee side and warms at the dry adiabatic rate, arriving much warmer and drier. Chinooks can raise temperatures quickly in Alberta and are often accompanied by strong gusts, turbulence and mountain waves.",
    reference: "Meteorology theory: topographical effects on wind",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "On a sunny day, surface winds over land are usually",
    options: [
      "strongest and gustiest in the afternoon.",
      "strongest just before sunrise, as the air cools.",
      "calm throughout the day under clear skies.",
      "strongest around midnight, after sunset.",
    ],
    answer: 0,
    explain:
      "Daytime heating mixes faster-moving air from aloft down to the surface, so winds are usually strongest and gustiest in the afternoon. At night the surface cools, mixing stops, and winds near the ground often become light (while staying strong just above a night-time inversion).",
    reference: "Meteorology theory: diurnal effects on wind",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "Whiteout is most likely",
    options: [
      "under a clear blue sky, with dry and bare ground below.",
      "over snow under a uniform overcast that hides the horizon.",
      "in summer haze over farmland, looking into the sun.",
      "near a thunderstorm at night, when lightning is frequent.",
    ],
    answer: 1,
    explain:
      "Whiteout occurs over snow under a uniform overcast that diffuses the light, so there are no shadows, no surface texture and no visible horizon. Pilots lose depth perception and can fly into the surface. Treat it as instrument conditions.",
    reference: "Meteorology theory: blowing obstructions to vision; TC AIM AIR 2.12.7",
  },
  {
    id: 36,
    system: SYSTEM,
    q: "Engine induction (impact) icing is most likely when the outside temperature is",
    options: [
      "below −30°C, while flying through dry, powdery snow.",
      "above +20°C, in clear air with low humidity.",
      "near or just below 0°C, in visible moisture.",
      "exactly at the dewpoint, at any time of year.",
    ],
    answer: 2,
    explain:
      "Impact ice forms when supercooled water or wet snow strikes the air intake or filter. It is most common near or slightly below freezing in visible moisture. Very cold dry snow tends to bounce off. Fuel-injected engines have an alternate air source for this.",
    reference: "TP 12880 Meteorology: impact icing (engine)",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "Supercooled water droplets are",
    options: [
      "liquid drops below 0°C that freeze on impact.",
      "ice crystals that have melted and then refrozen.",
      "drops cooled to exactly 0°C that are unable to freeze.",
      "drops found only above the tropopause in summer.",
    ],
    answer: 0,
    explain:
      "Small water droplets can stay liquid well below 0°C if they have nothing to freeze onto. When an aircraft hits them, they freeze on contact, which is the main cause of airframe icing. The risk is highest between about 0°C and −15°C.",
    reference: "Meteorology theory: aircraft icing",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "A PIREP coded 'UUA' is",
    options: [
      "a routine pilot report of conditions met en route.",
      "a report generated automatically by an AWOS station.",
      "an amended aerodrome forecast issued by a forecaster.",
      "an urgent pilot report of a hazard, such as severe icing.",
    ],
    answer: 3,
    explain:
      "UA is a routine PIREP; UUA is urgent, used for hazards such as severe turbulence, severe icing, low-level wind shear or volcanic ash. Pilots who meet such conditions should report them promptly to ATS.",
    reference: "TC AIM MET 2.1",
  },
  {
    id: 39,
    system: SYSTEM,
    q: "An occluded front forms when",
    options: [
      "a warm front catches up with and merges into a stationary front.",
      "a cold front overtakes a warm front, lifting the warm air aloft.",
      "two high-pressure areas merge into one larger anticyclone.",
      "a sea breeze meets an opposing land breeze along a coast.",
    ],
    answer: 1,
    explain:
      "Cold fronts usually move faster than warm fronts. When a cold front catches up, the warm air between them is lifted off the ground and the front becomes occluded. Weather can combine features of both fronts, with widespread cloud and precipitation.",
    reference: "Meteorology theory: fronts, types and formation",
  },
  {
    id: 40,
    system: SYSTEM,
    q: "A stationary front is one that",
    options: [
      "has dissipated completely and no longer affects the weather.",
      "only exists over mountain ranges, where it is held in place.",
      "barely moves, and can bring days of poor weather to one area.",
      "always moves at exactly 10 kt, which is why it is called stationary.",
    ],
    answer: 2,
    explain:
      "A stationary front is a boundary between air masses that is barely moving. Its weather, often similar to a warm front's, can persist over the same area for days.",
    reference: "Meteorology theory: fronts, types",
  },
];
