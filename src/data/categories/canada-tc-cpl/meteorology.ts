import type { Question } from "../../../types";

const SYSTEM = "Meteorology";

// Canada TC CPL -- Meteorology batch 1. Canadian products in CPL depth (FB
// decoding incl. 100+ kt winds, GFA structure, AIRMET criteria and validity,
// SIGMET) plus the theory items TP 12881 marks essential (lapse rates,
// stability, wind shear/microbursts, TROWAL, jet stream).
// Product facts checked against TC AIM 2026-2 MET 1.3.7, 4, 5, 6, 9 and AIR 2.

export const CANADA_TC_CPL_METEOROLOGY_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "In an FB upper wind forecast, the group 791159 decodes as",
    options: [
      "790°T at 11 kt, temperature −59 °C.",
      "290°T at 11 kt, temperature +59 °C.",
      "290°T at 111 kt, temperature −59 °C.",
      "190°T at 111 kt, temperature −59 °C.",
    ],
    answer: 2,
    explain:
      "A direction code from 51 to 86 means 50 has been added and 100 subtracted from the speed: 79 − 50 = 29 → 290°, 11 + 100 = 111 kt. Above 24 000 ft temperatures are always negative, so 59 is −59 °C.",
    reference: "TC AIM MET 9.2, Table 9.3",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "An FB group reads 9900+00. This means",
    options: [
      "light and variable (under 5 kt), temperature 0 °C.",
      "990° at 0 kt, meaning that the forecast for the level is missing.",
      "calm wind, with the temperature missing.",
      "360° at 99 kt, temperature 0 °C.",
    ],
    answer: 0,
    explain: "9900 is the code for a forecast speed under 5 kt (light and variable). Some systems show it as \"calm\". +00 is 0 °C.",
    reference: "TC AIM MET 9.2",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "FB forecasts for a station at 2 100 ft elevation show no 3 000-ft group. The reason is that",
    options: [
      "winds at 3 000 ft are always forecast to be light and variable.",
      "the 3 000-ft level is issued only twice a day.",
      "3 000-ft winds appear only on the GFA charts.",
      "the level is omitted where terrain exceeds 1 500 ft.",
    ],
    answer: 3,
    explain:
      "The 3 000-ft level is omitted when the terrain elevation is more than 1 500 ft (and in some mountain sites where the model elevation is too high). Temperatures are never forecast for 3 000 ft.",
    reference: "TC AIM MET 1.3.7, 9.2",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Compared with the older FD forecasts, FB upper wind forecasts are",
    options: [
      "issued only for flight levels above 18 000 ft ASL.",
      "issued four times a day instead of twice.",
      "each valid for a full 24 hours.",
      "the same product under a new name.",
    ],
    answer: 1,
    explain:
      "The FB replaces the FD (still available during a transition). Differences: four issues per day instead of two, changed periods of use, and different header formats.",
    reference: "TC AIM MET 1.3.7",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Each issue of the GFA consists of",
    options: [
      "three clouds and weather charts, valid at 0, 6 and 12 hours.",
      "four charts valid at 0, 6, 12 and 18 hours, plus a 24-hour IFR outlook.",
      "six charts: two (clouds/weather and icing/turbulence) at each of 0, 6 and 12 h.",
      "two charts valid at 0 and 12 hours, plus a 24-hour outlook.",
    ],
    answer: 2,
    explain:
      "Six charts: for each of the three valid times (start, +6 h, +12 h) one clouds and weather chart and one icing, turbulence and freezing level chart. A 12-hour IFR outlook is in the comments box of the final clouds and weather chart.",
    reference: "TC AIM MET 4.2",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "The GFA issued at approximately 1130Z has its first charts valid at",
    options: [
      "1130Z.",
      "1200Z.",
      "1800Z.",
      "0000Z.",
    ],
    answer: 1,
    explain:
      "GFAs are issued about 30 minutes before the forecast period: ~2330, 0530, 1130 and 1730Z, valid at 0000, 0600, 1200 and 1800Z.",
    reference: "TC AIM MET 4.2",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "On a GFA, a system moving at 15 kt will travel how far between the 0-hour and 6-hour charts?",
    options: [
      "30 NM.",
      "60 NM.",
      "90 NM.",
      "150 NM.",
    ],
    answer: 2,
    explain: "Each 5 kt of motion moves a feature about 30 NM in six hours, so 15 kt ≈ 90 NM (15 × 6 = 90).",
    reference: "TC AIM MET 4.2",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "An AIRMET would be issued for an unforecast area of",
    options: [
      "severe icing in widespread layer cloud over the region.",
      "a line of embedded thunderstorms.",
      "an ash cloud from a volcanic eruption.",
      "widespread surface visibility below 3 SM.",
    ],
    answer: 3,
    explain:
      "AIRMET criteria (not in the GFA, SIGMET not warranted): widespread surface wind above 30 kt, widespread visibility below 3 SM, widespread BKN/OVC cloud below 1 000 ft AGL, ISOL/OCNL TS or TCU, moderate turbulence, moderate icing, moderate mountain wave. Severe icing, embedded/line thunderstorms and volcanic ash are SIGMET phenomena.",
    reference: "TC AIM MET 5.2",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "The period of validity of an AIRMET is",
    options: [
      "1 hour.",
      "2 hours.",
      "4 hours.",
      "6 hours.",
    ],
    answer: 2,
    explain:
      "AIRMETs are valid for 4 hours and may be issued up to 4 hours before the start of validity. SIGMETs are also valid for 4 hours.",
    reference: "TC AIM MET 5.6, 6.6",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "In an AIRMET, \"OCNL TS\" means thunderstorms that are",
    options: [
      "affecting 25% or less of the area.",
      "well separated, affecting 26% to 50% of the area.",
      "affecting more than 50% of the area with little separation.",
      "embedded in layer cloud.",
    ],
    answer: 1,
    explain: "ISOL ≤ 25%, OCNL 26–50% (well separated), FRQ > 50% (little or no separation).",
    reference: "TC AIM MET 5.2",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "The dry adiabatic lapse rate is approximately",
    options: [
      "1.5 °C per 1 000 ft.",
      "2 °C per 1 000 ft.",
      "3 °C per 1 000 ft.",
      "4.5 °C per 1 000 ft.",
    ],
    answer: 2,
    explain:
      "DALR ≈ 3 °C/1 000 ft. The saturated rate is lower (~1.5 °C/1 000 ft in warm air) because condensation releases latent heat. The ISA (environmental average) is ~2 °C/1 000 ft.",
    reference: "TP 12881 Section 3 — Moisture (adiabatic lapse rates)",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "An air mass is absolutely unstable when the environmental lapse rate is",
    options: [
      "less than the saturated adiabatic rate.",
      "between the saturated and dry adiabatic rates.",
      "greater than the dry adiabatic rate.",
      "zero (isothermal).",
    ],
    answer: 2,
    explain:
      "If the environment cools faster than the DALR, a lifted parcel is always warmer than its surroundings and keeps rising: absolute instability. Between SALR and DALR the air is conditionally unstable (unstable only once saturated). Less than SALR is absolutely stable.",
    reference: "TP 12881 Section 3 — Stability and Instability",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Subsiding air typically produces",
    options: [
      "warming, drying and stability, often with haze.",
      "towering cumulus, cumulonimbus and heavy afternoon showers.",
      "freezing drizzle from low stratus.",
      "a lowering of the tropopause.",
    ],
    answer: 0,
    explain:
      "Sinking air is compressed and warms adiabatically. Relative humidity drops, cloud dissipates and stability increases, often capping smoke and haze under an inversion. This is typical of highs.",
    reference: "TP 12881 Section 3 — Subsidence/Convergence",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Freezing rain at the surface indicates",
    options: [
      "a deep sub-zero layer of air from the cloud base to the surface.",
      "strong convection with tops above the freezing level.",
      "an approaching cold front, and nothing else.",
      "an above-freezing layer aloft over sub-zero surface air.",
    ],
    answer: 3,
    explain:
      "Snow melts in a warm layer aloft (above 0 °C), then falls as supercooled rain through the sub-zero layer below and freezes on contact. Typical ahead of a warm front or a TROWAL. Climbing into the warm layer can be an escape route.",
    reference: "TP 12881 Section 3 — Aircraft Icing (freezing rain)",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "A TROWAL is",
    options: [
      "a trough of warm air aloft, formed in an occlusion.",
      "a surface front between two warm air masses.",
      "the layer of turbulence found beneath a jet stream core.",
      "a low inversion caused by radiation cooling.",
    ],
    answer: 0,
    explain:
      "TROWAL = TROugh of Warm air ALoft. It forms in an occlusion when the warm air is pushed aloft. The weather (often widespread cloud, precipitation and icing) can lie well away from the surface occluded front.",
    reference: "TP 12881 Section 3 — TROWAL and Upper Fronts",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A microburst's maximum-intensity winds typically last about",
    options: [
      "10–20 seconds.",
      "2–4 minutes.",
      "15–20 minutes.",
      "about an hour.",
    ],
    answer: 1,
    explain:
      "The whole life cycle seldom exceeds 15 minutes, and peak winds last about 2–4 minutes. Downdrafts can reach 6 000 ft/min, and surface outflow up to 45 kt each way, for a 90-kt shear across the event.",
    reference: "TC AIM AIR 2.8",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Taking off into a microburst, the aircraft typically meets the following sequence:",
    options: [
      "tailwind, then downdraft, then headwind.",
      "a downdraft only, with no change in wind.",
      "headwind, then downdraft, then tailwind.",
      "an updraft, followed by a steady headwind.",
    ],
    answer: 2,
    explain:
      "First the outflow headwind increases airspeed and climb, which can mislead the pilot. Then the downdraft, then a tailwind that sharply reduces airspeed and climb performance.",
    reference: "TC AIM AIR 2.8",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Clear air turbulence near a jet stream is usually strongest",
    options: [
      "on the warm (equatorial) side, above the core.",
      "directly in the core.",
      "evenly on both sides.",
      "on the cold (polar) side, just below the core.",
    ],
    answer: 3,
    explain:
      "The strongest wind shear and CAT are usually on the polar (cold) side of the jet, just below the core and near the tropopause break.",
    reference: "TP 12881 Section 3 — Wind (Jet Stream); Turbulence (CAT)",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "In the Northern Hemisphere, going from the surface up through the friction layer, the wind normally",
    options: [
      "veers and increases.",
      "backs and decreases.",
      "veers and decreases.",
      "stays the same.",
    ],
    answer: 0,
    explain:
      "Friction slows the surface wind and turns it toward low pressure (backed). Above the friction layer the wind approaches the gradient wind: it veers and strengthens with height.",
    reference: "TP 12881 Section 3 — Wind (Friction, Veer/Back)",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "An urgent pilot report is identified by the code",
    options: [
      "UACN10.",
      "UUA.",
      "PIREP-U.",
      "WS.",
    ],
    answer: 1,
    explain: "Regular PIREPs carry the header UACN10; urgent ones are UACN01, also written UUA. WS is a SIGMET header.",
    reference: "TC AIM MET 1.1.6.1, 2.0",
  },
];
