import type { Question } from "../../types";
import { CANADA_TC_CPL_AIR_LAW_QUESTIONS } from "../categories/canada-tc-cpl/air-law";
import { CANADA_TC_CPL_NAVIGATION_QUESTIONS } from "../categories/canada-tc-cpl/navigation";
import { CANADA_TC_CPL_METEOROLOGY_QUESTIONS } from "../categories/canada-tc-cpl/meteorology";
import { CANADA_TC_CPL_AERONAUTICS_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge";
import { CANADA_TC_CPL_AIR_LAW_2_QUESTIONS } from "../categories/canada-tc-cpl/air-law-2";
import { CANADA_TC_CPL_NAVIGATION_2_QUESTIONS } from "../categories/canada-tc-cpl/navigation-2";
import { CANADA_TC_CPL_METEOROLOGY_2_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-2";
import { CANADA_TC_CPL_AERONAUTICS_2_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-2";
import { CANADA_TC_CPL_AIR_LAW_3_QUESTIONS } from "../categories/canada-tc-cpl/air-law-3";
import { CANADA_TC_CPL_NAVIGATION_3_QUESTIONS } from "../categories/canada-tc-cpl/navigation-3";
import { CANADA_TC_CPL_METEOROLOGY_3_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-3";
import { CANADA_TC_CPL_AERONAUTICS_3_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-3";
import { CANADA_TC_CPL_AIR_LAW_4_QUESTIONS } from "../categories/canada-tc-cpl/air-law-4";
import { CANADA_TC_CPL_NAVIGATION_4_QUESTIONS } from "../categories/canada-tc-cpl/navigation-4";
import { CANADA_TC_CPL_METEOROLOGY_4_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-4";
import { CANADA_TC_CPL_AERONAUTICS_4_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-4";
import { CANADA_TC_CPL_AIR_LAW_5_QUESTIONS } from "../categories/canada-tc-cpl/air-law-5";
import { CANADA_TC_CPL_NAVIGATION_5_QUESTIONS } from "../categories/canada-tc-cpl/navigation-5";
import { CANADA_TC_CPL_METEOROLOGY_5_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-5";
import { CANADA_TC_CPL_AERONAUTICS_5_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-5";
import { CANADA_TC_CPL_DIAGRAM_QUESTIONS } from "../categories/canada-tc-cpl/diagram-questions";
import { CANADA_TC_CPL_AIR_LAW_6_QUESTIONS } from "../categories/canada-tc-cpl/air-law-6";
import { CANADA_TC_CPL_NAVIGATION_6_QUESTIONS } from "../categories/canada-tc-cpl/navigation-6";
import { CANADA_TC_CPL_METEOROLOGY_6_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-6";
import { CANADA_TC_CPL_AERONAUTICS_6_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-6";
import { CANADA_TC_CPL_DIAGRAM_2_QUESTIONS } from "../categories/canada-tc-cpl/diagram-questions-2";
import { CANADA_TC_CPL_AIR_LAW_7_QUESTIONS } from "../categories/canada-tc-cpl/air-law-7";
import { CANADA_TC_CPL_NAVIGATION_7_QUESTIONS } from "../categories/canada-tc-cpl/navigation-7";
import { CANADA_TC_CPL_METEOROLOGY_7_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-7";
import { CANADA_TC_CPL_AERONAUTICS_7_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-7";
import { CANADA_TC_CPL_DIAGRAM_3_QUESTIONS } from "../categories/canada-tc-cpl/diagram-questions-3";
import { CANADA_TC_CPL_GFA_QUESTIONS } from "../categories/canada-tc-cpl/gfa-questions";
import { CANADA_TC_CPL_AIR_LAW_8_QUESTIONS } from "../categories/canada-tc-cpl/air-law-8";
import { CANADA_TC_CPL_NAVIGATION_8_QUESTIONS } from "../categories/canada-tc-cpl/navigation-8";
import { CANADA_TC_CPL_METEOROLOGY_8_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-8";
import { CANADA_TC_CPL_AERONAUTICS_8_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-8";
import { CANADA_TC_CPL_AIR_LAW_9_QUESTIONS } from "../categories/canada-tc-cpl/air-law-9";
import { CANADA_TC_CPL_NAVIGATION_9_QUESTIONS } from "../categories/canada-tc-cpl/navigation-9";
import { CANADA_TC_CPL_METEOROLOGY_9_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-9";
import { CANADA_TC_CPL_AERONAUTICS_9_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-9";
import { CANADA_TC_CPL_AIR_LAW_10_QUESTIONS } from "../categories/canada-tc-cpl/air-law-10";
import { CANADA_TC_CPL_NAVIGATION_10_QUESTIONS } from "../categories/canada-tc-cpl/navigation-10";
import { CANADA_TC_CPL_METEOROLOGY_10_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-10";
import { CANADA_TC_CPL_AERONAUTICS_10_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-10";
import { CANADA_TC_CPL_AIR_LAW_11_QUESTIONS } from "../categories/canada-tc-cpl/air-law-11";
import { CANADA_TC_CPL_NAVIGATION_11_QUESTIONS } from "../categories/canada-tc-cpl/navigation-11";
import { CANADA_TC_CPL_METEOROLOGY_11_QUESTIONS } from "../categories/canada-tc-cpl/meteorology-11";
import { CANADA_TC_CPL_AERONAUTICS_11_QUESTIONS } from "../categories/canada-tc-cpl/aeronautics-general-knowledge-11";

// One subject's questions, in display order. Kept in its own module so the
// main app can load each subject as a separate chunk on demand (see
// src/data/bank.ts) instead of shipping the whole bank on first paint.
// IDs are NOT assigned here -- see src/data/index.ts / bank.ts.
//
// Sections follow the four mandatory subject areas of Transport Canada's
// CPL written-exam guide (TP 12881, CPAER). Content targets the
// commercial-level material; the PPL bank covers the basics.
// Progress log and conventions: docs/canada-tc-cpl-progress.md
export const SUBJECT = "Canada TC CPL";

const questions: Question[] = [
  // Batch 1
  ...CANADA_TC_CPL_AIR_LAW_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_QUESTIONS,
  // Batch 2 (fatigue rules, TAF coding, wind problems, systems failures)
  ...CANADA_TC_CPL_AIR_LAW_2_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_2_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_2_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_2_QUESTIONS,
  // Batch 3 (VFR OTT, ADIZ, TSB reporting, VOR checks, turn performance, human factors)
  ...CANADA_TC_CPL_AIR_LAW_3_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_3_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_3_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_3_QUESTIONS,
  // Batch 4 (PAPI/ARCAL, emergencies, right of way, PNR/ETP, METAR/TAF/PIREP decoding, systems, winter ops)
  ...CANADA_TC_CPL_AIR_LAW_4_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_4_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_4_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_4_QUESTIONS,
  // Batch 5 (licensing, light signals, conversions, TC-style NOT questions)
  ...CANADA_TC_CPL_AIR_LAW_5_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_5_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_5_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_5_QUESTIONS,
  // Batch 5 diagram set (CG envelope, takeoff table, FB, GFA panel, isobars, route chart, RMI, HSI)
  ...CANADA_TC_CPL_DIAGRAM_QUESTIONS,
  // Batch 6 (general operating rules, documents, flight planning, cloud/humidity theory, emergencies)
  ...CANADA_TC_CPL_AIR_LAW_6_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_6_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_6_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_6_QUESTIONS,
  // Batch 6 diagram set (wind components, density altitude, landing table, nav log, TAF, METARs)
  ...CANADA_TC_CPL_DIAGRAM_2_QUESTIONS,
  // Batch 7 (TC-style re-angled questions, aerodynamics terms, fog types, radio aid limits)
  ...CANADA_TC_CPL_AIR_LAW_7_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_7_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_7_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_7_QUESTIONS,
  // Batch 7 diagram set (airspace cross-section, cruise table, temperature sounding)
  ...CANADA_TC_CPL_DIAGRAM_3_QUESTIONS,
  ...CANADA_TC_CPL_GFA_QUESTIONS,
  // Batch 9, files -8 (speed limits, altimeter regions, Class F, METAR remarks, mountain waves, aeromedical)
  ...CANADA_TC_CPL_AIR_LAW_8_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_8_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_8_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_8_QUESTIONS,
  // Batch 10, files -9 (aerodromes and lighting, radio and NAVAIDs, icing/SLD and CAT, fuel handling and wake)
  ...CANADA_TC_CPL_AIR_LAW_9_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_9_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_9_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_9_QUESTIONS,
  // Batch 11, files -10 (SAR and ELTs, GNSS/RNAV, Canadian weather services, ditching/glassy water/winter/lasers)
  ...CANADA_TC_CPL_AIR_LAW_10_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_10_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_10_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_10_QUESTIONS,
  // Batch 12, files -11 (licensing and survival signals, charts/publications/NOTAMs, PIREP turbulence and wind shear, fire extinguishers and altimeter)
  ...CANADA_TC_CPL_AIR_LAW_11_QUESTIONS,
  ...CANADA_TC_CPL_NAVIGATION_11_QUESTIONS,
  ...CANADA_TC_CPL_METEOROLOGY_11_QUESTIONS,
  ...CANADA_TC_CPL_AERONAUTICS_11_QUESTIONS,
  // New batches: APPEND below so existing question IDs never shift.
].map((q) => ({ ...q, subject: q.subject ?? SUBJECT }));

export default questions;
