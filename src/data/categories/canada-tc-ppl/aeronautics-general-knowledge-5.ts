import type { Question } from "../../../types";

// Canada TC PPL -- Aeronautics - General Knowledge, batch 5.
const SYSTEM = "Aeronautics - General Knowledge";

export const CANADA_TC_PPL_AERONAUTICS_5_QUESTIONS: Question[] = [
  {
    id: 1,
    system: SYSTEM,
    q: "On a typical cambered wing, as the angle of attack increases (below the stall), the centre of pressure",
    options: [
      "moves forward.",
      "moves aft.",
      "stays fixed.",
      "moves to the wingtip.",
    ],
    answer: 0,
    explain:
      "On a cambered aerofoil, the centre of pressure moves forward as angle of attack increases, then moves aft sharply at the stall, which helps the nose pitch down. That movement is one reason the tailplane is needed for balance.",
    reference: "TP 12880 AGK: forces acting on an aeroplane, centre of pressure",
  },
  {
    id: 2,
    system: SYSTEM,
    q: "Even a thin layer of ice on the wing leading edge",
    options: [
      "has no effect until it is thicker than 1 cm.",
      "raises the stall speed and lowers the stall AoA.",
      "lowers the stall speed slightly.",
      "only adds weight, not aerodynamic change.",
    ],
    answer: 1,
    explain:
      "Ice roughens the wing and changes its shape, reducing maximum lift, increasing drag, and causing the wing to stall earlier (at a lower angle of attack and higher speed). The stall warning may not work as designed.",
    reference: "TP 12880 AGK: aerodynamic effects of airborne icing",
  },
  {
    id: 3,
    system: SYSTEM,
    q: "When a tailwheel aeroplane's tail is raised during the takeoff roll, the left yaw that occurs is caused mainly by",
    options: [
      "P-factor alone, from the blade angles.",
      "the slipstream striking the fin.",
      "gyroscopic precession of the propeller.",
      "the wingtip vortices near the ground.",
    ],
    answer: 2,
    explain:
      "Raising the tail applies a force to the top of the spinning propeller disc; precession moves its effect 90° in the direction of rotation, yawing the nose left (for a propeller turning clockwise from the cockpit). Right rudder is needed.",
    reference: "TP 12880 AGK: propellers, gyroscopic effect",
  },
  {
    id: 4,
    system: SYSTEM,
    q: "Torque from a propeller turning clockwise (seen from the cockpit) tends to",
    options: [
      "roll the aeroplane to the right.",
      "pitch the nose up sharply.",
      "roll the aeroplane to the left.",
      "have no effect once airborne.",
    ],
    answer: 2,
    explain:
      "By Newton's third law, the propeller turning clockwise tries to rotate the aircraft anticlockwise, rolling it left. On the ground this loads the left wheel, adding to the left-turning tendency.",
    reference: "TP 12880 AGK: propellers, torque",
  },
  {
    id: 5,
    system: SYSTEM,
    q: "A servo tab differs from a trim tab in that a servo tab",
    options: [
      "is moved by the controls; airflow on it moves the surface.",
      "is fixed on the ground and never moves in flight.",
      "only works on the rudder of light aircraft.",
      "replaces the main control surface entirely.",
    ],
    answer: 0,
    explain:
      "On a servo tab system, the pilot's control moves the tab, and the aerodynamic force on the tab drives the control surface, reducing the force the pilot needs. Trim tabs are set to remove a steady control force.",
    reference: "TP 12880 AGK: trim and trimming devices",
  },
  {
    id: 6,
    system: SYSTEM,
    q: "A canard aircraft has",
    options: [
      "two vertical tails on the horizontal stabilizer.",
      "a small foreplane ahead of the main wing.",
      "no wing at all, only a lifting fuselage.",
      "a tail mounted on top of the fin.",
    ],
    answer: 1,
    explain:
      "A canard is a horizontal surface ahead of the main wing. It usually carries an upward load and is designed to stall before the main wing, which makes the design resistant to a full stall of the main wing.",
    reference: "TP 12880 AGK: design of the wing, canards",
  },
  {
    id: 7,
    system: SYSTEM,
    q: "An abrupt pitch change can make the VSI briefly show the opposite of what the aircraft is doing. This is",
    options: [
      "lag error.",
      "position error.",
      "magnetic dip.",
      "reversal error.",
    ],
    answer: 3,
    explain:
      "Reversal error is a brief wrong-direction indication after an abrupt pitch change, caused by static port airflow effects. Lag is the usual delay of several seconds before the rate stabilizes.",
    reference: "TP 12880 AGK: vertical speed indicator, errors",
  },
  {
    id: 8,
    system: SYSTEM,
    q: "Before flight into visible moisture near freezing, the pitot heat should be",
    options: [
      "off, to save electrical power for the radios.",
      "on, to keep ice out of the pitot tube.",
      "used only after the airspeed indicator fails.",
      "used only on the ground before taxi.",
    ],
    answer: 1,
    explain:
      "Pitot heat prevents ice from blocking the pitot tube, which would make the airspeed indicator unreliable. Turn it on before entering icing conditions, and check it during the preflight (carefully, as it gets very hot).",
    reference: "TP 12880 AGK: pitot static system, anti-icing",
  },
  {
    id: 9,
    system: SYSTEM,
    q: "An EFIS display loses its AHRS data in flight. The pilot should",
    options: [
      "keep using the attitude display, since it is battery-backed.",
      "turn the master switch off to reset the system.",
      "transition to the standby instruments.",
      "fly by feel until the display recovers.",
    ],
    answer: 2,
    explain:
      "When attitude and heading data fail, the primary display may show red X's or freeze. Fly by the standby instruments (attitude, airspeed, altimeter) and outside references, and follow the flight manual procedure.",
    reference: "TP 12880 AGK: EFIS, limitations and power sources",
  },
  {
    id: 10,
    system: SYSTEM,
    q: "A pilot is flying on partial panel after a vacuum failure. The instruments most likely still usable are",
    options: [
      "the attitude and heading indicators.",
      "only the magnetic compass.",
      "no flight instruments at all.",
      "the TC, pitot-static instruments and compass.",
    ],
    answer: 3,
    explain:
      "A vacuum failure takes out the vacuum-driven attitude and heading indicators. The electric turn coordinator, the pitot-static instruments and the compass still work. Cover the failed instruments so they don't mislead you.",
    reference: "TP 12880 AGK: instrument flying; flight instruments, power sources",
  },
  {
    id: 11,
    system: SYSTEM,
    q: "Under positive g (for example in a steep turn), a pilot may first notice",
    options: [
      "greying of vision.",
      "improved peripheral vision.",
      "a feeling of weightlessness.",
      "reddening of vision.",
    ],
    answer: 0,
    explain:
      "Positive g pulls blood away from the head: greying, then tunnel vision, then blackout and loss of consciousness with increasing g. Negative g pushes blood toward the head (reddening). Light aircraft rarely reach these levels, but steep turns and pull-ups can cause greying.",
    reference: "TP 12880 AGK: aviation physiology, positive and negative g",
  },
  {
    id: 12,
    system: SYSTEM,
    q: "After extensive dental work under local anaesthetic, such as removing several wisdom teeth, the TC AIM suggests waiting before flying for at least",
    options: [
      "1 hour.",
      "24 hours.",
      "7 days.",
      "no time at all.",
    ],
    answer: 1,
    explain:
      "For local anaesthetics in minor work, side effects are usually over by the time the anaesthetic wears off, but after extensive procedures common sense suggests waiting at least 24 hours. After general or spinal anaesthesia, don't fly until your doctor says it's safe.",
    reference: "TC AIM AIR 3.12",
  },
  {
    id: 13,
    system: SYSTEM,
    q: "Exposure to loud engine noise over many hours without hearing protection can lead to",
    options: [
      "better hearing at high frequencies.",
      "no long-term effects at all.",
      "permanent hearing loss and fatigue.",
      "hypoxia from the vibration.",
    ],
    answer: 2,
    explain:
      "Long exposure to cockpit noise causes fatigue and, over time, permanent noise-induced hearing loss. A good headset (passive or active noise reduction) protects hearing and makes radio communication easier.",
    reference: "TP 12880 AGK: noise and vibration",
  },
  {
    id: 14,
    system: SYSTEM,
    q: "Smoking before or during flight reduces a pilot's altitude tolerance because",
    options: [
      "nicotine improves night vision.",
      "smoke cools the cockpit air.",
      "CO reduces the blood's oxygen capacity.",
      "it has no effect on oxygen transport.",
    ],
    answer: 2,
    explain:
      "Smokers carry several percent of their haemoglobin bound to carbon monoxide, so they experience hypoxia effects at lower altitudes than non-smokers. Smoking also impairs night vision.",
    reference: "TP 12880 AGK: effects of smoking and vaping; TC AIM AIR 3.2",
  },
  {
    id: 15,
    system: SYSTEM,
    q: "The 'DECIDE' model is a structured approach to",
    options: [
      "aeronautical decision-making.",
      "weight and balance calculations.",
      "standard radio phraseology.",
      "engine starting procedures.",
    ],
    answer: 0,
    explain:
      "DECIDE: Detect the change, Estimate the need to react, Choose a desired outcome, Identify actions, Do the best action, Evaluate the effect. Such models help pilots make good decisions under pressure.",
    reference: "TP 12880 AGK: the decision-making process",
  },
  {
    id: 16,
    system: SYSTEM,
    q: "Situational awareness means",
    options: [
      "knowing the aircraft's maintenance history.",
      "being able to fly without instruments.",
      "remembering every checklist item.",
      "an accurate picture of what's happening and next.",
    ],
    answer: 3,
    explain:
      "Situational awareness covers position, aircraft state, weather, traffic, fuel and time, and projecting ahead. It erodes with high workload, fatigue, distraction and fixation, so pilots should manage workload to protect it.",
    reference: "TP 12880 AGK: situational awareness",
  },
  {
    id: 17,
    system: SYSTEM,
    q: "Heavy reliance on a GPS moving map can lead to",
    options: [
      "better map-reading skills over time.",
      "complacency, and losing position if it fails.",
      "lower fuel burn on cross-country flights.",
      "fewer airspace infringements in every case.",
    ],
    answer: 1,
    explain:
      "Automation complacency means trusting the system without cross-checking, letting manual skills fade, or being unable to recover the picture when the system fails or is wrong. Keep cross-checking against the chart and the ground.",
    reference: "TP 12880 AGK: interaction with automation, EFBs and GNSS moving maps",
  },
  {
    id: 18,
    system: SYSTEM,
    q: "Checklists should be used",
    options: [
      "only during emergencies.",
      "only by student pilots.",
      "consistently, on every flight.",
      "only in unfamiliar aircraft.",
    ],
    answer: 2,
    explain:
      "Even experienced pilots miss items when distracted or rushed; many accidents (fuel selector, flaps, carb heat) come from skipped checks. Use checklists every time, and in an emergency, do the memory items and then confirm with the checklist.",
    reference: "TP 12880 AGK: correct uses of checklists and manuals",
  },
  {
    id: 19,
    system: SYSTEM,
    q: "Fatigue affects a pilot by",
    options: [
      "slowing reactions and degrading judgment.",
      "improving concentration late in a long day.",
      "only affecting physical strength.",
      "nothing, if the pilot drinks coffee.",
    ],
    answer: 0,
    explain:
      "Fatigue slows reactions, narrows attention, causes missed items and poorer decisions, and pilots are poor judges of their own fatigue. Caffeine masks it only briefly. Plan rest, and treat fatigue as a valid reason not to fly.",
    reference: "TP 12880 AGK: sleep and fatigue",
  },
  {
    id: 20,
    system: SYSTEM,
    q: "Chronic stress from personal problems (family, money, work) can affect flying because it",
    options: [
      "improves focus on the task at hand.",
      "reduces capacity for workload and decisions.",
      "only affects pilots on long flights.",
      "has no effect once the engine is started.",
    ],
    answer: 1,
    explain:
      "Stress takes up mental capacity, leaving less for the flying, especially when something goes wrong. It contributes to distraction and poor judgment. Recognize it (IMSAFE) and consider whether today is a good day to fly.",
    reference: "TP 12880 AGK: stress",
  },
];
