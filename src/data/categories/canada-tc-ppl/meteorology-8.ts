import type { Question } from "../../../types";

const SYSTEM = "Meteorology";

// Canada TC PPL -- Meteorology batch 8: TAF coding rules (wind, gusts, VRB,
// VC, cloud groups after change groups, WS, amendments), SIGMET validity,
// cloud recognition, thunderstorm life cycle, mountain and frost hazards.
// Original questions; facts from the TC AIM MET 6-7, CARs and standard
// meteorology theory.

export const CANADA_TC_PPL_METEOROLOGY_8_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "The maximum period of validity of a Canadian TAF is",
    options: ["12 hours.", "24 hours.", "30 hours.", "6 hours."],
    answer: 2,
    explain:
      "A TAF can be valid for up to 30 hours, though some sites have shorter, staggered periods and update as often as every 3 hours. The remarks give the time of the next routine issue.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "The wind direction in a TAF is given",
    options: [
      "in degrees magnetic, to the nearest 5°.",
      "in degrees true, to the nearest 10°.",
      "in degrees magnetic, to the nearest 10°.",
      "as a compass point, such as NW.",
    ],
    answer: 1,
    explain:
      "TAF winds are 2-minute means, direction to the nearest 10° true. Wind on ATIS and from the tower is magnetic, to match runway headings.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "A gust value (G) is added to the TAF wind group when the gusts are forecast to exceed the mean speed by at least",
    options: ["5 kt.", "15 kt.", "20 kt.", "10 kt."],
    answer: 3,
    explain:
      "Gusts are coded only when the maximum is forecast to exceed the mean by 10 kt or more, for example 27015G25KT.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "In a TAF, 'VRB' for the wind direction is normally used when",
    options: [
      "the speed is 3 kt or less.",
      "it is calm.",
      "the wind is gusting more than 10 kt above the mean.",
      "the wind is expected to back during the period.",
    ],
    answer: 0,
    explain:
      "VRB is normally used only for winds of 3 kt or less, but may be used at higher speeds when no single direction can be forecast, as when a thunderstorm passes. Calm is coded 00000KT.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "In a TAF, 'VCSH' means showers forecast",
    options: [
      "at the aerodrome itself, within the runway complex.",
      "within 5 SM of the aerodrome, but not at it.",
      "5 to 10 NM from the runways.",
      "None of the above.",
    ],
    answer: 2,
    explain:
      "In a TAF, VC means between 5 and 10 NM from the centre of the runway complex. In a METAR it means within 5 SM of the station but not at it.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "In a TAF cloud group, the only cloud type ever identified is",
    options: ["TCU.", "CB.", "ACC.", "CI."],
    answer: 1,
    explain:
      "CB is the only cloud type given in forecast layers, for example BKN040CB. Towering cumulus (TCU) is reported in METARs but not in TAF cloud groups.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A TAF reads '… BKN005 OVC012 BECMG 1416/1418 OVC025'. After 1800Z, the forecast sky condition is",
    options: [
      "broken at 500 ft and overcast at 2 500 ft.",
      "broken at 500 ft and overcast at 1 200 ft.",
      "overcast at 2 500 ft only.",
      "broken at 2 500 ft.",
    ],
    answer: 2,
    explain:
      "When a change group alters the sky condition, the whole cloud group is repeated. Layers not listed after BECMG no longer exist, so only OVC025 remains.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A TAF reads '… 24010KT 5SM -RA BKN020 BECMG 0212/0214 P6SM NSW SCT040'. After 1400Z, the forecast wind is",
    options: [
      "calm, because no wind group is given.",
      "not forecast after the change group.",
      "variable, because the direction is not stated.",
      "unchanged.",
    ],
    answer: 3,
    explain:
      "Wind is a group of its own. If it isn't mentioned after the change group, it doesn't change: 240° at 10 kt continues. Only the visibility/weather and sky groups change here.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "The code 'WS' in a TAF indicates",
    options: [
      "low-level, non-convective wind shear.",
      "wind shear in thunderstorm downdrafts only.",
      "a forecast wind speed of more than 50 knots.",
      "wet snow.",
    ],
    answer: 0,
    explain:
      "WS flags strong low-level wind shear (within 1 500 ft AGL) that isn't caused by convection, for example a strong low-level jet over a surface inversion. Its main effect is a sudden gain or loss of airspeed.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "A TAF will be amended when",
    options: [
      "the temperature changes by more than 5°C from the forecast.",
      "unforecast freezing precipitation begins.",
      "a new routine METAR is issued for the aerodrome.",
      "a pilot asks.",
    ],
    answer: 1,
    explain:
      "TAFs are amended for significant changes in ceiling, visibility, wind or weather, and when freezing precipitation begins or is expected without having been forecast. An amended TAF is marked 'TAF AMD'.",
    reference: "TC AIM MET 6 (Table: amended forecasts); MET 7.3",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A TAF ends with 'RMK NXT FCST BY 281800Z'. This means",
    options: [
      "this TAF expires at 1800Z on the 28th of the month.",
      "the next routine TAF is due by then.",
      "no forecast will be available until 1800Z on the 28th.",
      "the weather is expected to improve by 1800Z on the 28th.",
    ],
    answer: 1,
    explain:
      "The remark tells you when the next routine TAF will be issued, not when this one stops being valid. Check for the new TAF after that time.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A SIGMET for a squall line of thunderstorms is valid for",
    options: [
      "2 hours.",
      "6 hours.",
      "4 hours.",
      "12 hours.",
    ],
    answer: 2,
    explain:
      "A SIGMET is valid for 4 hours and may be issued up to 4 hours before the phenomenon starts in the FIR. Volcanic ash and tropical cyclone SIGMETs are the exception: valid 6 hours, issued up to 12 hours ahead.",
    reference: "TC AIM MET 6.6",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A SIGMET for volcanic ash is valid for",
    options: ["6 hours.", "4 hours.", "2 hours.", "24 hours."],
    answer: 0,
    explain:
      "Volcanic ash and tropical cyclone SIGMETs are valid for 6 hours and may be issued up to 12 hours before the hazard enters the FIR. Other SIGMETs are valid for 4 hours.",
    reference: "TC AIM MET 6.6",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Turret-shaped altocumulus (altocumulus castellanus) seen in the morning suggests",
    options: [
      "a stable atmosphere and smooth air for the whole day.",
      "drizzle.",
      "fog forming over low ground by the evening.",
      "mid-level instability.",
    ],
    answer: 3,
    explain:
      "ACC shows the mid levels are unstable. With afternoon heating, the instability can extend down and produce thunderstorms. Pilots treat morning ACC as an early warning.",
    reference: "TP 12880 Meteorology: cloud types, instability",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "The anvil at the top of a mature cumulonimbus usually spreads out",
    options: [
      "downwind.",
      "toward the area of lowest surface pressure nearby.",
      "upwind, against the direction of the upper winds.",
      "equally in all directions from the top of the cell.",
    ],
    answer: 0,
    explain:
      "The anvil forms where the updraft reaches a stable layer (often the tropopause) and spreads, and the upper winds carry it downstream. Hail can fall from under the anvil, well away from the main cell.",
    reference: "TP 12880 Meteorology: thunderstorms",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "In the cumulus (developing) stage of a thunderstorm,",
    options: [
      "downdrafts predominate and precipitation is heavy.",
      "the cloud is collapsing and the anvil is spreading.",
      "updrafts predominate throughout the cloud.",
      "there is no turbulence.",
    ],
    answer: 2,
    explain:
      "The cumulus stage is dominated by updrafts. The mature stage begins when precipitation starts falling from the base, with updrafts and downdrafts side by side. In the dissipating stage, downdrafts predominate and the cell rains itself out.",
    reference: "TP 12880 Meteorology: thunderstorm life cycle",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "The dissipating stage of a thunderstorm is marked by",
    options: [
      "strong updrafts and rapid vertical growth.",
      "the first lightning.",
      "a towering cumulus with a hard, cauliflower top.",
      "downdrafts throughout the cell as it rains out.",
    ],
    answer: 3,
    explain:
      "As downdrafts take over the whole cell, the updrafts that fed it are cut off, rain eases and the cloud spreads out. Gusty outflow winds may continue at the surface.",
    reference: "TP 12880 Meteorology: thunderstorm life cycle",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Overnight, a parked aircraft's skin can become colder than the surrounding air mainly because",
    options: [
      "of the wind chill.",
      "it loses heat by radiation to a clear night sky.",
      "aluminium absorbs moisture.",
      "of the fuel in the tanks.",
    ],
    answer: 1,
    explain:
      "On clear nights, surfaces radiate heat to space and can drop a few degrees below the air temperature. That's why frost can form on wings when the reported temperature is slightly above 0°C. Cloud cover reduces the effect.",
    reference: "TP 12880 Meteorology: heat exchange, frost",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Compared with dry air at the same pressure and temperature, humid air is",
    options: [
      "less dense.",
      "denser, so aircraft performance is slightly better.",
      "exactly the same density as the dry air.",
      "denser, so the density altitude is lower.",
    ],
    answer: 0,
    explain:
      "Water vapour molecules are lighter than nitrogen and oxygen, so moist air is less dense. That raises the density altitude a little: hot, high and humid is the worst case for performance.",
    reference: "TP 12880 Meteorology: density and humidity",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "The dew point is",
    options: [
      "the temperature at which frost forms on the ground.",
      "the relative humidity measured at sunrise.",
      "the temperature at which air becomes saturated.",
      "the temperature at which falling rain turns to snow.",
    ],
    answer: 2,
    explain:
      "Cool air to its dew point (at constant pressure and moisture) and it becomes saturated: cloud, fog or dew can form. The closer the temperature and dew point, the higher the relative humidity.",
    reference: "TP 12880 Meteorology: moisture",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A pilot should avoid a severe thunderstorm by at least",
    options: ["2 NM.", "20 NM.", "5 NM.", "50 NM."],
    answer: 1,
    explain:
      "Severe turbulence, hail and lightning can extend well beyond the visible cloud. A common rule is to stay at least 20 NM away from severe or intense thunderstorms, and never fly under the anvil or try to cross a squall line.",
    reference: "TP 12880 Meteorology: thunderstorm avoidance",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Rime ice is",
    options: [
      "clear and glassy, forming from large supercooled drops.",
      "rough and opaque, from small droplets.",
      "frost.",
      "ice that forms only in freezing rain below the cloud.",
    ],
    answer: 1,
    explain:
      "Small droplets freeze almost instantly, trapping air, so rime is white, opaque and brittle; it builds forward along leading edges. Clear ice forms from larger drops that flow back before freezing.",
    reference: "TP 12880 Meteorology: aircraft icing",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Which is typical of unstable air?",
    options: [
      "Stratiform cloud with steady drizzle and poor visibility.",
      "Smooth air and poor visibility in haze below an inversion.",
      "Fog in the morning and a low overcast all day.",
      "Showers and turbulence.",
    ],
    answer: 3,
    explain:
      "Unstable air keeps rising once lifted: cumulus and cumulonimbus, showery precipitation, bumpy air and good visibility outside the showers. Stable air gives layer cloud, steady precipitation, smooth air and poor visibility.",
    reference: "TP 12880 Meteorology: stability",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Relative humidity is",
    options: [
      "the vapour present compared with saturation.",
      "the difference between the temperature and the dew point.",
      "the rain rate.",
      "the mass of water vapour in each cubic metre of air.",
    ],
    answer: 0,
    explain:
      "Relative humidity compares the water vapour present with the amount needed to saturate air at that temperature. Cooling the air raises the RH even with no added moisture.",
    reference: "TP 12880 Meteorology: moisture",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "After a cold front passes, a pilot at the surface would typically notice",
    options: [
      "falling pressure and rising temperature.",
      "rising pressure, falling temperature and a wind shift (veer).",
      "steady drizzle and fog for days.",
      "no change in the wind.",
    ],
    answer: 1,
    explain:
      "Behind a cold front, pressure rises, temperature and dew point fall, the wind veers (for example from SW to NW) and visibility usually improves, though showers and gusty winds may continue.",
    reference: "TP 12880 Meteorology: fronts",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "Flying in a mountain valley, a pilot should normally",
    options: [
      "fly down the centre so there is equal space on both sides.",
      "keep to one side, in the rising air.",
      "climb only after reaching the narrowest part of the valley.",
      "stay low.",
    ],
    answer: 1,
    explain:
      "Flying to one side of the valley, in the rising air on the windward side, gives better climb performance and the full valley width for a turn-back. In the centre, you only have half the width to turn.",
    reference: "TP 12880 Meteorology: mountain flying",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "On the lee side of a ridge in a strong wind, a light aircraft is most likely to meet",
    options: [
      "smooth air and steady lift along the slope.",
      "downdrafts and turbulence.",
      "fog forming as the air descends and cools.",
      "freezing rain from the cloud cap over the ridge.",
    ],
    answer: 1,
    explain:
      "Air spilling over a ridge sinks on the lee side, with downdrafts that can exceed a light aircraft's climb rate, plus turbulence and rotors. Cross ridges with plenty of height, and approach at an angle so you can turn away.",
    reference: "TP 12880 Meteorology: mountain waves",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "Cirrus clouds are found",
    options: [
      "near the ground.",
      "at middle levels only, between 6 500 and 20 000 ft.",
      "only in thunderstorms, as part of the anvil.",
      "high up, as ice-crystal cloud.",
    ],
    answer: 3,
    explain:
      "Cirrus are high, wispy ice-crystal clouds. Cirrus spreading and thickening into cirrostratus and then altostratus is a classic sign of an approaching warm front.",
    reference: "TP 12880 Meteorology: cloud types",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "A METAR is normally issued",
    options: [
      "every 6 hours.",
      "every hour.",
      "only when the weather changes.",
      "every 15 minutes.",
    ],
    answer: 1,
    explain:
      "METARs are routine hourly observations. A SPECI is issued between them when the weather changes significantly.",
    reference: "TC AIM MET 8.1",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "A METAR reports the temperature and dew point as '04/M02'. This means",
    options: [
      "temperature 4°C, dew point 2°C.",
      "temperature −4°C, dew point 2°C.",
      "temperature 4°C, dew point −2°C.",
      "temperature 4°F, dew point −2°F.",
    ],
    answer: 2,
    explain:
      "M means minus. 04/M02 is a temperature of +4°C and a dew point of −2°C: a 6°C spread.",
    reference: "TC AIM MET 8.3",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "The base of a cloud layer reported in a METAR is given in",
    options: [
      "hundreds of feet above sea level.",
      "hundreds of feet above ground level.",
      "thousands of feet above ground level.",
      "metres above ground level.",
    ],
    answer: 1,
    explain:
      "METAR cloud heights are in hundreds of feet AGL: BKN035 is broken at 3 500 ft above the aerodrome. GFA cloud heights, by contrast, are ASL unless marked otherwise.",
    reference: "TC AIM MET 8.3",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "Freezing drizzle (FZDZ) is especially hazardous to light aircraft because it",
    options: [
      "is rare.",
      "always reduces visibility to zero at the surface.",
      "only falls from cloud above 10 000 ft.",
      "can ice up an aircraft quickly.",
    ],
    answer: 3,
    explain:
      "Freezing drizzle and freezing rain are supercooled drops that freeze on contact, often spreading back beyond any protected area. Light aircraft without ice protection should avoid them entirely.",
    reference: "TP 12880 Meteorology: aircraft icing",
  },
];
