import type { Question } from "../../../types";

// Canada TC PPL -- Meteorology, batch 4: METAR/TAF decoding drills and more.
// The reports below are invented for practice (no real station data);
// decoding rules follow the TC AIM MET section (October 2026 edition).
const SYSTEM = "Meteorology";

export const CANADA_TC_PPL_METEOROLOGY_4_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "METAR CYKZ 121700Z 31018G28KT 15SM BKN045 M02/M11 A3002 RMK SC6. The wind is",
    options: [
      "310° magnetic at 18 kt, gusting 28 kt.",
      "310° true at 18 kt, gusting 28 kt.",
      "130° true at 18 kt, gusting 28 kt.",
      "310° true at 28 kt, gusting 18 kt.",
    ],
    answer: 1,
    explain:
      "31018G28KT: from 310° true at 18 kt, with gusts to 28 kt. METAR winds are true; ATIS and tower winds are magnetic in the southern domestic airspace.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "In the same METAR (… 15SM BKN045 M02/M11 A3002 …), the ceiling is",
    options: [
      "4 500 ft AGL.",
      "450 ft AGL.",
      "4 500 ft ASL.",
      "none reported.",
    ],
    answer: 0,
    explain:
      "BKN045 is a broken layer at 4 500 ft AGL, the lowest BKN or OVC layer, so it is the ceiling. METAR cloud heights are in hundreds of feet above ground.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "In the same METAR (… M02/M11 A3002 …), the altimeter setting is",
    options: [
      "3002 hPa.",
      "30.02 in Hg.",
      "300.2 hPa.",
      "29.92 in Hg.",
    ],
    answer: 1,
    explain:
      "A3002 is the altimeter setting in inches of mercury: 30.02 in Hg. M02/M11 is the temperature (−2°C) and dewpoint (−11°C).",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "METAR CYQT 050600Z 00000KT 1/4SM FG VV002 08/08 A2985. Which statement is correct?",
    options: [
      "Calm, 1/4 SM in fog, sky obscured, vertical visibility 200 ft.",
      "Wind 000° at 0 kt, 4 SM in mist, cloud layer at 200 ft AGL.",
      "Calm, 1/4 SM in fog, scattered cloud at 2 000 ft AGL.",
      "Calm, 1/4 SM in smoke, cloud base at 20 000 ft AGL.",
    ],
    answer: 0,
    explain:
      "00000KT is calm, 1/4SM FG is a quarter mile in fog (fog is below 5/8 SM), and VV002 is an obscured sky with 200 ft vertical visibility, which is a ceiling. Temperature equals dewpoint, as you would expect in fog.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A METAR contains '-SHRA'. This means",
    options: [
      "heavy rain showers.",
      "light rain showers.",
      "light freezing rain.",
      "moderate showers of snow.",
    ],
    answer: 1,
    explain:
      "The minus sign means light, SH means showers, and RA means rain. A plus sign would mean heavy; no sign means moderate. Freezing rain is FZRA, and snow is SN.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A METAR contains 'FZDZ'. This means",
    options: [
      "freezing drizzle.",
      "frozen dust.",
      "freezing fog with drizzle forecast.",
      "frost on the runway.",
    ],
    answer: 0,
    explain:
      "FZDZ is freezing drizzle: supercooled drops that freeze on contact. It is a serious icing hazard and calls for the aircraft to be free of contamination before takeoff. Freezing fog is FZFG.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "A METAR contains 'TSRA' and 'CB' in the cloud group. This indicates",
    options: [
      "towering cumulus with drizzle",
      "a thunderstorm with rain, and CB cloud",
      "a tropical storm with cirrus overhead",
      "thick smoke, with the cloud base below it",
    ],
    answer: 1,
    explain:
      "TS is thunderstorm, RA is rain, and CB in a cloud group (for example BKN030CB) identifies cumulonimbus. Expect turbulence, wind shear, lightning and possibly hail.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "A METAR contains 'BLSN'. For a pilot, this means",
    options: [
      "light snow falling steadily from a layer of stratus.",
      "snow is forecast to begin later in the day.",
      "blowing snow, cutting visibility near the surface.",
      "snow fell earlier in the hour but has now stopped.",
    ],
    answer: 2,
    explain:
      "BLSN is blowing snow: snow raised by the wind to eye level or higher. It can reduce visibility dramatically close to the ground even when the sky above is clear, and can change quickly.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "TAF CYXU 121140Z 1212/1312 26012KT P6SM SCT030 TEMPO 1218/1222 5SM -SHRA BKN025 FM130000 VRB03KT P6SM SKC. What is forecast from 0000Z on the 13th?",
    options: [
      "Wind 260° at 12 kt, broken cloud at 2 500 ft.",
      "Light and variable wind, over 6 SM, sky clear.",
      "Light rain showers with 5 SM visibility.",
      "Variable wind at 30 kt with broken cloud.",
    ],
    answer: 1,
    explain:
      "FM130000 starts a new part from 0000Z on the 13th: VRB03KT (variable at 3 kt), P6SM (more than 6 SM) and SKC (sky clear). FM replaces everything before it.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "In the same TAF, between 1800Z and 2200Z on the 12th, the forecast is",
    options: [
      "a steady 5 SM in light rain showers for the whole period.",
      "clear skies and unlimited visibility throughout.",
      "a 30% chance of rain showers at some point in the period.",
      "SCT030 and P6SM, with brief spells of 5 SM in showers.",
    ],
    answer: 3,
    explain:
      "The base forecast (P6SM SCT030) applies, with TEMPO periods (each under an hour, together under half the window) of 5 SM in light rain showers with a broken layer at 2 500 ft.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "What is the validity period of the same TAF (1212/1312)?",
    options: [
      "1200Z to 1312Z on the same day.",
      "12 hours, from 1200Z.",
      "1200Z on the 12th to 1200Z on the 13th.",
      "From the 12th to the 13th of next month.",
    ],
    answer: 2,
    explain:
      "1212/1312 is DDHH/DDHH: from 1200Z on the 12th to 1200Z on the 13th, a 24-hour forecast. The issue time (121140Z) comes just before it.",
    reference: "TC AIM MET 7",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "In a TAF, 'NSW' after a change group means",
    options: [
      "no significant weather is expected.",
      "north-south winds along the coast.",
      "no snow warning has been issued.",
      "new station weather report to follow.",
    ],
    answer: 0,
    explain:
      "NSW (no significant weather) shows that the weather phenomena forecast earlier are expected to end. Cloud and visibility groups still give the conditions.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "In a TAF, 'BECMG 1214/1216 BKN010' means",
    options: [
      "a broken layer at 1 000 ft occurring briefly, 1400Z–1600Z.",
      "a 10% chance of a broken layer at 1 000 ft.",
      "a gradual change to BKN010 from 1400Z–1600Z, which then lasts.",
      "the forecast is not valid between 1400Z and 1600Z.",
    ],
    answer: 2,
    explain:
      "BECMG is a gradual, permanent change during the stated period, normally 1 to 2 hours (never more than 4). Afterward, BKN010 is the new condition. A brief change would be TEMPO.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "For VFR planning with a BECMG group that brings deteriorating conditions, the pilot should assume the worse conditions apply",
    options: [
      "only at the end of the change period.",
      "from the start of the change period.",
      "only once a SPECI confirms them.",
      "only to aircraft flying IFR.",
    ],
    answer: 1,
    explain:
      "The TC AIM advises that when conditions are deteriorating, the new conditions should be assumed from the start of the BECMG period; when improving, from the end. That gives the conservative answer either way.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A METAR reports '3/4SM'. The visibility is",
    options: [
      "between 3 and 4 SM.",
      "34 statute miles.",
      "4 statute miles.",
      "three-quarters of a SM.",
    ],
    answer: 3,
    explain:
      "3/4SM is three-quarters of a statute mile, well below the 3 SM needed for VFR in controlled airspace. A whole number with a fraction appears as, for example, 1 1/2SM.",
    reference: "TC AIM MET 8.2",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A METAR shows 'R06/2600FT/D'. This is",
    options: [
      "Runway 06 RVR 2 600 ft, decreasing.",
      "Runway 06 is 2 600 ft long, dry.",
      "a 2 600 ft ceiling over Runway 06.",
      "a 2 600 ft displaced threshold.",
    ],
    answer: 0,
    explain:
      "R06/2600FT/D is the runway visual range (RVR) for Runway 06: 2 600 ft, with a downward tendency (D). U would mean increasing, N no change. RVR is reported when it is low.",
    reference: "TC AIM MET 1; MET 8.2",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "An AWOS (METAR AUTO) report gives the sky condition as 'CLR'. This means",
    options: [
      "clear skies at all levels, confirmed by an observer.",
      "a cloud layer is present at 100 ft above the station.",
      "no cloud detected below the sensor's limit.",
      "the sky is clear of rain and drizzle only.",
    ],
    answer: 2,
    explain:
      "AWOS reports CLR when its sensor detects no cloud below its limit, normally 25 000 ft (some private AWOS only 10 000 ft). It cannot report cloud above that, and it cannot report cloud types. Unlike SKC from a human observer, CLR does not guarantee a cloudless sky.",
    reference: "TC AIM MET 8.3",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "An observation shows a temperature-dewpoint spread that has narrowed from 8°C to 1°C over the evening, with clear skies and light wind. The pilot should expect",
    options: [
      "increasing wind.",
      "a rising cloud base.",
      "possible fog overnight.",
      "thunderstorms by morning.",
    ],
    answer: 2,
    explain:
      "A narrowing spread under clear skies and light wind is the classic setup for radiation fog. Check the TAF trend and plan an alternate, or an earlier arrival, if fog is likely.",
    reference: "TP 12880 Meteorology: fog formation",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "A PIREP reports 'MDT MX ICG 050-070'. This means",
    options: [
      "moderate mixed icing, 5 000–7 000 ft.",
      "maximum icing reported at 5 000 ft.",
      "moderate turbulence from 50 to 70 kt.",
      "mixed precipitation reported at 5 000 ft.",
    ],
    answer: 0,
    explain:
      "MDT is moderate, MX is mixed (rime and clear), ICG is icing, and 050-070 is the altitude band. A VFR light aircraft without ice protection should avoid visible moisture at those levels.",
    reference: "TC AIM MET 2",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "A GFA covers the period from 1200Z to 0000Z. The 'IFR outlook' on it covers",
    options: [
      "the same 12 hours as the main forecast.",
      "the 12 hours after the chart's validity ends.",
      "only the first 6 hours of the forecast.",
      "the previous 12 hours of observations.",
    ],
    answer: 1,
    explain:
      "Each GFA issue gives a 12-hour forecast (in three snapshots) plus an IFR outlook for a further 12 hours, which is useful for planning a return trip or the next day.",
    reference: "TC AIM MET 1.3.6",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "A pilot back from Europe asks why Canadian TAFs never use 'CAVOK'. The reason is that",
    options: [
      "it is reserved for military aerodromes only in Canada.",
      "it is not authorized in Canadian TAFs.",
      "it means calm and overcast, which confuses pilots.",
      "it is replaced by AUTO in all Canadian forecasts.",
    ],
    answer: 1,
    explain:
      "The TC AIM notes that CAVOK is not authorized in Canadian TAFs, one of Canada's national differences from the ICAO code. Canadian forecasts state visibility and cloud explicitly (for example P6SM SKC). Pilots flying abroad will see CAVOK in other countries' reports.",
    reference: "TC AIM MET 7",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "In a TAF, 'PROB30 1220/1224 TSRA' means",
    options: [
      "thunderstorms with rain lasting 30 minutes, 2000Z–2400Z.",
      "thunderstorms with rain are certain to start at 2000Z.",
      "a 30% chance of thunderstorms with rain, 2000Z–2400Z.",
      "thunderstorms with rain expected 30 NM from the aerodrome.",
    ],
    answer: 2,
    explain:
      "PROB30 means a 30% probability of the stated conditions in the window. PROB is used only for aviation hazards such as thunderstorms, freezing precipitation and wind shear.",
    reference: "TC AIM MET 7.3",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "Before departure you check the ATIS, which says 'Information Kilo'. On first contact with the tower or FSS, you should",
    options: [
      "ask the controller to read you the weather again.",
      "say that you have information Kilo.",
      "state the altimeter setting you have set.",
      "say nothing at all about the ATIS.",
    ],
    answer: 1,
    explain:
      "Quoting the ATIS letter confirms you have the current information, so the controller does not need to repeat it. If the ATIS changes letter before you call, listen to it again.",
    reference: "TC AIM RAC 4.4; MET 1",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Which is a good reason to make a PIREP during a VFR flight?",
    options: [
      "Meeting turbulence, icing or cloud unlike the forecast.",
      "Every 10 minutes en route, whatever the weather.",
      "Only when ATC or an FSS asks for a report.",
      "Only when the weather is better than forecast.",
    ],
    answer: 0,
    explain:
      "PIREPs are most valuable when conditions differ from the forecast or are hazardous, such as turbulence, icing, wind shear, or cloud bases and tops. They help other pilots and forecasters.",
    reference: "TC AIM MET 2",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Conditions where water drops in cloud are supercooled are most common at temperatures of",
    options: [
      "−40°C and colder.",
      "above +10°C.",
      "exactly 0°C only.",
      "about 0°C to −15°C.",
    ],
    answer: 3,
    explain:
      "Supercooled water is most plentiful just below freezing, roughly 0°C to −15°C, which is where airframe icing is most likely. Below about −40°C, all cloud water is ice.",
    reference: "Meteorology theory: aircraft icing",
  },
];
