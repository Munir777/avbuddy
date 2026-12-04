import type { Question } from "../../../types";

const SYSTEM = "Aeronautics - General Knowledge";

// Canada TC PPL -- AGK batch 7: human factors from the TC AIM AIR 3
// (vision, smoking, scuba, cannabis, pregnancy, immunizations).
// Original questions; facts from the TC AIM 2026-2.

export const CANADA_TC_PPL_AERONAUTICS_7_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "One of the first signs of hypoxia is",
    options: [
      "a gradual loss of hearing.",
      "reduced night vision.",
      "a sharp pain in the ears.",
      "a feeling of extreme cold.",
    ],
    answer: 1,
    explain:
      "The retina is more sensitive to hypoxia than any other part of the body, so night vision is one of the first things to go. For this reason the TC AIM advises pilots flying at night to use oxygen, if they have it, from the ground up.",
    reference: "TC AIM AIR 3.5",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "At night, a dim light seen in barely adequate light disappears when you look straight at it. It is best to",
    options: [
      "stare at it until your eyes adjust to the dark.",
      "turn up the cockpit lights so your eyes adjust.",
      "look 10 to 15° to one side of it.",
      "close one eye and look straight at it.",
    ],
    answer: 2,
    explain:
      "The centre of the eye isn't the part best suited to night vision. An object that disappears when viewed directly will often reappear if you look 10 to 15° to one side of it.",
    reference: "TC AIM AIR 3.5",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Full dark adaptation of the eyes takes about",
    options: [
      "20 to 30 minutes, and can be lost in seconds.",
      "2 to 3 minutes, and lasts for the whole flight.",
      "60 minutes, and is not affected by bright light.",
      "5 minutes, if a red cockpit light is used.",
    ],
    answer: 0,
    explain:
      "Eyes need at least 20 to 30 minutes to adjust to darkness, and bright light can destroy the adaptation in seconds. Keep cockpit lighting low; closing one eye when exposed to a bright light may preserve some adaptation.",
    reference: "TC AIM AIR 3.2.6.2; AIR 3.5",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Red cockpit lighting at night",
    options: [
      "has no effect on night vision.",
      "makes coloured chart markings easier to read.",
      "speeds up dark adaptation to under 5 minutes.",
      "helps night vision but distorts colours.",
    ],
    answer: 3,
    explain:
      "Red light helps preserve night vision, but it distorts colour and makes detail hard to see. Coloured markings on charts (for example magenta or red items) can become hard to read or disappear.",
    reference: "TC AIM AIR 3.2.6.2",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "Which of the following can impair a pilot's vision?",
    options: [
      "Exposure to altitudes above 5 000 ft ASL.",
      "Carbon monoxide from smoking.",
      "A lack of vitamin A in the diet.",
      "All of the above.",
    ],
    answer: 3,
    explain:
      "The TC AIM lists all three, along with prolonged exposure to bright sunlight. Hypoxia, carbon monoxide, alcohol, drugs and fatigue all reduce visual performance, night vision first.",
    reference: "TC AIM AIR 3.2.6.2; AIR 3.5",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A pilot who smokes regularly",
    options: [
      "is less affected by hypoxia because of the adaptation.",
      "may become hypoxic at altitudes below 10 000 ft ASL.",
      "is only affected above 12 500 ft ASL.",
      "only has a problem if smoking in the cockpit.",
    ],
    answer: 1,
    explain:
      "Smokers carry carbon monoxide in their blood all the time, with 5 to 10% of their haemoglobin tied up by it. That reduces the oxygen-carrying capacity of the blood, so they can become hypoxic below 10 000 ft ASL.",
    reference: "TC AIM AIR 3.4",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "After a scuba dive that required decompression stops on the way up, a pilot should wait before flying for at least",
    options: ["12 hours.", "6 hours.", "48 hours.", "24 hours."],
    answer: 3,
    explain:
      "Where decompression stops were required, the interval is 24 hours. After a shallow dive without decompression stops, wait 12 hours before flying up to 8 000 ft ASL; for flights above 8 000 ft ASL, it's 24 hours whatever the dive.",
    reference: "TC AIM AIR 3.4",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Transport Canada's policy requires pilots to abstain from cannabis for at least",
    options: ["24 hours.", "8 hours.", "28 days.", "7 days."],
    answer: 2,
    explain:
      "Pilots, flight engineers and air traffic controllers must not use cannabis in the 28 days before reporting for duty. The policy is in addition to the general rule of no impairment.",
    reference: "TC AIM AIR 3.10",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "With a normal pregnancy, a pilot is considered temporarily unfit and should stop flying",
    options: [
      "after the 30th week.",
      "at the start of the third trimester.",
      "after the 20th week.",
      "at the onset of labour.",
    ],
    answer: 0,
    explain:
      "Pilots with a normal pregnancy may fly up to 30 weeks and should stop after the 30th week. They may resume six weeks after delivery if there are no significant medical issues, with a brief report from the attending physician to the RAMO. Working until the onset of labour applies to air traffic controllers.",
    reference: "TC AIM AIR 3.14",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "After a routine flu shot, a pilot who feels well and has no reaction",
    options: [
      "must wait 24 hours.",
      "needs a CAME's approval before flying.",
      "may not fly for the next 48 hours.",
      "may fly right away.",
    ],
    answer: 3,
    explain:
      "Stay at the clinic for the time recommended (usually 15 to 30 minutes). If there's no adverse reaction, the pilot may fly immediately without restriction. If they feel unwell, they should wait 24 hours and be assessed before flying.",
    reference: "TC AIM AIR 3.13",
  },
];
