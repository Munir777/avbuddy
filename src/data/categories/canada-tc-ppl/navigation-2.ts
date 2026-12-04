import type { Question } from "../../../types";

// Canada TC PPL -- Navigation and Radio Aids, batch 2.
// Original questions. All wind-triangle, conversion and time/speed/distance
// answers were computed and checked numerically before being written.
const SYSTEM = "Navigation and Radio Aids";

export const CANADA_TC_PPL_NAVIGATION_2_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "True course 090°, TAS 110 kt, wind from 360° at 20 kt. The true heading and ground speed are about",
    options: [
      "080° and 108 kt.",
      "100° and 108 kt.",
      "080° and 130 kt.",
      "090° and 90 kt.",
    ],
    answer: 0,
    explain:
      "A wind from the north on an easterly course pushes the aircraft south, so the heading turns left into the wind: about 10° of correction gives 080°. With an almost pure crosswind, ground speed is only slightly less than TAS, about 108 kt. Solving the triangle exactly gives 079.5° and 108 kt.",
    reference: "Navigation theory: triangle of velocities, flight computer",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "True course 180°, TAS 100 kt, wind from 240° at 25 kt. The true heading and ground speed are about",
    options: [
      "168° and 85 kt.",
      "193° and 115 kt.",
      "193° and 85 kt.",
      "180° and 75 kt.",
    ],
    answer: 2,
    explain:
      "The wind is from the south-west, ahead and to the right, so the heading turns right (to about 193°), and the headwind component reduces ground speed to about 85 kt. 168° corrects the wrong way, and 115 kt treats the headwind as a tailwind.",
    reference: "Navigation theory: triangle of velocities, flight computer",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "Track 270°, TAS 95 kt, wind from 270° at 15 kt. The ground speed is",
    options: [
      "95 kt.",
      "110 kt.",
      "88 kt.",
      "80 kt.",
    ],
    answer: 3,
    explain:
      "A wind from 270° on a track of 270° is a direct headwind: no drift, and ground speed = 95 − 15 = 80 kt. Wind direction is always where the wind comes from.",
    reference: "Navigation theory: headwind and tailwind components",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Runway 33 is in use and the wind is 360° at 20 kt. The crosswind and headwind components are about",
    options: [
      "10 kt crosswind, 17 kt headwind.",
      "17 kt crosswind, 10 kt headwind.",
      "20 kt crosswind, no headwind.",
      "6 kt crosswind, 20 kt headwind.",
    ],
    answer: 0,
    explain:
      "Runway 33 is about 330°, so the wind is 30° off the runway. Crosswind = 20 × sin 30° = 10 kt; headwind = 20 × cos 30° ≈ 17 kt. A quick rule: at 30° off, the crosswind is half the wind speed; at 60° off, it is about 90% of it.",
    reference: "TP 12880 AGK: crosswind charts; navigation theory",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "At a pressure altitude of 6 500 ft and an OAT of +5°C, a CAS of 110 kt gives a TAS of about",
    options: [
      "110 kt.",
      "122 kt.",
      "98 kt.",
      "140 kt.",
    ],
    answer: 1,
    explain:
      "Lower air density at altitude means TAS is higher than CAS. The flight computer (or exact calculation) gives about 122 kt here. The 2%-per-1 000-ft rule of thumb gives about 124 kt, a good cross-check. TAS is never lower than CAS above sea level in standard or warmer air.",
    reference: "Navigation theory: TAS on the flight computer",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A checkpoint is passed at 1412Z with 38 NM remaining, at a ground speed of 114 kt. The revised ETA is",
    options: [
      "1450Z.",
      "1426Z.",
      "1432Z.",
      "1442Z.",
    ],
    answer: 2,
    explain:
      "38 NM at 114 kt takes 38 ÷ 114 × 60 = 20 minutes. 1412Z + 20 min = 1432Z. Revising ETAs at each checkpoint keeps the flight plan accurate and gives early warning of a fuel problem.",
    reference: "TP 12880 Navigation: ground speed checks and ETA revisions",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "An aircraft covers 47 NM in 21 minutes. The ground speed is about",
    options: [
      "134 kt.",
      "112 kt.",
      "141 kt.",
      "99 kt.",
    ],
    answer: 0,
    explain:
      "47 NM ÷ 21 min × 60 = 134 kt. On a flight computer, set 21 minutes under 47 NM and read the ground speed opposite the 60 index.",
    reference: "Navigation theory: time, speed and distance",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "How far will an aircraft travel in 25 minutes at a ground speed of 96 kt?",
    options: [
      "24 NM.",
      "38 NM.",
      "44 NM.",
      "40 NM.",
    ],
    answer: 3,
    explain:
      "Distance = ground speed × time = 96 × 25 ÷ 60 = 40 NM. A quick check: 96 kt is 1.6 NM per minute, and 1.6 × 25 = 40.",
    reference: "Navigation theory: time, speed and distance",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "Burning 7.5 US gal/h, how much fuel is used in 2 hours 45 minutes?",
    options: [
      "18.0 US gal.",
      "20.6 US gal.",
      "22.5 US gal.",
      "16.9 US gal.",
    ],
    answer: 1,
    explain:
      "2 h 45 min = 2.75 h. 2.75 × 7.5 = 20.6 US gal. Treating 2 h 45 min as 2.45 h (giving 18.4) is a frequent error: always convert minutes to a fraction of an hour.",
    reference: "Navigation theory: fuel consumption",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "50 litres of fuel is approximately",
    options: [
      "11.0 imperial gallons, or 9.2 US gallons.",
      "13.2 US gallons.",
      "18.9 US gallons.",
      "11.0 US gallons.",
    ],
    answer: 1,
    explain:
      "One US gallon is 3.785 L, so 50 ÷ 3.785 ≈ 13.2 US gal. An imperial gallon is about 4.546 L, so 50 L is about 11.0 imperial gallons. The first option gets the imperial figure right but the US figure wrong. Mixing up US and imperial gallons when refuelling in Canada has caused fuel exhaustion accidents.",
    reference: "Navigation theory: fuel conversions",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "120 statute miles is approximately",
    options: [
      "138 nautical miles.",
      "193 nautical miles.",
      "104 nautical miles.",
      "65 nautical miles.",
    ],
    answer: 2,
    explain:
      "1 NM = 1.15 SM, so 120 SM ÷ 1.15 ≈ 104 NM. 193 is the figure in kilometres (120 × 1.609). Statute miles show up in visibility reports, but navigation in Canada uses nautical miles.",
    reference: "Navigation theory: units of measurement",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "A passenger weighs 80 kg. In pounds, this is about",
    options: [
      "36 lb.",
      "160 lb.",
      "200 lb.",
      "176 lb.",
    ],
    answer: 3,
    explain:
      "1 kg ≈ 2.2 lb, so 80 × 2.2 = 176 lb. Dividing instead of multiplying (36 lb) is the usual slip. Weight and balance forms are often in pounds even when people state their weight in kilograms.",
    reference: "Navigation theory: units of measurement; weight and balance",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Newfoundland Standard Time is UTC −3:30. A departure at 1800Z is at what local time in St. John's in winter?",
    options: [
      "1430 NST.",
      "2130 NST.",
      "1500 NST.",
      "1330 NST.",
    ],
    answer: 0,
    explain:
      "Local = UTC − 3 h 30 min: 1800 − 0330 = 1430 NST. Newfoundland is the one Canadian time zone with a half-hour offset, which makes it a favourite exam trap.",
    reference: "TP 12880 Navigation: time zones and conversion",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "In summer, Vancouver uses Pacific Daylight Time (UTC−7). A local departure time of 0930 PDT is",
    options: [
      "0230Z.",
      "1730Z.",
      "1630Z.",
      "1530Z.",
    ],
    answer: 2,
    explain:
      "To go from local to UTC, add the offset: 0930 + 7 h = 1630Z. Pacific Standard Time in winter is UTC−8, which would give 1730Z.",
    reference: "TP 12880 Navigation: conversion of local time to UTC",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "True track 210°, variation 12° W, deviation 2° E on the required heading (no wind). The compass heading is",
    options: [
      "200°.",
      "220°.",
      "224°.",
      "196°.",
    ],
    answer: 1,
    explain:
      "True to magnetic: add westerly variation, 210 + 12 = 222° M. Magnetic to compass: subtract easterly deviation, 222 − 2 = 220° C. Work in order: true → magnetic → compass.",
    reference: "TP 12880 Navigation: true, magnetic and compass headings",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "A pilot reads a magnetic heading of 035° and the variation is 8° E. The true heading is",
    options: [
      "027°.",
      "035°.",
      "215°.",
      "043°.",
    ],
    answer: 3,
    explain:
      "Going the other way, from magnetic to true, reverse the rule: add easterly variation, subtract westerly. 035° + 8° = 043° T. Using 'east is least' backwards here (giving 027°) is the trap.",
    reference: "Navigation theory: magnetic to true conversion",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Across Canada, magnetic variation is generally",
    options: [
      "easterly in the west and westerly in the east.",
      "westerly everywhere, increasing toward the north.",
      "easterly everywhere, decreasing toward the south.",
      "zero everywhere south of 60° N.",
    ],
    answer: 0,
    explain:
      "Western Canada has easterly variation (about 15° to 20° E in B.C.) and eastern Canada has westerly variation (about 15° to 20° W in the Maritimes). The agonic line, with zero variation, runs roughly north-south through north-western Ontario.",
    reference: "TP 12880 Navigation: variation, agonic line",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Along a meridian, the distance from 49°00' N to 51°00' N is",
    options: [
      "60 NM.",
      "100 NM.",
      "120 NM.",
      "138 NM.",
    ],
    answer: 2,
    explain:
      "Each degree of latitude is 60 NM, so 2° = 120 NM. 138 is the statute-mile equivalent. This works only along a meridian; the length of a degree of longitude shrinks with latitude.",
    reference: "TP 12880 Navigation: latitude and distance",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Two towns are 30° of longitude apart. The difference in local mean (sun) time between them is",
    options: [
      "30 minutes.",
      "2 hours.",
      "3 hours.",
      "1 hour.",
    ],
    answer: 1,
    explain:
      "15° of longitude = 1 hour of time, so 30° = 2 hours. The town to the east has the later local time.",
    reference: "TP 12880 Navigation: time and longitude",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "On a 1:500 000 chart, 1 cm on the chart represents",
    options: [
      "500 m on the ground.",
      "50 km on the ground.",
      "500 km on the ground.",
      "5 km on the ground.",
    ],
    answer: 3,
    explain:
      "1 cm on the chart = 500 000 cm on the ground = 5 000 m = 5 km. In aviation units, 1 inch on a VNC is about 6.9 NM. Always measure distances with the scale that matches the chart.",
    reference: "TP 12880 Navigation: scale and units of measurement",
  },
  {
    id: 21,
    system: SYSTEM,
    q: "On a VNC, contour lines drawn very close together indicate",
    options: [
      "steep terrain.",
      "flat terrain.",
      "a body of water.",
      "a power line route.",
    ],
    answer: 0,
    explain:
      "Contours join points of equal elevation. Closely spaced contours mean the elevation changes quickly over a short distance, which is steep terrain. Widely spaced contours mean gentle slopes. Colour tints add a quick picture of elevation bands.",
    reference: "TP 12880 Navigation: elevation and contours (relief)",
  },
  {
    id: 22,
    system: SYSTEM,
    q: "On a VNC, an obstruction is labelled '1 520 (350)'. This means",
    options: [
      "the obstruction is 1 520 ft AGL, standing on ground 350 ft ASL.",
      "its top is 1 520 ft ASL; its height above ground is 350 ft.",
      "the obstruction is lit from 350 ft AGL up to 1 520 ft AGL.",
      "the minimum safe altitude within 5 NM of it is 1 520 ft AGL.",
    ],
    answer: 1,
    explain:
      "The first figure is the elevation of the top of the obstruction above sea level; the figure in brackets is its height above the ground. ASL is what you compare with your altimeter, and AGL gives a sense of how tall it is.",
    reference: "TP 12880 Navigation: topographical symbols; VNC legend",
  },
  {
    id: 23,
    system: SYSTEM,
    q: "When navigating on track and knowing roughly where you are, good map-reading technique is to",
    options: [
      "look at the ground first, then search the whole chart for a match.",
      "read only the GPS and check the chart after landing.",
      "anticipate the next checkpoint from the map, then look for it on the ground.",
      "fly low enough to read the names painted on buildings.",
    ],
    answer: 2,
    explain:
      "When you know your approximate position, read from map to ground: use the chart, heading and time to predict what you will see next, then confirm it. Reading from ground to map is for when you are lost and need to identify an unknown feature.",
    reference: "TP 12880 Navigation: map reading",
  },
  {
    id: 24,
    system: SYSTEM,
    q: "Which makes the best en route checkpoint?",
    options: [
      "A single farm building in an area with many similar farms.",
      "A small lake in a region dotted with hundreds of similar lakes.",
      "A minor gravel road that crosses the track at a shallow angle.",
      "A distinctive feature, such as a town on a river bend.",
    ],
    answer: 3,
    explain:
      "Good checkpoints are distinctive and hard to confuse: combinations of features, such as a town on a river bend, a highway crossing a railway, or a distinctively shaped lake. In much of Canada, small lakes and farms all look alike.",
    reference: "TP 12880 Navigation: checkpoints and pinpoints",
  },
  {
    id: 25,
    system: SYSTEM,
    q: "Two position lines taken at the same time cross at a point. That point is",
    options: [
      "a fix.",
      "a DR position.",
      "an air position.",
      "a track made good.",
    ],
    answer: 0,
    explain:
      "A fix is a position determined from two or more position lines (bearings, ranges or line features) taken at about the same time. A DR position is calculated from heading, speed and time. An air position ignores the wind.",
    reference: "TP 12880 Navigation: use of position lines to obtain a fix",
  },
  {
    id: 26,
    system: SYSTEM,
    q: "Flying at low level in reduced visibility, the main navigation difficulty is that",
    options: [
      "the magnetic compass becomes unreliable close to the ground.",
      "the view is smaller and checkpoints appear and pass quickly.",
      "the GPS cannot receive any satellites below 1 000 ft AGL.",
      "the airspeed indicator over-reads by up to 10% at low altitude.",
    ],
    answer: 1,
    explain:
      "At low level you see less of the surrounding terrain and features come and go quickly, so accurate heading-holding and timing matter more. Obstacles such as towers and wires also become a serious hazard. Prepare the route carefully and have a plan to turn back.",
    reference: "TP 12880 Navigation: low level navigation",
  },
  {
    id: 27,
    system: SYSTEM,
    q: "NDBs transmit in the",
    options: [
      "VHF band, between 108 and 118 MHz.",
      "UHF band, above 300 MHz.",
      "LF/MF bands, roughly 190 to 535 kHz.",
      "HF band, between 3 and 30 MHz.",
    ],
    answer: 2,
    explain:
      "NDBs use low and medium frequencies (about 190 to 535 kHz), which follow the curvature of the earth as ground waves but suffer from static and night effect. VORs use 108 to 117.95 MHz (VHF). VHF voice communications use 118 to 137 MHz. HF is used for long-range communication.",
    reference: "TP 12880 Navigation: frequency bands",
  },
  {
    id: 28,
    system: SYSTEM,
    q: "Long-range radio communication over oceans or the Arctic, beyond VHF range, normally uses",
    options: [
      "VHF, relayed onward by the aircraft's own transponder.",
      "LF, the same frequency band used by NDBs.",
      "UHF signals reflected off the ground and the sea.",
      "HF, which reflects off the ionosphere.",
    ],
    answer: 3,
    explain:
      "HF (3 to 30 MHz) sky waves are reflected by the ionosphere and can travel thousands of miles, which is why HF is used over oceans and in the Arctic. VHF is line-of-sight only. HF reception changes with time of day and solar activity.",
    reference: "TP 12880 Navigation: radio theory, characteristics of radio waves",
  },
  {
    id: 29,
    system: SYSTEM,
    q: "At 2 500 ft above the terrain, the approximate line-of-sight range for VHF reception is",
    options: [
      "62 NM.",
      "25 NM.",
      "120 NM.",
      "250 NM.",
    ],
    answer: 0,
    explain:
      "VHF range ≈ 1.23 × √(height in feet) NM = 1.23 × √2 500 = 1.23 × 50 ≈ 62 NM. Terrain between the aircraft and the station can reduce this a lot.",
    reference: "TP 12880 Navigation: radio theory, reception limitations",
  },
  {
    id: 30,
    system: SYSTEM,
    q: "RAIM in a GPS receiver",
    options: [
      "corrects the GPS altitude for the current altimeter setting.",
      "checks signal integrity and warns of an unreliable position.",
      "stops the receiver from using satellites low on the horizon.",
      "automatically downloads and updates the aeronautical database.",
    ],
    answer: 1,
    explain:
      "Receiver Autonomous Integrity Monitoring uses extra satellites (at least five) to detect a faulty satellite signal and warn the pilot. Without RAIM, a receiver may show a confident but wrong position. RAIM availability can be predicted before a flight.",
    reference: "TP 12880 Navigation: GNSS basic principles and limitations",
  },
  {
    id: 31,
    system: SYSTEM,
    q: "A TCAS-equipped aircraft receives a resolution advisory (RA). The crew should",
    options: [
      "follow the RA promptly unless unsafe, then tell ATC.",
      "ignore it if ATC has not first issued a traffic advisory.",
      "climb, whatever vertical direction the RA commands.",
      "wait for ATC approval before starting any manoeuvre.",
    ],
    answer: 0,
    explain:
      "A TCAS RA tells the crew to climb, descend or keep a vertical speed to avoid a collision, and it is coordinated with the other aircraft's TCAS. It should be followed promptly and ATC told afterward. TCAS needs the other aircraft to have a working transponder, which is one reason VFR pilots should keep theirs on.",
    reference: "TP 12880 Navigation: TCAS basic principles",
  },
  {
    id: 32,
    system: SYSTEM,
    q: "The transponder IDENT button should be pressed",
    options: [
      "on every call to ATC, so the controller can find the aircraft.",
      "only when requested by ATC.",
      "whenever entering or leaving controlled airspace.",
      "only in an emergency, together with code 7700.",
    ],
    answer: 1,
    explain:
      "IDENT makes the aircraft's target stand out on the controller's display for a few seconds. It should only be used when ATC asks, because unrequested IDENTs clutter the controller's screen and could confuse identification.",
    reference: "TC AIM COM 8",
  },
  {
    id: 33,
    system: SYSTEM,
    q: "After a forced landing in which the ELT did not activate automatically, the pilot should",
    options: [
      "leave it off to save the battery until an aircraft is heard overhead.",
      "test it for 5 seconds at the start of the next UTC hour.",
      "remove the battery so it can be used to power the radio.",
      "switch it on manually and leave it transmitting.",
    ],
    answer: 3,
    explain:
      "If the G-switch did not trigger, activate the ELT manually and leave it on so satellites and searchers can locate the aircraft. A 406 MHz ELT gives SAR a position and identity within minutes. Turn it off only once rescuers are on scene or you are told to.",
    reference: "TC AIM SAR 3.8; TP 12880 AGK: SAR, use of ELT",
  },
  {
    id: 34,
    system: SYSTEM,
    q: "Primary surveillance radar can display",
    options: [
      "only aircraft with a working transponder.",
      "the aircraft's altitude without a transponder.",
      "aircraft without transponders, as well as some precipitation.",
      "aircraft identity and altitude from the transponder.",
    ],
    answer: 2,
    explain:
      "Primary radar shows reflected energy, so it can see aircraft without transponders, and also heavy precipitation, but it cannot give identity or altitude. SSR provides code and altitude, but only from aircraft whose transponder replies.",
    reference: "TP 12880 Navigation: PSR and SSR",
  },
  {
    id: 35,
    system: SYSTEM,
    q: "Before a cross-country flight, the AIP Canada Supplement should be checked because it contains",
    options: [
      "the full, current text of the Canadian Aviation Regulations.",
      "longer-term temporary changes, such as new airspace or works.",
      "the daily GFA charts for the region of the planned flight.",
      "the aircraft's weight and balance data and loading limits.",
    ],
    answer: 1,
    explain:
      "AIP Canada Supplements publish temporary changes of long duration (often months), and short-notice items with extensive text or graphics, such as new temporary airspace or aerodrome works. NOTAMs cover shorter-term changes. Both must be checked before flight.",
    reference: "TP 12880 Navigation: pre-flight preparation, NOTAM and AIP Supplements",
  },
];
