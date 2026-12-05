import type { Question } from "../../../types";

const SYSTEM = "Meteorology";

// Canada TC PPL -- Meteorology batch 9: GFA issue and use, AIRMET validity,
// METAR prevailing visibility and weather codes, Coriolis and gradient
// wind, the atmosphere, frost and deposition, winter weather.
// Original questions; facts from the TC AIM MET 4, 5, 8 and standard theory.

export const CANADA_TC_PPL_METEOROLOGY_9_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "The GFA issued at about 1130Z has its first charts valid at",
    options: ["1130Z.", "1200Z.", "1800Z.", "0000Z."],
    answer: 1,
    explain:
      "GFAs are issued about 30 minutes before their period starts: around 2330, 0530, 1130 and 1730Z, valid at 0000, 0600, 1200 and 1800Z respectively.",
    reference: "TC AIM MET 4.3",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "In a pilot report, turbulence described as 'intermittent' occurs",
    options: [
      "less than 1/3 of the time.",
      "1/3 to 2/3 of the time.",
      "more than 2/3 of the time.",
      "only in cloud.",
    ],
    answer: 1,
    explain:
      "Occasional: less than 1/3 of the time. Intermittent: 1/3 to 2/3. Continuous: more than 2/3. Report the location, time (UTC), intensity, altitude, whether in or near cloud, and the aircraft type.",
    reference: "TC AIM MET 2.2.2",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "On a GFA, a front is labelled as moving at 10 kt. Over six hours it will move about",
    options: ["10 NM.", "30 NM.", "60 NM.", "120 NM."],
    answer: 2,
    explain:
      "Each 5 kt of motion is about 30 NM in six hours, so 10 kt ≈ 60 NM. Use this to estimate the position of features between chart times, then check the latest observations.",
    reference: "TC AIM MET 4.5",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "'Light chop' in a turbulence report describes",
    options: [
      "large, abrupt changes in altitude.",
      "slight, rapid, somewhat rhythmic bumpiness without noticeable changes in altitude or attitude.",
      "the aircraft being momentarily out of control.",
      "turbulence only in thunderstorms.",
    ],
    answer: 1,
    explain:
      "Chop is rhythmic bumpiness without real changes in altitude or attitude. Light turbulence, by contrast, causes slight, erratic changes in altitude or attitude. Both come in light and moderate grades.",
    reference: "TC AIM MET 2.2.2",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "An AIRMET (rather than a SIGMET) would be issued for",
    options: [
      "severe icing.",
      "moderate icing outside convective cloud.",
      "a volcanic ash cloud.",
      "a line of severe thunderstorms.",
    ],
    answer: 1,
    explain:
      "AIRMETs cover less severe hazards not already in the GFA, such as moderate icing or moderate turbulence (outside convective cloud). Severe icing, severe turbulence, volcanic ash and severe thunderstorm lines are SIGMET phenomena.",
    reference: "TC AIM MET 5.5",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "In a Canadian METAR, the prevailing visibility is reported",
    options: [
      "in nautical miles, up to a maximum of 10.",
      "in statute miles, with no maximum.",
      "in metres, rounded to the nearest 100.",
      "only when it is below 3 SM, otherwise omitted.",
    ],
    answer: 1,
    explain:
      "Prevailing visibility is in statute miles and fractions, with no maximum value. Sector visibilities that are half the prevailing value or less are added as remarks.",
    reference: "TC AIM MET 8.3",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "In a METAR, '+FC' reports",
    options: [
      "heavy freezing rain at the station.",
      "a funnel cloud seen from the station.",
      "a tornado or waterspout.",
      "fog.",
    ],
    answer: 2,
    explain:
      "FC alone is a funnel cloud; +FC means a tornado or waterspout. Freezing rain is FZRA and fog is FG.",
    reference: "TC AIM MET 8.3 (Table 8.1)",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "In a Canadian METAR, smoke (FU) or haze (HZ) is reported only when the visibility is",
    options: [
      "6 SM or less.",
      "less than 5/8 SM.",
      "less than 3 SM.",
      "zero.",
    ],
    answer: 0,
    explain:
      "Obscurations such as smoke, haze, dust and ice crystals are reported when they reduce visibility to 6 SM or less. Fog (FG) needs visibility below 5/8 SM; above that it's mist (BR).",
    reference: "TC AIM MET 8.3 (Table 8.1)",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "The Coriolis effect",
    options: [
      "stops wind.",
      "is strongest at the equator and zero at the poles.",
      "deflects air to the right (northern hemisphere).",
      "only affects winds within the friction layer.",
    ],
    answer: 2,
    explain:
      "The Earth's rotation deflects moving air to the right in the northern hemisphere (to the left in the southern). It's zero at the equator and strongest at the poles. That's why winds blow along the isobars aloft instead of straight across them.",
    reference: "TP 12880 Meteorology: wind",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "Above the friction layer (roughly 2 000–3 000 ft AGL), the wind tends to blow",
    options: [
      "parallel to the isobars.",
      "straight across the isobars toward low pressure.",
      "straight across the isobars toward high pressure.",
      "None of the above; wind ignores isobars.",
    ],
    answer: 0,
    explain:
      "Aloft, the pressure-gradient force and the Coriolis effect balance, so the wind blows roughly parallel to the isobars (the geostrophic or gradient wind). Near the surface, friction slows it, Coriolis weakens, and it blows across the isobars toward low pressure.",
    reference: "TP 12880 Meteorology: wind",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "In the northern hemisphere, the wind circulates around a low pressure area",
    options: [
      "clockwise.",
      "counter-clockwise, inward.",
      "clockwise and inward toward the centre.",
      "counter-clockwise and outward from the centre.",
    ],
    answer: 1,
    explain:
      "Around a low the flow is counter-clockwise, spiralling inward at the surface (rising air in the centre gives cloud and precipitation). Around a high it's clockwise and outward (sinking, drier air).",
    reference: "TP 12880 Meteorology: pressure systems",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "The two most abundant gases in the atmosphere are",
    options: [
      "oxygen (78%) and nitrogen (21%).",
      "nitrogen (78%) and oxygen (21%).",
      "nitrogen (78%) and water vapour (21%).",
      "oxygen (50%) and carbon dioxide (50%).",
    ],
    answer: 1,
    explain:
      "Dry air is about 78% nitrogen and 21% oxygen, with argon, carbon dioxide and traces of other gases. Water vapour varies from almost none to about 4% and drives nearly all weather.",
    reference: "TP 12880 Meteorology: the atmosphere",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "High-level turbulence, normally above 15 000 ft ASL and not associated with cumuliform cloud, should be reported as",
    options: [
      "mountain wave.",
      "CAT, preceded by the intensity.",
      "convective turbulence.",
      "wind shear.",
    ],
    answer: 1,
    explain:
      "The TC AIM asks pilots to report it as clear air turbulence (CAT) with the intensity or chop type, for example 'moderate CAT'.",
    reference: "TC AIM MET 2.2.2",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Frost forms on an aircraft parked overnight when",
    options: [
      "rain falls onto a surface that is below freezing.",
      "vapour deposits on a sub-zero surface.",
      "it rains.",
      "snow on the wings melts and then refreezes.",
    ],
    answer: 1,
    explain:
      "On a clear night, the aircraft skin radiates heat and can drop below 0°C even when the air is slightly warmer. Water vapour then deposits directly as ice crystals. Frost must be removed before flight.",
    reference: "TP 12880 Meteorology: moisture, change of state",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "The change of state directly from water vapour to ice is called",
    options: ["condensation.", "deposition.", "evaporation.", "melting."],
    answer: 1,
    explain:
      "Vapour → ice is deposition (often loosely called sublimation in older texts); ice → vapour is sublimation. Condensation is vapour → liquid. Each change toward a more ordered state releases latent heat.",
    reference: "TP 12880 Meteorology: moisture, change of state",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Freezing fog (FZFG) is fog made of",
    options: [
      "ice crystals suspended in very cold air.",
      "snow grains, which are small and flat.",
      "supercooled droplets.",
      "smoke particles mixed with water droplets.",
    ],
    answer: 2,
    explain:
      "Freezing fog is supercooled droplets below 0°C. It can coat a taxiing or parked aircraft with rime. Ice fog, made of ice crystals, forms at much lower temperatures.",
    reference: "TP 12880 Meteorology: fog; TC AIM MET 8.3",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Blowing snow (BLSN) is reported when snow is",
    options: [
      "falling heavily from cloud, reducing visibility.",
      "raised by wind to 6 ft or more.",
      "falling.",
      "melting on contact with the ground surface.",
    ],
    answer: 1,
    explain:
      "BLSN means snow raised by the wind to 6 ft or more, which can reduce visibility sharply even under a clear sky. Snow moved along the surface below that height is drifting snow (DRSN).",
    reference: "TC AIM MET 8.3 (Table 8.1)",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "In winter in northern Canada, a strong surface-based temperature inversion often means",
    options: [
      "the air near the ground is warmer than the air above it.",
      "it can be much warmer aloft.",
      "thunderstorms will develop later in the day.",
      "the air near the ground is very unstable.",
    ],
    answer: 1,
    explain:
      "Long nights and snow cover chill the surface air, so temperatures can rise many degrees in the first few thousand feet. The air is very stable, trapping ice fog and smoke near the ground, and there can be wind shear at the top of the inversion.",
    reference: "TP 12880 Meteorology: temperature inversions",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Pressure tendency (rising or falling) reported over the last few hours is useful because a steadily falling pressure usually means",
    options: [
      "a high is building, so expect improving weather.",
      "approaching weather.",
      "a faulty altimeter.",
      "the surface temperature is rising quickly.",
    ],
    answer: 1,
    explain:
      "Falling pressure usually signals an approaching low or front and worsening weather; rising pressure suggests a high building in. It also means the altimeter setting is changing, so update it.",
    reference: "TP 12880 Meteorology: pressure",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "A pilot reports moderate turbulence. In moderate turbulence,",
    options: [
      "slight, erratic changes, barely noticed by occupants.",
      "definite strain against belts.",
      "no strain.",
      "the aircraft is tossed violently and may be damaged.",
    ],
    answer: 1,
    explain:
      "Light: slight changes, slight strain against belts. Moderate: definite strain against belts, objects dislodged, walking is difficult, but the aircraft stays in positive control. Severe: large abrupt changes, possibly momentarily out of control. Extreme: violent, practically impossible to control, damage possible.",
    reference: "TC AIM MET 2.2.2",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A pilot flying on a hot summer afternoon over a mix of ploughed fields and lakes should expect",
    options: [
      "smooth air everywhere at low altitude in the afternoon.",
      "thermal turbulence.",
      "fog forming over the warmest fields by mid-afternoon.",
      "freezing drizzle falling from fair-weather cumulus.",
    ],
    answer: 1,
    explain:
      "Dark, dry ground heats quickly and sends up thermals; water stays cooler, so air sinks over lakes. The result is convective turbulence at low level, often with fair-weather cumulus above. Flying above the cumulus tops usually gives smoother air.",
    reference: "TP 12880 Meteorology: convective turbulence",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "Since ground-based wind shear detection equipment is not installed at Canadian aerodromes, wind shear near an airport is normally known from",
    options: [
      "the ATIS wind alone.",
      "pilot reports (PIREPs).",
      "the TAF only.",
      "NOTAMs.",
    ],
    answer: 1,
    explain:
      "Wind shear usually can only be deduced from PIREPs, so report any you meet, with the location, altitude and airspeed change.",
    reference: "TC AIM MET 2.3",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "A pilot meets conditions significantly different from the forecast. The TC AIM encourages the pilot to",
    options: [
      "say nothing.",
      "file a PIREP.",
      "report them in the journey log only.",
      "None of the above; forecasts are not changed by pilot reports.",
    ],
    answer: 1,
    explain:
      "PIREPs fill the gaps between stations and are shared quickly with other ATS units and the weather centres. Reports of hazards such as icing, turbulence or squall lines can even trigger a SIGMET.",
    reference: "TC AIM MET 2.1",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "In a METAR, the code 'TS' means",
    options: [
      "thunder heard or lightning seen at or near the station.",
      "a tropical storm.",
      "towering cumulus.",
      "All of the above.",
    ],
    answer: 0,
    explain:
      "TS reports a thunderstorm at or near the station, even without precipitation (TSRA adds rain). Towering cumulus is TCU, reported with the cloud layer.",
    reference: "TC AIM MET 8.3 (Table 8.1)",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "A microburst is",
    options: [
      "a breeze.",
      "an intense, short-lived downdraft.",
      "a light breeze that blows near water in the evening.",
      "a type of shallow fog that forms near the surface.",
    ],
    answer: 1,
    explain:
      "A microburst is a concentrated downdraft, usually less than 4 km across and lasting a few minutes, from convective cloud. On approach it gives first a headwind gain, then a strong downdraft and tailwind that can exceed a light aircraft's climb performance.",
    reference: "TP 12880 Meteorology: wind shear",
  },
];
