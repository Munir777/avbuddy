import type { Question } from "../../../types";

// Canada TC PPL -- Meteorology, batch 6.
const SYSTEM = "Meteorology";

export const CANADA_TC_PPL_METEOROLOGY_6_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "As a cold front passes a station, the wind usually",
    options: [
      "backs and decreases.",
      "veers, often with gusts.",
      "becomes calm for several hours.",
      "stays the same.",
    ],
    answer: 1,
    explain:
      "In the northern hemisphere the wind veers (turns clockwise) as a front passes, typically from south-west to north-west with a cold front, often with strong gusts. Pressure starts rising and temperature and dewpoint fall.",
    reference: "Meteorology theory: cold front weather",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "As a warm front approaches, the station pressure usually",
    options: [
      "falls steadily.",
      "rises sharply.",
      "stays constant.",
      "jumps up and down rapidly.",
    ],
    answer: 0,
    explain:
      "Pressure falls steadily ahead of a warm front, while the cloud thickens and lowers from cirrus to nimbostratus. After it passes, the pressure fall eases and temperatures rise.",
    reference: "Meteorology theory: warm front weather",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Behind a cold front, the dewpoint typically",
    options: [
      "rises sharply.",
      "stays the same.",
      "falls, as drier air arrives.",
      "becomes equal to the temperature.",
    ],
    answer: 2,
    explain:
      "The colder air behind a cold front is usually drier, so dewpoint falls along with temperature, and visibility typically improves (except in showers).",
    reference: "Meteorology theory: cold front weather",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "A frontal inversion exists because",
    options: [
      "the ground is cooler than the air above it.",
      "warm air overlies cold air at the front.",
      "air is sinking under a high-pressure area.",
      "the sun heats the upper atmosphere by day.",
    ],
    answer: 1,
    explain:
      "Across a sloping frontal surface, warmer air lies above colder air, so temperature increases with height through the frontal zone. That is the setup for freezing rain when the warm air is above 0°C and the cold air below.",
    reference: "Meteorology theory: fronts, structure; inversions",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Cold fronts generally move",
    options: [
      "more slowly than warm fronts do.",
      "only at night, when the air is stable.",
      "at the same speed as warm fronts.",
      "faster than warm fronts.",
    ],
    answer: 3,
    explain:
      "Cold fronts usually move faster than warm fronts, eventually catching up and lifting the warm air aloft to form an occluded front.",
    reference: "Meteorology theory: fronts, formation",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A ridge of high pressure is",
    options: [
      "an elongated area of high pressure.",
      "a long line of thunderstorms.",
      "a low-pressure area between two highs.",
      "a mountain range seen on a weather map.",
    ],
    answer: 0,
    explain:
      "A ridge is an elongated extension of a high, usually with subsiding air and generally fair weather. A trough is the low-pressure equivalent, often with cloud and precipitation.",
    reference: "Meteorology theory: pressure systems",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "Under a mountain wave, the most dangerous turbulence is often found",
    options: [
      "far above the wave crests.",
      "on the windward side at the base of the slope.",
      "in the rotor zone below the crests, downwind.",
      "only inside the lenticular clouds.",
    ],
    answer: 2,
    explain:
      "Rotors form below the wave crests downwind of the ridge, sometimes marked by ragged rotor cloud, and can contain severe turbulence close to the ground. Lenticular clouds mark the wave crests above.",
    reference: "Meteorology theory: orographic turbulence",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A chinook arch seen west of Calgary is",
    options: [
      "a clear band under a cloud deck, marking a chinook.",
      "a rainbow caused by rain over the mountains.",
      "a line of thunderstorms along the foothills.",
      "fog lifting off the foothills in the morning.",
    ],
    answer: 0,
    explain:
      "The chinook arch is a band of clear sky below a long cloud deck parallel to the Rockies, formed by descending air in the lee. It signals warm, gusty winds and mountain wave turbulence.",
    reference: "Meteorology theory: topographical effects on wind",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Icing in cumuliform cloud, compared with stratiform cloud, is usually",
    options: [
      "lighter, and spread over a much wider area.",
      "never found in cumuliform cloud at all.",
      "always rime ice, never clear ice.",
      "heavier, over a smaller area but a deep layer.",
    ],
    answer: 3,
    explain:
      "Cumuliform cloud has strong updrafts carrying large supercooled drops, so icing can be heavy (often clear ice) through a great depth, but over a smaller area. Stratiform cloud tends to give lighter, mostly rime icing over large horizontal areas in thinner layers.",
    reference: "Meteorology theory: aircraft icing",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "An FB forecast gives +02 at 3 000 ft (estimated from the surface), −04 at 6 000 ft and −10 at 9 000 ft. The freezing level is about",
    options: [
      "9 000 ft.",
      "6 000 ft.",
      "4 000 ft.",
      "1 000 ft.",
    ],
    answer: 2,
    explain:
      "The temperature falls 6°C between 3 000 and 6 000 ft (2°C per 1 000 ft). From +2°C it reaches 0°C about 1 000 ft above 3 000 ft, so the freezing level is around 4 000 ft. Visible moisture above that height means icing risk.",
    reference: "TC AIM MET 9.2; Meteorology theory: temperature variations with altitude",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Using the standard lapse rate, if the surface temperature at a sea-level aerodrome is +10°C, the temperature at 4 000 ft is about",
    options: [
      "+2°C.",
      "+6°C.",
      "−2°C.",
      "+10°C.",
    ],
    answer: 0,
    explain:
      "About 2°C per 1 000 ft: 4 000 ft × 2°C = 8°C cooler, so about +2°C. Actual lapse rates vary, which is why forecast temperatures (FB) are better for icing planning.",
    reference: "Meteorology theory: standard atmosphere, temperature with altitude",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "'+SN' in a METAR means",
    options: [
      "light snow.",
      "heavy snow.",
      "snow showers forecast.",
      "snow grains.",
    ],
    answer: 1,
    explain:
      "A plus sign means heavy, a minus sign means light, and no sign means moderate. Heavy snow can drop visibility to near zero. Snow grains are SG.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "'TCU' in a cloud group of a METAR indicates",
    options: [
      "thick cumulus fractus.",
      "a thunderstorm in progress.",
      "towering cumulus.",
      "total cloud cover.",
    ],
    answer: 2,
    explain:
      "TCU is towering cumulus: building convective cloud that may grow into cumulonimbus. It signals instability and moderate or greater turbulence near and in the cloud.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "On a calm, clear night, a ground-based (radiation) inversion forms because",
    options: [
      "warm air moves in aloft from the south.",
      "air sinks and warms under a high.",
      "the sun heats the ground strongly.",
      "the ground cools by radiation, chilling the air.",
    ],
    answer: 3,
    explain:
      "Overnight, the ground radiates heat away, cooling the air in contact with it, so temperature increases with height near the surface. This traps haze and fog, and can produce wind shear at the top of the inversion on takeoff.",
    reference: "Meteorology theory: inversions",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "Departing at dawn with a strong low-level inversion and much stronger winds just above it, a pilot should be ready for",
    options: [
      "smooth air all the way to cruising altitude.",
      "wind shear climbing through the inversion top.",
      "improved climb performance in the cold air.",
      "freezing rain falling from the inversion.",
    ],
    answer: 1,
    explain:
      "Calm air near the ground under an inversion with strong wind above can produce sudden wind shear as the aircraft climbs through the boundary, causing airspeed changes. Keep a speed margin.",
    reference: "Meteorology theory: wind shear",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "The cloud type most associated with hail is",
    options: [
      "cumulonimbus.",
      "nimbostratus.",
      "stratus.",
      "altostratus.",
    ],
    answer: 0,
    explain:
      "Hail grows inside the strong updrafts of cumulonimbus, cycling through supercooled water. It can be thrown out of the sides and top of the storm and fall from the anvil miles away.",
    reference: "Meteorology theory: thunderstorms, hazards",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Nimbostratus is most often associated with",
    options: [
      "the squall line ahead of a cold front.",
      "a warm front, with steady precipitation.",
      "a ridge of high pressure in summer.",
      "fair-weather afternoons in summer.",
    ],
    answer: 1,
    explain:
      "Nimbostratus forms as warm, moist air rises slowly up a warm-front surface, producing thick layer cloud and steady rain or snow over a wide area with low ceilings and poor visibility.",
    reference: "Meteorology theory: warm front weather; cloud types",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Low-level wind shear is especially hazardous on approach because",
    options: [
      "it only affects aircraft at cruising altitude.",
      "it always improves aircraft performance.",
      "airspeed loss near the ground leaves no margin.",
      "the ATIS always gives clear warning of it.",
    ],
    answer: 2,
    explain:
      "A sudden loss of headwind or a downdraft on approach drops the airspeed and increases the sink rate at a point where there is little height to recover. Add a speed margin in gusty or shear conditions and be ready to go around.",
    reference: "Meteorology theory: wind shear",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "An observation of 'FEW' clouds at 3 000 ft means",
    options: [
      "a ceiling at 3 000 ft AGL.",
      "no cloud at all.",
      "1–2 oktas; not a ceiling.",
      "a broken layer at 3 000 ft.",
    ],
    answer: 2,
    explain:
      "FEW is 1–2 oktas. Only BKN, OVC or VV count as a ceiling, so FEW030 is not a ceiling, even though cloud is present.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "A pilot hears on the ATIS that the 'RSC' (runway surface condition) reports dry snow on the runway. This information is used to",
    options: [
      "setting the altimeter before taxi.",
      "planning the cruising altitude.",
      "filing the flight plan correctly.",
      "judging braking and runway distances.",
    ],
    answer: 3,
    explain:
      "Runway surface condition reports (with friction measurements such as CRFI where available) tell pilots about contamination and braking. Use them with flight manual and TC AIM guidance to adjust takeoff and landing distances and crosswind limits.",
    reference: "TC AIM AIR 1.6",
  },
];
