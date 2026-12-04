import type { Question } from "../../../types";

// Canada TC PPL -- diagram question set 2 (batch 7): three-pointer
// altimeter faces, density altitude chart, VFR navigation log, heading
// indicator. All diagrams are original SVGs (public/diagrams/ppl-*.svg);
// answers were computed from the values used to draw them.

export const CANADA_TC_PPL_DIAGRAM_2_QUESTIONS: Question[] = [
  {
    id: 1,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-altimeter-a.svg",
    q: "The three-pointer altimeter shown indicates",
    options: [
      "4 750 ft.",
      "74 500 ft.",
      "7 450 ft.",
      "17 450 ft.",
    ],
    answer: 2,
    explain:
      "Read the pointers from smallest to largest unit. The thin pointer with the triangle (ten-thousands) is short of 1, so under 10 000 ft. The short wide pointer (thousands) is between 7 and 8. The long pointer (hundreds) is between 4 and 5: 7 450 ft. Swapping the hundreds and thousands hands gives 4 750, a classic misreading.",
    reference: "TP 12880 AGK: altimeter, principles of operation",
  },
  {
    id: 2,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-altimeter-b.svg",
    q: "The three-pointer altimeter shown indicates",
    options: [
      "1 450 ft.",
      "10 450 ft.",
      "4 500 ft.",
      "1 045 ft.",
    ],
    answer: 1,
    explain:
      "The thin ten-thousands pointer is just past 1 (10 000 ft), the short thousands pointer is just past 0, and the long hundreds pointer is between 4 and 5: 10 450 ft. Missing the ten-thousands pointer (reading 1 450 ft) is the misreading that has caused accidents.",
    reference: "TP 12880 AGK: altimeter, principles of operation",
  },
  {
    id: 3,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-altimeter-c.svg",
    q: "The three-pointer altimeter shown indicates",
    options: [
      "8 250 ft.",
      "2 850 ft.",
      "28 500 ft.",
      "3 850 ft.",
    ],
    answer: 1,
    explain:
      "The ten-thousands pointer is near 0, the short thousands pointer is just short of 3 (2 thousand), and the long hundreds pointer is between 8 and 9: 2 850 ft. The thousands hand moves continuously, so just short of 3 means 2-thousand-and-something.",
    reference: "TP 12880 AGK: altimeter, principles of operation",
  },
  {
    id: 4,
    system: "Navigation and Radio Aids",
    diagram: "/diagrams/ppl-density-altitude-chart.svg",
    q: "Using the density altitude chart shown, at a pressure altitude of 4 000 ft and an OAT of +25°C, the density altitude is about",
    options: [
      "4 000 ft.",
      "2 000 ft.",
      "8 500 ft.",
      "6 200 ft.",
    ],
    answer: 3,
    explain:
      "Go up from +25°C to the PA 4 000 line and read across: about 6 200 ft. ISA at 4 000 ft is +7°C, so the air is 18°C warmer than standard, and 18 × 120 ft ≈ 2 160 ft is added to the pressure altitude.",
    reference: "TP 12880 Navigation: navigation computers, pressure and density altitudes",
  },
  {
    id: 5,
    system: "Navigation and Radio Aids",
    diagram: "/diagrams/ppl-density-altitude-chart.svg",
    q: "Using the density altitude chart shown, at a pressure altitude of 6 000 ft and an OAT of +10°C, the density altitude is about",
    options: [
      "6 800 ft.",
      "6 000 ft.",
      "5 200 ft.",
      "9 600 ft.",
    ],
    answer: 0,
    explain:
      "On the PA 6 000 line at +10°C, read across to about 6 800 ft. ISA at 6 000 ft is +3°C, so the air is 7°C warmer than standard: 6 000 + (7 × 120) ≈ 6 840 ft.",
    reference: "TP 12880 Navigation: pressure, density and true altitudes",
  },
  {
    id: 6,
    system: "Navigation and Radio Aids",
    diagram: "/diagrams/ppl-density-altitude-chart.svg",
    q: "On the density altitude chart shown, the lines slope upward to the right because",
    options: [
      "pressure altitude rises as the temperature goes up.",
      "the chart assumes the air is saturated with moisture.",
      "warmer air is less dense than colder air.",
      "colder air makes the aircraft perform worse.",
    ],
    answer: 2,
    explain:
      "At a fixed pressure altitude, warmer air is less dense, so the density altitude, the altitude the aircraft 'feels', increases. Each line crosses its own pressure altitude where the temperature is ISA for that altitude.",
    reference: "TP 12880 Navigation: density altitude",
  },
  {
    id: 7,
    system: "Navigation and Radio Aids",
    diagram: "/diagrams/ppl-nav-log.svg",
    q: "On the navigation log shown, the true heading for leg 1 (box a) is about",
    options: [
      "072°.",
      "084°.",
      "062°.",
      "050°.",
    ],
    answer: 2,
    explain:
      "With the wind from 340° and a course of 072°, the wind comes from the left, so the heading turns left of the course: about 10°, giving 062° T. Solving the triangle exactly gives 061.5°, with a ground speed of 109 kt (as entered in the log).",
    reference: "TP 12880 Navigation: flight planning form; navigation computers",
  },
  {
    id: 8,
    system: "Navigation and Radio Aids",
    diagram: "/diagrams/ppl-nav-log.svg",
    q: "On the navigation log shown, the magnetic heading for leg 1 (box b) is about",
    options: [
      "050°.",
      "074°.",
      "062°.",
      "084°.",
    ],
    answer: 1,
    explain:
      "Magnetic heading = true heading ± variation: 062° T + 12° W = 074° M (west is best). 050° subtracts the variation, and 084° applies it to the course instead of the heading.",
    reference: "TP 12880 Navigation: true, magnetic and compass headings",
  },
  {
    id: 9,
    system: "Navigation and Radio Aids",
    diagram: "/diagrams/ppl-nav-log.svg",
    q: "On the navigation log shown, the time for leg 1 (box c) is about",
    options: [
      "25 minutes.",
      "35 minutes.",
      "54 minutes.",
      "30 minutes.",
    ],
    answer: 3,
    explain:
      "Time = distance ÷ ground speed = 54 ÷ 109 × 60 ≈ 30 minutes. Use the ground speed, not the TAS, and the leg distance, not the total.",
    reference: "TP 12880 Navigation: time, ground speed and distance",
  },
  {
    id: 10,
    system: "Navigation and Radio Aids",
    diagram: "/diagrams/ppl-nav-log.svg",
    q: "On the navigation log shown, the magnetic heading for leg 2 (box d) is",
    options: [
      "142°.",
      "155°.",
      "166°.",
      "167°.",
    ],
    answer: 2,
    explain:
      "154° T + 12° W = 166° M. On this leg the wind is almost directly behind (from 340° on a course of 155°), so there's very little drift and the ground speed rises to 130 kt.",
    reference: "TP 12880 Navigation: true, magnetic and compass headings",
  },
  {
    id: 11,
    system: "Navigation and Radio Aids",
    diagram: "/diagrams/ppl-nav-log.svg",
    q: "For the two legs on the navigation log shown (about 30 + 22 minutes), burning 8.5 US gal/h, the minimum fuel for a day VFR flight, ignoring taxi, is about",
    options: [
      "7.4 US gal.",
      "11.6 US gal.",
      "13.8 US gal.",
      "8.5 US gal.",
    ],
    answer: 1,
    explain:
      "Flight time ≈ 52 min (0.87 h) → 7.4 US gal. Add the 30-minute day reserve (4.25 US gal): about 11.6 US gal. 13.8 gal would be with the 45-minute night reserve, and 7.4 gal forgets the reserve.",
    reference: "CAR 602.88; TP 12880 Navigation: fuel requirements",
  },
  {
    id: 12,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-heading-indicator-330.svg",
    q: "The heading indicator shown reads",
    options: [
      "030°.",
      "300°.",
      "033°.",
      "330°.",
    ],
    answer: 3,
    explain:
      "The heading is read under the lubber line at the top: 33, which is 330°. Heading indicator numbers drop the last zero, so 3 is 030° and 33 is 330°.",
    reference: "TP 12880 AGK: heading indicator, principles of operation",
  },
  {
    id: 13,
    system: "Aeronautics - General Knowledge",
    diagram: "/diagrams/ppl-heading-indicator-330.svg",
    q: "With the heading indicator showing the heading in the diagram, a pilot wants to fly 060°. The shortest turn is",
    options: [
      "90° to the right.",
      "90° to the left.",
      "270° to the right.",
      "30° to the right.",
    ],
    answer: 0,
    explain:
      "From 330° to 060°, turning right passes through 360° (North): 30° + 60° = 90° right. Turning left would be 270°.",
    reference: "TP 12880 AGK: heading indicator",
  },
];
