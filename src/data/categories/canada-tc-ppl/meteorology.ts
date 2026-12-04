import type { Question } from "../../../types";

// Canada TC PPL -- Meteorology.
// Original questions written against the Transport Canada PPL written-exam
// syllabus (TP 12880, 6th ed.). Weather reports, forecasts and services are
// checked against the TC AIM MET section (October 2026 edition); atmospheric
// theory (stability, fronts, fog, clouds, icing) is standard meteorology,
// which the TC AIM does not cover. Not transcribed or adapted from any
// commercial test-prep publisher.
const SYSTEM = "Meteorology";

export const CANADA_TC_PPL_METEOROLOGY_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "In the ICAO standard atmosphere, sea-level conditions are",
    options: [
      "15°C and 29.92 in Hg (1013.25 hPa), with temperature falling about 2°C per 1 000 ft.",
      "0°C and 30.00 in Hg (1000 hPa), with temperature falling about 3°C per 1 000 ft.",
      "15°C and 29.92 in Hg (1013.25 hPa), with temperature falling about 3°C per 1 000 ft.",
      "20°C and 30.12 in Hg (1020 hPa), with temperature constant up to the tropopause.",
    ],
    answer: 0,
    explain:
      "ISA at sea level is 15°C and 29.92 in Hg (1013.25 hPa), with a standard lapse rate of about 2°C (1.98°C) per 1 000 ft up to the tropopause. 3°C per 1 000 ft is the dry adiabatic lapse rate, a different quantity that is easy to confuse with it.",
    reference: "Meteorology theory: standard atmosphere",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "The tropopause is",
    options: [
      "at the same height everywhere, about 36 000 ft.",
      "lower over the poles and higher over the equator.",
      "higher over the poles and lower over the equator.",
      "the layer where temperature rises steadily with height.",
    ],
    answer: 1,
    explain:
      "The tropopause, the top of the troposphere where almost all weather occurs, is around 26 000 to 30 000 ft over the poles and 50 000 ft or more over the equator. 36 000 ft is only the ISA average. Above it, in the lower stratosphere, the temperature stays about constant (isothermal).",
    reference: "Meteorology theory: vertical structure of the atmosphere",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "An aircraft flies from an area of high pressure into an area of low pressure without resetting the altimeter. The altimeter will read",
    options: [
      "lower than the true altitude, so the aircraft is higher than indicated.",
      "correctly, since the altimeter compensates for pressure changes automatically.",
      "lower than the true altitude only if the temperature also drops.",
      "higher than the true altitude, so the aircraft is lower than indicated.",
    ],
    answer: 3,
    explain:
      "\"High to low, look out below.\" As pressure drops, a pilot holding the same indicated altitude descends toward the ground, so the altimeter over-reads. About 1 in Hg of error equals about 1 000 ft. Flying into colder air causes the same over-reading.",
    reference: "Meteorology theory: altimetry; CAR 602.35",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "In air much colder than standard, with the correct altimeter setting, the aircraft's true altitude is",
    options: [
      "higher than indicated.",
      "exactly as indicated, since the altimeter setting corrects for temperature.",
      "lower than indicated.",
      "higher than indicated, but only above 10 000 ft ASL.",
    ],
    answer: 2,
    explain:
      "Cold air is denser, so pressure levels sit closer together and the aircraft is lower than the altimeter shows. The altimeter setting corrects for pressure, not temperature. This matters most over high terrain in winter.",
    reference: "Meteorology theory: temperature effect on altimetry",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Which combination gives the highest density altitude?",
    options: [
      "Low elevation, low temperature and dry air.",
      "High elevation, low temperature and dry air.",
      "Low elevation, high temperature and humid air.",
      "High elevation, high temperature, humid air.",
    ],
    answer: 3,
    explain:
      "Density altitude rises with elevation, temperature and humidity. Water vapour is lighter than dry air, so humid air is less dense. 'Hot, high and humid' means longer takeoff runs, poorer climb and reduced engine power.",
    reference: "Meteorology theory: density altitude",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "When the temperature and dewpoint are equal,",
    options: [
      "the air is saturated; relative humidity is 100%.",
      "the air is completely dry and no cloud can form.",
      "the relative humidity is 50%, halfway to saturation.",
      "precipitation must be falling at the reporting station.",
    ],
    answer: 0,
    explain:
      "The dewpoint is the temperature at which air becomes saturated. When temperature and dewpoint are equal, relative humidity is 100% and condensation (fog, cloud) is likely. A narrowing spread in the evening is a classic warning sign for fog.",
    reference: "Meteorology theory: relative humidity and dewpoint",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Rising unsaturated air cools at the dry adiabatic lapse rate of about",
    options: [
      "2°C per 1 000 ft.",
      "3°C per 1 000 ft.",
      "1.5°C per 1 000 ft.",
      "5°C per 1 000 ft.",
    ],
    answer: 1,
    explain:
      "Unsaturated air cools at about 3°C per 1 000 ft as it rises and expands. Once saturated, latent heat released by condensation slows the cooling to roughly 1.5°C per 1 000 ft in the lower levels (the saturated rate). 2°C is the ISA lapse rate.",
    reference: "Meteorology theory: adiabatic lapse rates",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "At the surface, the temperature is 15°C and the dewpoint is 5°C. The approximate base of convective cloud is",
    options: [
      "2 000 ft AGL.",
      "10 000 ft AGL.",
      "4 000 ft AGL.",
      "5 000 ft AGL.",
    ],
    answer: 2,
    explain:
      "The temperature-dewpoint spread closes by about 2.5°C per 1 000 ft in rising air. 10°C ÷ 2.5 = 4, so cloud forms at about 4 000 ft AGL. 5 000 ft would come from dividing by 2.",
    reference: "Meteorology theory: estimating cloud base",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Which set of characteristics is typical of stable air?",
    options: [
      "Cumuliform cloud, showers, good visibility and bumpy air.",
      "Thunderstorms and gusty winds, with good visibility between showers.",
      "Stratiform cloud, steady precipitation, poor visibility, smooth air.",
      "Towering cumulus with hail and strong vertical currents.",
    ],
    answer: 2,
    explain:
      "Stable air resists vertical movement, so cloud spreads out in layers, precipitation is steady, haze and smoke are trapped (poor visibility), and the air is smooth. Unstable air gives the opposite: cumuliform cloud, showers, good visibility and bumpy air.",
    reference: "Meteorology theory: characteristics of stable and unstable air",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "A temperature inversion is a layer in which",
    options: [
      "temperature increases with height, making the air very stable.",
      "temperature decreases faster than the dry adiabatic rate.",
      "temperature stays the same with height, as in the stratosphere.",
      "dewpoint rises above the air temperature.",
    ],
    answer: 0,
    explain:
      "In an inversion, temperature increases with height. It is a very stable layer that traps haze, smoke and fog below it, and can produce wind shear at its top. A layer with constant temperature is isothermal. Dewpoint cannot exceed temperature.",
    reference: "Meteorology theory: inversions and isothermal layers",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Moist air forced up the windward side of a mountain range is an example of",
    options: [
      "convective lifting.",
      "frontal lifting.",
      "orographic lifting.",
      "subsidence.",
    ],
    answer: 2,
    explain:
      "Orographic lifting is air forced up by terrain. The other lifting processes are convection (surface heating), frontal lifting, and convergence. Subsidence is sinking air, which warms, dries and stabilizes.",
    reference: "Meteorology theory: lifting processes",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "Radiation fog is most likely to form",
    options: [
      "when warm moist air blows over a cold surface in a strong wind.",
      "on a clear night with light wind and moist air near the ground.",
      "when cold air moves over much warmer water.",
      "under an overcast sky, as precipitation falls through cold air.",
    ],
    answer: 1,
    explain:
      "Radiation fog needs clear skies (so the ground loses heat), light winds (enough mixing but not too much) and moist air. Warm moist air over a cold surface forms advection fog, cold air over warm water forms steam fog, and rain falling into cold air forms precipitation (frontal) fog.",
    reference: "Meteorology theory: fog types",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Advection fog differs from radiation fog in that advection fog",
    options: [
      "only forms over land on calm, clear nights with little or no wind.",
      "always burns off within an hour or two after sunrise.",
      "can only form in sheltered mountain valleys overnight.",
      "can persist in stronger winds as moist air crosses a cold surface.",
    ],
    answer: 3,
    explain:
      "Advection fog forms when warm moist air moves over a cold surface (cold water, snow, cold land). It can form and persist with winds up to about 15 kt or more, cover large areas, and last day and night. Radiation fog usually burns off after sunrise.",
    reference: "Meteorology theory: fog types",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "In a Canadian METAR, fog (FG) is reported when the visibility is",
    options: [
      "less than 5/8 SM.",
      "less than 1 SM.",
      "less than 3 SM.",
      "less than 1/4 SM.",
    ],
    answer: 0,
    explain:
      "FG is reported when visibility is below 5/8 SM. At 5/8 SM or more, the same obscuration is reported as mist (BR). Smoke and haze cover visibilities up to 6 SM.",
    reference: "TC AIM MET 8.2 (weather group table)",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Standing with your back to the wind in the northern hemisphere, the area of low pressure is",
    options: [
      "on your right.",
      "directly behind you.",
      "directly ahead of you.",
      "on your left.",
    ],
    answer: 3,
    explain:
      "Buys Ballot's law: in the northern hemisphere, with your back to the wind, low pressure is on your left. Winds blow anticlockwise around lows and clockwise around highs because of the Coriolis effect.",
    reference: "Meteorology theory: pressure systems and wind",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "In the northern hemisphere, compared with the wind just above the friction layer, the surface wind is",
    options: [
      "backed and lighter.",
      "veered and stronger.",
      "veered and lighter.",
      "backed and stronger.",
    ],
    answer: 0,
    explain:
      "Surface friction slows the wind, which weakens the Coriolis effect, so the wind turns toward low pressure: it backs (turns anticlockwise) and gets lighter. Climbing out of the friction layer, the wind veers and strengthens, often by 2 000 to 3 000 ft AGL.",
    reference: "Meteorology theory: friction and low-level wind",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "A wind that changes from 180° to 230° has",
    options: [
      "backed.",
      "veered.",
      "gusted.",
      "become variable.",
    ],
    answer: 1,
    explain:
      "A clockwise change in wind direction (180° → 230°) is veering. An anticlockwise change is backing. Wind veers with height above the friction layer and often veers when a cold front passes.",
    reference: "Meteorology theory: veer and back",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "On a sunny afternoon at a coastal aerodrome, the sea breeze usually blows",
    options: [
      "from the land toward the sea, because the land is now the warmer surface.",
      "parallel to the shore, regardless of the land and sea temperatures.",
      "from the sea toward the land, because the land heats faster.",
      "from the sea toward the land, but only after sunset.",
    ],
    answer: 2,
    explain:
      "By day the land heats faster than the water, so air rises over the land and cooler air flows in from the sea. At night the land cools faster and the flow reverses into a land breeze.",
    reference: "Meteorology theory: land and sea breezes",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A katabatic wind is",
    options: [
      "an upslope wind on a sunny afternoon.",
      "a warm, dry wind on the lee side of a mountain range.",
      "a sea breeze that has moved inland.",
      "a cold downslope wind, usually at night.",
    ],
    answer: 3,
    explain:
      "Katabatic winds are cold, dense air flowing downslope, usually at night, and they can be strong out of mountain valleys and off ice fields. Anabatic winds are upslope winds caused by daytime heating. A warm, dry lee wind is a chinook (föhn).",
    reference: "Meteorology theory: katabatic and anabatic winds",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Altocumulus standing lenticular (ACSL) cloud near mountains indicates",
    options: [
      "mountain waves, with possible severe turbulence and downdrafts.",
      "a stable layer with smooth air, ideal for low-level flying in the lee.",
      "an approaching warm front, roughly 24 hours away from the area.",
      "freezing drizzle falling in the valleys below the cloud.",
    ],
    answer: 0,
    explain:
      "Lens-shaped standing clouds sit on the crests of mountain waves when strong winds blow across a ridge into a stable layer. Rotor cloud may form below them, and turbulence and downdrafts in the lee can exceed the aircraft's climb capability.",
    reference: "Meteorology theory: clouds and orographic turbulence",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "Mechanical turbulence is caused by",
    options: [
      "surface heating creating thermals over dark ground on a sunny day.",
      "wind flowing over and around obstacles such as trees and hills.",
      "the difference in temperature and density across a frontal surface.",
      "a jet stream core in the upper troposphere above the aircraft.",
    ],
    answer: 1,
    explain:
      "Mechanical turbulence comes from friction as wind flows over rough terrain and obstacles. It gets worse with stronger winds and rougher terrain, and is strongest on the lee side. Thermals cause convective turbulence.",
    reference: "Meteorology theory: turbulence",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Low-level wind shear is most likely",
    options: [
      "in a stable air mass with light winds at all levels below 10 000 ft.",
      "over open water on a calm, clear day with no fronts nearby.",
      "near thunderstorms, across fronts, and atop low-level inversions.",
      "only at high altitude near the jet stream, not near the surface.",
    ],
    answer: 2,
    explain:
      "Wind shear is a sudden change in wind speed or direction over a short distance. Common low-level causes are thunderstorm outflows and microbursts, frontal passages, low-level inversions with strong winds above, and wind over terrain or buildings.",
    reference: "Meteorology theory: wind shear",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Continental arctic air in winter is typically",
    options: [
      "cold, dry and stable, with good visibility.",
      "warm, moist and unstable.",
      "cold, moist and unstable, with frequent thunderstorms.",
      "warm and dry, with widespread haze.",
    ],
    answer: 0,
    explain:
      "Air masses take on the properties of their source region. Continental arctic air forms over frozen land and ice: very cold, dry and stable, usually with clear skies and good visibility, apart from ice fog or haze near settlements. Maritime tropical air is warm and moist.",
    reference: "Meteorology theory: air masses affecting North America",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Weather typical of a cold front is",
    options: [
      "a wide band of layered cloud with steady precipitation well ahead of the front, and backing winds.",
      "a narrow band of cumuliform cloud and showers, then a veering wind and rising pressure.",
      "low stratus and drizzle lasting for several days after the front has passed the station.",
      "clear skies with a gradual drop in pressure and a slowly backing wind as the front nears.",
    ],
    answer: 1,
    explain:
      "A cold front has a steep slope, so its weather is concentrated in a narrow band: cumuliform cloud, showers or thunderstorms, gusts and turbulence. After it passes, the wind veers, pressure rises, temperature and dewpoint fall, and visibility improves. The wide band of layered cloud describes a warm front.",
    reference: "Meteorology theory: cold front weather",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "In winter, a warm front is a particular hazard to VFR pilots because",
    options: [
      "its cloud and precipitation sit in a narrow band only a few miles wide, giving no warning.",
      "it always brings clear skies and excellent visibility, which tempts pilots to continue.",
      "freezing rain may fall ahead of it, under ceilings that lower over a wide area.",
      "it only ever produces thunderstorms, which are easy to see and fly around in daylight.",
    ],
    answer: 2,
    explain:
      "A warm front's shallow slope spreads layered cloud and precipitation hundreds of miles ahead of the surface front, with ceilings lowering as it approaches. In winter, rain falling from the warm air aloft into the cold air below can become freezing rain or ice pellets.",
    reference: "Meteorology theory: warm front weather",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "Encountering freezing rain in flight tells the pilot that",
    options: [
      "the freezing level is at the surface and every level above is colder.",
      "the aircraft is in the cold air behind a cold front.",
      "the icing will stop as soon as the aircraft descends.",
      "there is a layer of air warmer than 0°C above the aircraft.",
    ],
    answer: 3,
    explain:
      "Freezing rain forms when rain falls from an above-freezing layer into a sub-zero layer below, where it becomes supercooled. Clear ice can build very fast. The warmer air is above, which is why the usual escape is to climb into the warm layer (if possible) or turn back, rather than descending deeper into the cold air.",
    reference: "Meteorology theory: aircraft icing, freezing rain",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "Clear ice is most likely to form when the aircraft flies through",
    options: [
      "large supercooled drops, such as freezing rain or cumuliform cloud.",
      "small supercooled droplets, such as those in layered stratiform cloud.",
      "dry snow at temperatures colder than −20°C, in any cloud type.",
      "ice crystals in thin cirrus cloud at high altitude.",
    ],
    answer: 0,
    explain:
      "Large supercooled drops freeze slowly, flow back over the surface and form clear (glaze) ice, which is heavy, hard and hard to remove. Small droplets freeze on impact, trapping air and forming rough, opaque rime ice. Dry snow and ice crystals usually do not stick.",
    reference: "Meteorology theory: types of airframe ice",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "After a clear, cold night, an aircraft parked outside is covered in a thin layer of frost. The pilot should",
    options: [
      "take off normally, since frost is too thin to affect lift.",
      "remove all frost from the critical surfaces before takeoff.",
      "use a longer takeoff run and a higher rotation speed to compensate.",
      "take off, since the frost will sublimate in the climb.",
    ],
    answer: 1,
    explain:
      "Hoar frost forms when water vapour deposits directly as ice on surfaces colder than 0°C. Even a thin layer roughens the wing enough to raise stall speed and reduce lift significantly. The clean aircraft concept requires critical surfaces to be free of frost, ice and snow before takeoff.",
    reference: "Meteorology theory: hoar frost; CAR 602.11",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "The three ingredients required for a thunderstorm are",
    options: [
      "high pressure, light winds and a strong low-level temperature inversion.",
      "stable air, an approaching warm front and widespread fog.",
      "moisture, an unstable lapse rate, and a lifting process.",
      "strong upper winds, very dry air and a cold surface below.",
    ],
    answer: 2,
    explain:
      "A thunderstorm needs moisture, instability, and something to start the air rising (surface heating, terrain, a front or convergence). Remove any one of the three and thunderstorms are unlikely.",
    reference: "Meteorology theory: thunderstorm requirements",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "The mature stage of a thunderstorm begins when",
    options: [
      "precipitation starts to fall from the base, with up- and downdrafts both present.",
      "the cloud first grows into a towering cumulus with nothing but updrafts.",
      "the anvil spreads out and downdrafts take over the entire cell.",
      "the lightning stops and the cloud starts to collapse and rain itself out.",
    ],
    answer: 0,
    explain:
      "In the cumulus stage there are only updrafts. The mature stage starts when precipitation begins falling out of the base, dragging air down. This is the most violent stage, with strong updrafts and downdrafts side by side. In the dissipating stage, downdrafts dominate.",
    reference: "Meteorology theory: thunderstorm life cycle",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "An aircraft on approach flies into a microburst. The typical sequence of effects is",
    options: [
      "a steady tailwind throughout the encounter, followed by a sudden updraft.",
      "a strong crosswind from the right, then from the left, with no airspeed change.",
      "smooth air in the centre of the microburst, with turbulence only at its edges.",
      "a headwind and airspeed gain, then a downdraft, then a tailwind and airspeed loss.",
    ],
    answer: 3,
    explain:
      "Entering a microburst, the outflow first gives a headwind (airspeed and performance increase, tempting the pilot to reduce power), then a strong downdraft in the core, then a tailwind with a sharp loss of airspeed. Close to the ground this can exceed a light aircraft's climb performance.",
    reference: "Meteorology theory: thunderstorm hazards, microbursts",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "Given this METAR: METAR CYOW 041500Z 27015G25KT 3SM -SN BKN012 OVC030 M05/M07 A2992. The ceiling is",
    options: [
      "3 000 ft AGL.",
      "1 200 ft AGL.",
      "1 200 ft ASL.",
      "There is no ceiling, since BKN is not a ceiling layer.",
    ],
    answer: 1,
    explain:
      "The ceiling is the lowest layer reported as broken (BKN) or overcast (OVC), or the vertical visibility (VV). Here it is BKN012, which is 1 200 ft. METAR cloud heights are in hundreds of feet above ground level.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "In the same METAR (27015G25KT … M05/M07 A2992), the wind and temperature are",
    options: [
      "from 270° magnetic at 15 kt, gusting 25 kt; temperature 5°C, dewpoint 7°C.",
      "from 270° true at 15 kt, gusting 25 kt; temperature −5°C, dewpoint −7°C.",
      "toward 270° true at 15 kt with gusts to 25 kt; temperature −7°C, dewpoint −5°C.",
      "from 270° true at 25 kt, gusting 15 kt; temperature 5°C, dewpoint 7°C.",
    ],
    answer: 1,
    explain:
      "METAR wind direction is the direction the wind blows from, in degrees true, so 27015G25KT is from 270°T at 15 kt gusting 25 kt. 'M' means minus, so M05/M07 is −5°C temperature and −7°C dewpoint. ATIS and tower winds are given in degrees magnetic in the southern domestic airspace.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "A TAF is intended to describe weather conditions",
    options: [
      "within 5 NM of the centre of the runway complex.",
      "within 25 NM of the aerodrome.",
      "along the main approach and departure routes only.",
      "over the entire GFA region that includes the aerodrome.",
    ],
    answer: 0,
    explain:
      "A TAF is the forecaster's best judgment of conditions within about 5 NM of the centre of the runway complex, depending on local terrain. TAFs are generally issued every 6 hours, with validity periods up to 30 hours. Area weather is covered by the GFA.",
    reference: "TC AIM MET 3.1, Table 3.1; MET 1.3.3",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "In a TAF, the change group TEMPO 0412/0415 1SM BR means that",
    options: [
      "visibility will drop to 1 SM in mist and stay there, starting at 1200Z on the 4th.",
      "there is a 30% chance of 1 SM in mist at some time between 1200Z and 1500Z.",
      "from 1200Z to 1500Z on the 4th, brief drops to 1 SM in mist, each under an hour.",
      "visibility will change gradually to 1 SM in mist between 1200Z and 1500Z and remain so.",
    ],
    answer: 2,
    explain:
      "TEMPO is a temporary fluctuation: each occurrence lasts less than one hour and, together, they cover less than half of the stated period. A lasting change uses FM or BECMG, and PROB30/PROB40 expresses probability. 0412/0415 means the 4th day, 1200Z to 1500Z.",
    reference: "TC AIM MET 7.3 (TEMPO, BECMG, PROB)",
  },
  {
    id: 36,
    system: SYSTEM,
    q: "In a TAF, PROB30 2817/2821 TSRA means",
    options: [
      "thunderstorms with rain will occur for 30 minutes between 1700Z and 2100Z on the 28th.",
      "thunderstorms with rain are certain from 1700Z, ending by 2100Z on the 28th.",
      "thunderstorms with rain are expected within 30 NM of the aerodrome on the 28th.",
      "a 30% probability of thunderstorms with rain from 1700Z to 2100Z on the 28th.",
    ],
    answer: 3,
    explain:
      "PROB30 or PROB40 indicates a 30% or 40% probability of the stated conditions in the time window. PROB is reserved for aviation hazards such as thunderstorms, freezing precipitation, low-level wind shear and important ceiling or visibility thresholds. At 50% or more the forecaster uses FM, BECMG or TEMPO instead.",
    reference: "TC AIM MET 7.3 (PROB group)",
  },
  {
    id: 37,
    system: SYSTEM,
    q: "Graphic area forecast (GFA) charts are",
    options: [
      "issued once a day, valid for 24 hours, and covering all altitudes up to FL 600.",
      "issued four times daily, each valid 12 hours plus a 12-hour IFR outlook.",
      "issued every hour, and showing only observed weather at the reporting stations.",
      "issued only when a SIGMET is in effect somewhere within the forecast region.",
    ],
    answer: 1,
    explain:
      "GFAs are prepared four times daily for seven regions. Each covers 12 hours (snapshots at the start, middle and end) plus a 12-hour IFR outlook, and they depict weather at or below 24 000 ft. A SIGMET or AIRMET automatically amends the current GFA.",
    reference: "TC AIM MET 1.3.6; MET 3.1, Table 3.1",
  },
  {
    id: 38,
    system: SYSTEM,
    q: "Unless otherwise stated, heights on GFA charts are given",
    options: [
      "in feet above ground level, as in METARs and TAFs.",
      "as flight levels at all altitudes, based on 29.92 in Hg.",
      "in hundreds of feet above sea level.",
      "in metres above sea level, rounded to the nearest 100 m.",
    ],
    answer: 2,
    explain:
      "GFA heights are in hundreds of feet ASL, because terrain varies too much over the large forecast area to use AGL. Where a height is AGL (for example, ceilings in a remark), the chart says so explicitly. This differs from METARs and TAFs, which give cloud heights AGL.",
    reference: "TC AIM MET 4",
  },
  {
    id: 39,
    system: SYSTEM,
    q: "Upper wind and temperature forecasts (FB) give the wind",
    options: [
      "in degrees magnetic and knots, with temperatures for every level including 3 000 ft.",
      "in degrees true and knots, but no temperature for the 3 000 ft level.",
      "in degrees true and km/h, with temperatures in degrees Fahrenheit.",
      "in degrees magnetic and knots, with no temperatures below 18 000 ft.",
    ],
    answer: 1,
    explain:
      "FB winds are in degrees true (to the nearest 10°) and knots, with temperatures in °C. No temperature is forecast for 3 000 ft, and the 3 000 ft level is omitted entirely when the station elevation is above 1 500 ft. Remember to convert to magnetic before using the wind in heading calculations on magnetic tracks.",
    reference: "TC AIM MET 9.2",
  },
  {
    id: 40,
    system: SYSTEM,
    q: "An FB forecast shows '2415-05' for the 6 000 ft level. This means",
    options: [
      "wind 240° true at 15 kt, temperature −5°C.",
      "wind 150° true at 24 kt, temperature −5°C.",
      "wind 240° magnetic at 15 kt, temperature +5°C.",
      "wind 024° true at 15 kt, temperature −5°C.",
    ],
    answer: 0,
    explain:
      "The first two digits are the direction in tens of degrees true (24 = 240°), the next two are speed in knots (15), and the last group is temperature in °C (−05). Wind speeds of 100 kt or more use an encoding where 50 is added to the direction digits, which this example does not need.",
    reference: "TC AIM MET 9.2",
  },
  {
    id: 41,
    system: SYSTEM,
    q: "The validity period of an AIRMET is",
    options: [
      "12 hours, matching the GFA period.",
      "1 hour, with an automatic reissue each hour.",
      "24 hours from the time of issue.",
      "4 hours.",
    ],
    answer: 3,
    explain:
      "An AIRMET is valid for 4 hours and may be issued up to 4 hours before the start of its validity period. It warns of weather that is significant mainly to lower-level and light aircraft and was not already in the GFA. Once issued, it automatically amends the relevant GFA.",
    reference: "TC AIM MET 5.6",
  },
  {
    id: 42,
    system: SYSTEM,
    q: "The abbreviation AUTO in a METAR indicates that",
    options: [
      "the report comes from an automated station without a human observer.",
      "the report is automatically corrected and replaces an earlier report.",
      "the aerodrome has aircraft radio control of lighting (ARCAL).",
      "the forecaster expects the conditions to change automatically within the hour.",
    ],
    answer: 0,
    explain:
      "METAR AUTO (and SPECI AUTO) come from automated stations (AWOS or similar) with no human observer. Automated sensors have limits, for example with cloud above the sensor's range, some precipitation types, or conditions away from the sensor site. A corrected report is marked CCA.",
    reference: "TC AIM MET 1.2.2",
  },
  {
    id: 43,
    system: SYSTEM,
    q: "A SPECI is",
    options: [
      "a routine observation, taken and issued every hour on the hour at all stations.",
      "a forecast issued in TAF format for aerodromes that do not have a TAF.",
      "a special observation issued when weather changes significantly.",
      "a report from a pilot of icing, turbulence or cloud tops encountered en route.",
    ],
    answer: 2,
    explain:
      "SPECIs are issued whenever weather conditions cross specified thresholds (ceiling, visibility, significant weather, wind) between routine hourly METARs. A pilot report is a PIREP, and aerodromes with limited observations may get an aerodrome advisory forecast instead of a TAF.",
    reference: "TC AIM MET 1.2.2",
  },
  {
    id: 44,
    system: SYSTEM,
    q: "Pilot reports (PIREPs) are valuable to other pilots and forecasters mainly because they",
    options: [
      "replace METARs at aerodromes that have no weather observer or automated station.",
      "report conditions aloft, such as tops, icing and turbulence, that ground stations miss.",
      "are the only official source of upper wind information for flight planning in Canada.",
      "must be filed by every pilot after any flight longer than 25 NM in Canadian airspace.",
    ],
    answer: 1,
    explain:
      "PIREPs report what is really happening aloft: cloud bases and tops, icing, turbulence, wind shear and visibility. Ground stations and forecasts cannot observe this directly. Pilots are encouraged to report whenever they meet significant or unforecast weather.",
    reference: "TC AIM MET 2.1",
  },
  {
    id: 45,
    system: SYSTEM,
    q: "For a VFR preflight weather and NOTAM briefing, a pilot can use",
    options: [
      "only the ATIS of the departure aerodrome, since it covers conditions along the whole route.",
      "the airport tower frequency, which provides full route weather briefings on request.",
      "the GFA alone, because it already includes all the NOTAMs and TAFs for the route.",
      "NAV CANADA's CFPS website, or a briefing from a Flight Information Centre (FIC).",
    ],
    answer: 3,
    explain:
      "NAV CANADA's CFPS website gives METARs, TAFs, GFAs, FBs, PIREPs, SIGMETs, AIRMETs and NOTAMs, and an FIC gives a briefing by phone. ATIS only covers its own aerodrome, and the GFA does not include NOTAMs or TAFs.",
    reference: "TC AIM MET 1; TP 12880 Meteorology: services available to pilots",
  },
  {
    id: 46,
    system: SYSTEM,
    q: "A METAR reports visibility 1/2 SM in an obscuration of suspended water droplets. The weather group used is",
    options: [
      "BR (mist).",
      "FG (fog).",
      "HZ (haze).",
      "None of the above.",
    ],
    answer: 1,
    explain:
      "Suspended water droplets reducing visibility below 5/8 SM are reported as FG (fog). At 5/8 SM or more the same droplets are reported as BR (mist). HZ is haze, made of dry particles, not water droplets.",
    reference: "TC AIM MET 8.2 (weather group table)",
  },
  {
    id: 47,
    system: SYSTEM,
    q: "Which of the following is typical of stable air?",
    options: [
      "Cumuliform cloud with showery precipitation.",
      "Layered cloud, haze and poor visibility.",
      "Good visibility and turbulence below cloud.",
      "All of the above.",
    ],
    answer: 1,
    explain:
      "Stable air gives layered (stratiform) cloud, steady precipitation, trapped haze and smoke, and smooth air. Cumuliform cloud, showers, good visibility and turbulence belong to unstable air, so 'All of the above' cannot be right here.",
    reference: "Meteorology theory: characteristics of stable and unstable air",
  },
];
