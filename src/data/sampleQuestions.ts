// "Try one" questions for the first-visit welcome screen (see
// src/components/TryOneQuestion.tsx). Chosen to make sense to anyone
// studying for ANY pilot exam -- weather, aerodynamics, instruments, human
// factors -- since the visitor hasn't told us their exam yet. Kept in this
// small file (not pulled from the banks) so the welcome screen stays fast:
// the full banks load lazily per subject.

export interface SampleQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    q: "A METAR reports the temperature and dew point as '04/M02'. This means:",
    options: [
      "temperature 4°C, dew point 2°C",
      "temperature −4°C, dew point 2°C",
      "temperature 4°C, dew point −2°C",
      "temperature 4°F, dew point −2°F",
    ],
    answer: 2,
    explain: "M means minus: +4°C with a dew point of −2°C, a 6°C spread.",
  },
  {
    q: "An aeroplane can stall:",
    options: [
      "only at low airspeed",
      "only in a nose-high attitude",
      "at any airspeed or attitude, if the critical angle of attack is exceeded",
      "only with the power at idle",
    ],
    answer: 2,
    explain:
      "A stall is about angle of attack, not speed. A sharp pull-up or a steep turn can stall a wing well above the published stall speed.",
  },
  {
    q: "In a level 60° banked turn, the load factor is about:",
    options: ["1.15 g", "1.4 g", "2 g", "3 g"],
    answer: 2,
    explain:
      "Load factor = 1 ÷ cos(bank) = 1 ÷ 0.5 = 2 g. The stall speed rises by √2, about 41%.",
  },
  {
    q: "In the northern hemisphere, standing with your back to the wind, the area of low pressure is:",
    options: ["on your right", "on your left", "in front of you", "behind you"],
    answer: 1,
    explain:
      "Buys Ballot's law. That's why flying with right drift usually means heading toward lower pressure, and an altimeter that reads too high.",
  },
  {
    q: "Freezing rain striking an aircraft usually forms:",
    options: ["rime ice", "clear (glaze) ice", "frost", "no ice, because it is rain"],
    answer: 1,
    explain:
      "Large supercooled drops spread back over the surface before freezing: heavy, clear ice that is hard to remove. It also means warmer air sits above you.",
  },
  {
    q: "Cloud heights in a METAR are reported in:",
    options: [
      "hundreds of feet above sea level",
      "hundreds of feet above ground level",
      "thousands of feet above sea level",
      "metres above ground level",
    ],
    answer: 1,
    explain: "BKN035 = broken cloud at 3 500 ft above the aerodrome. Area forecasts, by contrast, usually give heights ASL.",
  },
  {
    q: "Assuming the standard lapse rate and +15°C at sea level, the temperature at 5 000 ft is about:",
    options: ["+10°C", "0°C", "+5°C", "−5°C"],
    answer: 2,
    explain: "The standard lapse rate is about 2°C per 1 000 ft: 15 − 10 = +5°C.",
  },
  {
    q: "The pitot tube and its drain hole are both blocked by ice. In a climb, the airspeed indicator will:",
    options: [
      "read zero",
      "read lower than the actual airspeed",
      "read higher than the actual airspeed",
      "be unaffected",
    ],
    answer: 2,
    explain:
      "With pitot pressure trapped, the ASI behaves like an altimeter: falling static pressure in the climb makes it over-read, tempting the pilot to slow down toward a stall.",
  },
  {
    q: "Landing behind a large aircraft that has just landed, you should plan to touch down:",
    options: [
      "before its touchdown point",
      "beyond its touchdown point",
      "at exactly the same point",
      "anywhere, since vortices stop on landing",
    ],
    answer: 1,
    explain:
      "Vortices stop where the large aircraft's wheels touched the runway. Stay above its path and land beyond that point.",
  },
  {
    q: "One of the first things to deteriorate with hypoxia is:",
    options: ["hearing", "night vision", "the sense of touch", "muscle strength"],
    answer: 1,
    explain:
      "The retina is extremely sensitive to a lack of oxygen, so night vision degrades early, often before the pilot notices anything else.",
  },
  {
    q: "The dew point is:",
    options: [
      "the temperature at which frost forms on the ground",
      "the temperature to which air must be cooled to become saturated",
      "the relative humidity at sunrise",
      "the temperature at which rain turns to snow",
    ],
    answer: 1,
    explain:
      "When the temperature and dew point come together, expect cloud, fog or mist. A small, shrinking spread at dusk is a classic fog warning.",
  },
  {
    q: "Compared with dry air at the same pressure and temperature, humid air is:",
    options: ["denser", "less dense", "the same density", "colder"],
    answer: 1,
    explain:
      "Water vapour is lighter than nitrogen and oxygen, so humid air is less dense: worse take-off and climb performance on hot, humid days.",
  },
];
