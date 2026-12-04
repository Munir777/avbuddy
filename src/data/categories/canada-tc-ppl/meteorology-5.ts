import type { Question } from "../../../types";

// Canada TC PPL -- Meteorology, batch 5.
const SYSTEM = "Meteorology";

export const CANADA_TC_PPL_METEOROLOGY_5_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "By volume, dry air near the surface is made up of about",
    options: [
      "78% nitrogen and 21% oxygen.",
      "21% nitrogen and 78% oxygen.",
      "50% nitrogen and 50% oxygen.",
      "78% oxygen and 21% carbon dioxide.",
    ],
    answer: 0,
    explain:
      "Dry air is about 78% nitrogen and 21% oxygen, with argon, carbon dioxide and trace gases making up the rest. Water vapour varies from almost nothing to about 4%. The percentage of oxygen stays the same with altitude; its pressure is what falls.",
    reference: "Meteorology theory: composition of the atmosphere",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "In the ICAO standard atmosphere, the temperature at the tropopause (about 36 000 ft) is",
    options: [
      "0°C.",
      "−15°C.",
      "−56.5°C.",
      "−100°C.",
    ],
    answer: 2,
    explain:
      "Starting at +15°C and falling about 2°C per 1 000 ft, ISA reaches −56.5°C at the tropopause (about 36 090 ft) and stays at that value in the lower stratosphere.",
    reference: "Meteorology theory: standard atmosphere",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Air that is forced to descend",
    options: [
      "cools by expansion.",
      "warms by compression.",
      "keeps the same temperature.",
      "becomes saturated.",
    ],
    answer: 1,
    explain:
      "Descending air is compressed and warms adiabatically (at the dry rate, about 3°C per 1 000 ft, if unsaturated), so its relative humidity drops and cloud tends to dissipate. Rising air expands and cools.",
    reference: "Meteorology theory: expansion and compression",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "On Canadian surface weather maps, isobars are normally drawn at intervals of",
    options: [
      "1 hPa.",
      "10 hPa.",
      "1 in Hg.",
      "4 hPa.",
    ],
    answer: 3,
    explain:
      "Isobars are usually drawn every 4 hPa (for example 1004, 1008, 1012). Their spacing shows the pressure gradient, and so the wind strength.",
    reference: "Meteorology theory: isobars; weather maps",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "In a column of warm air compared with cold air, pressure decreases with height",
    options: [
      "more slowly, so pressure levels are higher.",
      "more quickly, so pressure levels are lower.",
      "at exactly the same rate.",
      "only above the tropopause.",
    ],
    answer: 0,
    explain:
      "Warm air is less dense, so pressure falls more slowly with height and a given pressure level sits higher. That is why an altimeter under-reads in warm air and over-reads in cold air.",
    reference: "Meteorology theory: effects of temperature on pressure",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "Continental polar (cP) air in winter, moving south over the Prairies, is typically",
    options: [
      "warm, moist and unstable, with showers.",
      "cold, dry and stable, with clear skies.",
      "cool, moist and foggy, with drizzle.",
      "hot and dusty, with strong gusts.",
    ],
    answer: 1,
    explain:
      "Continental polar air forms over cold northern land: cold, dry and stable. It brings clear, cold weather, sometimes with low-level haze, ice fog or stratus near settlements and open water.",
    reference: "Meteorology theory: air masses affecting North America",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Maritime tropical (mT) air reaching eastern Canada in summer often brings",
    options: [
      "cold, dry and clear conditions.",
      "very strong winds and blowing snow.",
      "heat, humidity, haze and storms.",
      "widespread ice fog and low stratus.",
    ],
    answer: 2,
    explain:
      "mT air from the Gulf of Mexico or subtropical Atlantic is warm and humid. Over warm land it produces haze, poor visibility, and convective storms. Over cold water (such as off Nova Scotia) it can form extensive advection fog.",
    reference: "Meteorology theory: air masses affecting North America",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Cumulus clouds form on a summer morning and grow through the day. This mainly reflects",
    options: [
      "increasing stability as the ground cools.",
      "an approaching warm front aloft.",
      "a surface inversion forming over the area.",
      "surface heating making the air less stable.",
    ],
    answer: 3,
    explain:
      "As the sun heats the ground, the lowest layer warms, the lapse rate steepens, and thermals rise to form cumulus. If the air is moist and unstable enough, they can grow into towering cumulus and thunderstorms by afternoon.",
    reference: "Meteorology theory: surface heating and cooling; modification of stability",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Low clouds in the standard classification include",
    options: [
      "stratus, stratocumulus and nimbostratus.",
      "cirrus, cirrostratus and cirrocumulus.",
      "altostratus and altocumulus only.",
      "cumulonimbus only, at any height.",
    ],
    answer: 0,
    explain:
      "Low clouds include stratus, stratocumulus and (usually) nimbostratus. Middle clouds carry the prefix 'alto', and high clouds the prefix 'cirro' or are cirrus. Cumulus and cumulonimbus, clouds of vertical development, can extend through several levels.",
    reference: "Meteorology theory: cloud classification",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Virga is",
    options: [
      "fog that forms in valleys on clear nights.",
      "a type of small hail from towering cumulus.",
      "precipitation that evaporates before landing.",
      "a coloured halo around the sun or moon.",
    ],
    answer: 2,
    explain:
      "Virga shows as streaks hanging below a cloud base. Evaporation cools the air, which can produce strong downdrafts and even dry microbursts beneath high-based convective cloud.",
    reference: "Meteorology theory: precipitation; thunderstorm hazards",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "A tornado is",
    options: [
      "a large tropical storm hundreds of kilometres across.",
      "a violently rotating column from a CB to the ground.",
      "an unusually strong sea breeze on a hot afternoon.",
      "a cold downslope wind in mountain valleys at night.",
    ],
    answer: 1,
    explain:
      "Tornadoes form under severe thunderstorms and are among the most violent weather phenomena. They are small but extremely dangerous. Funnel clouds and wall clouds are visual warnings; stay well away from severe storms.",
    reference: "TP 12880 Meteorology: other hazards, tornado",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Pilots in Canada can get a personal weather briefing from a flight service specialist through",
    options: [
      "a Flight Information Centre (FIC).",
      "the ATIS of any major airport.",
      "the control tower ground frequency.",
      "an AWOS phone line.",
    ],
    answer: 0,
    explain:
      "FICs provide pilot briefings, flight planning and flight plan filing by phone (number in the CFS). ATIS and AWOS broadcast information for a single aerodrome only.",
    reference: "TP 12880 Meteorology: FSS and FIC services",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "A LWIS (limited weather information system) differs from a full AWOS in that it",
    options: [
      "issues TAFs for the aerodrome it serves.",
      "reports more elements than a full AWOS.",
      "reports only a limited set of elements.",
      "is staffed by a trained human observer.",
    ],
    answer: 2,
    explain:
      "LWIS reports a reduced set of elements (typically wind, temperature, dewpoint, altimeter setting) and may not report cloud or visibility. Know what your destination's station can and can't report.",
    reference: "TC AIM MET 1.2.2",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "A surface analysis chart shows",
    options: [
      "the forecast weather 24 hours ahead.",
      "the upper winds at 18 000 ft ASL.",
      "surface temperatures only, as isotherms.",
      "observed pressure patterns and fronts.",
    ],
    answer: 3,
    explain:
      "A surface analysis shows observed isobars, highs, lows and fronts at the chart time. A prognostic (prog) chart shows the forecast position of these features at a future time.",
    reference: "TP 12880 Meteorology: weather maps and prognostic charts",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A pilot flying from a high into a low pressure area at constant indicated altitude, without resetting the altimeter, experiences",
    options: [
      "an increase in true altitude.",
      "a decrease in true altitude.",
      "no change in true altitude.",
      "an increase in density altitude only.",
    ],
    answer: 1,
    explain:
      "As pressure falls, holding the same indicated altitude means descending: true altitude decreases. 'High to low, look out below.' Keep the altimeter updated from stations along the route.",
    reference: "TP 12880 Meteorology: flying to/from high to low pressure",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "When flying from warm air into much colder air at a constant indicated altitude,",
    options: [
      "the aircraft is higher than indicated.",
      "the aircraft is lower than indicated.",
      "the indicated altitude is exactly correct.",
      "the altimeter setting automatically compensates.",
    ],
    answer: 1,
    explain:
      "In colder air the pressure levels are closer together, so at the same indicated altitude the aircraft is lower than it shows. Over mountains in winter, add margin above minimum altitudes.",
    reference: "TP 12880 Meteorology: considerations when flying to/from high or low temperature areas",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Anabatic winds blow",
    options: [
      "down slopes at night, cold and dense.",
      "along valleys, but only in winter.",
      "from sea to land, mostly at night.",
      "up sun-heated slopes during the day.",
    ],
    answer: 3,
    explain:
      "Anabatic winds are upslope winds driven by daytime heating of the slopes. They are usually lighter than katabatic (downslope, night-time) winds, which can be strong.",
    reference: "Meteorology theory: katabatic and anabatic effects",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "A gust is",
    options: [
      "a brief, sudden increase in wind speed.",
      "a steady wind lasting more than an hour.",
      "a change in wind direction only.",
      "a wind that blows only at night.",
    ],
    answer: 0,
    explain:
      "A gust is a short-lived increase in wind speed; a squall is a stronger increase that lasts longer (minutes). In gusty conditions, add half the gust factor to the approach speed, as many flight manuals recommend.",
    reference: "Meteorology theory: squalls and gusts",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A pilot in cloud at −5°C encounters large supercooled drops. The ice that forms will most likely be",
    options: [
      "rime ice, rough and milky in texture.",
      "hoar frost, deposited directly from vapour.",
      "clear ice that spreads back before freezing.",
      "no ice, because the drops are too large.",
    ],
    answer: 2,
    explain:
      "Large supercooled drops freeze slowly, spreading back from the leading edge before freezing as smooth, heavy clear ice that is hard to remove and can form beyond ice protection.",
    reference: "Meteorology theory: aircraft icing",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Weather in a warm sector (between a warm front and a following cold front) in summer is typically",
    options: [
      "cold and clear, with light winds.",
      "continuous heavy snow and low cloud.",
      "warm and humid; haze, stratus or storms.",
      "always clear and calm, day and night.",
    ],
    answer: 2,
    explain:
      "The warm sector holds the warm, moist air mass. Depending on the season and the surface below, it can bring haze, stratus or fog (over cold water or at night) or convective storms. The cold front behind it usually brings a sharp change.",
    reference: "Meteorology theory: fronts; air masses",
  },
];
