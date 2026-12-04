import type { Question } from "../../../types";

const SYSTEM = "Meteorology";

// Canada TC PPL -- Meteorology batch 7: cloud base from the spread, FB
// forecast details, whiteout and flat light, Buys Ballot's law in flight,
// increasing-headwind shear. Original questions; facts from the TC AIM
// (MET 1.3.7, AIR 2.12.7) and standard meteorology theory.

export const CANADA_TC_PPL_METEOROLOGY_7_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "The surface temperature is 20°C and the dew point is 15°C. The base of cumulus clouds forming from surface heating is likely to be about",
    options: [
      "500 ft AGL.",
      "2 000 ft AGL.",
      "5 000 ft AGL.",
      "1 000 ft AGL.",
    ],
    answer: 1,
    explain:
      "Rising unsaturated air cools at about 3°C per 1 000 ft while the dew point falls about 0.5°C per 1 000 ft, so the spread closes at roughly 2.5°C per 1 000 ft (about 400 ft per °C). A 5°C spread gives a base near 2 000 ft AGL.",
    reference: "TP 12880 Meteorology: lapse rates, cloud formation",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "In a Canadian FB upper wind and temperature forecast, the 3 000-ft level",
    options: [
      "is the only level with a temperature.",
      "gives the wind in knots and the temperature in °F.",
      "never includes a forecast temperature.",
      "is issued only for mountain stations.",
    ],
    answer: 2,
    explain:
      "Temperatures are never forecast for the 3 000-ft level; the wind alone is given. The 3 000-ft level is also left out entirely where the station elevation is greater than 1 500 ft.",
    reference: "TC AIM MET 1.3.7",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "An FB forecast for a station shows no 3 000-ft group at all. The most likely reason is that",
    options: [
      "the winds at 3 000 ft are forecast to be light and variable.",
      "the station elevation is above 1 500 ft.",
      "the forecast was issued during the night-time period.",
      "the 3 000-ft wind is forecast to be calm at the station.",
    ],
    answer: 1,
    explain:
      "The 3 000-ft level is omitted when the terrain elevation is greater than 1 500 ft, since that level would be too close to the ground to be useful. Light and variable winds are coded '9900', not left out.",
    reference: "TC AIM MET 1.3.7",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "The FB forecast replaced the older FD forecast. One difference is that the FB is issued",
    options: [
      "four times a day instead of twice.",
      "only for levels above 18 000 ft.",
      "as a graphic instead of text.",
      "by NAV CANADA flight service stations.",
    ],
    answer: 0,
    explain:
      "FB forecasts are issued four times a day (FD: twice), with changed periods of use and header formats. They are objective forecasts from the Canadian Centre for Meteorological and Environmental Prediction (CCMEP), not from flight service stations.",
    reference: "TC AIM MET 1.3.7",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Whiteout, in the meteorological sense, is",
    options: [
      "a layer of fog lying over snow-covered ground in calm air.",
      "glare off snow.",
      "snow falling heavily enough to reduce visibility below 1 SM.",
      "a uniform white glow from blowing snow.",
    ],
    answer: 3,
    explain:
      "In whiteout, the pilot is surrounded by blowing snow that produces a uniform white glow: no shadows, no horizon and no clouds can be seen, and all depth and orientation cues are lost. The same effect in dust or sand is called brownout.",
    reference: "TC AIM AIR 2.12.7",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "In flat light over snow-covered terrain under a uniform overcast, a pilot may",
    options: [
      "see the horizon more clearly than usual against the snow.",
      "think it is level while climbing or descending.",
      "notice that dark nearby objects are the first to disappear.",
      "only experience the problem at night or at dusk.",
    ],
    answer: 1,
    explain:
      "Flat light removes contrast and shadows, so depth perception is lost and only very dark, nearby objects stay visible. It can give the illusion of flying level when the aircraft is actually ascending or descending.",
    reference: "TC AIM AIR 2.12.7",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "In the northern hemisphere, a pilot holding a constant heading notices a steady drift to the right. The aircraft is most likely flying toward",
    options: [
      "lower pressure, so the altimeter may read higher than the true altitude.",
      "higher pressure, so the altimeter may read higher than the true altitude.",
      "lower pressure, so the altimeter may read lower than the true altitude.",
      "higher pressure, so the altimeter may read lower than the true altitude.",
    ],
    answer: 0,
    explain:
      "Right drift means the wind is from the left. By Buys Ballot's law, with your back to the wind the low is on your left, which puts the low ahead of an aircraft drifting right. Flying toward low pressure without resetting the altimeter, it over-reads: 'high to low, look out below'.",
    reference: "TP 12880 Meteorology: pressure systems and wind; altimeter errors",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "On final approach, a tailwind suddenly changes to a headwind. The immediate effect is that",
    options: [
      "the airspeed falls and the aircraft sinks below the glide path.",
      "the ground speed increases and the aircraft floats.",
      "the airspeed rises and the aircraft balloons above the glide path.",
      "nothing changes, because the aircraft moves along with the air mass around it.",
    ],
    answer: 2,
    explain:
      "The aircraft's inertia keeps its ground speed for a moment, so a sudden increase in headwind raises the indicated airspeed. Extra lift makes it balloon above the glide path. The danger comes if the pilot reduces power and the shear then reverses.",
    reference: "TP 12880 Meteorology: wind shear",
  },
];
