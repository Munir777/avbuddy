import type { Question } from "../../types";
import { CANADA_TC_PPL_AIR_LAW_QUESTIONS } from "../categories/canada-tc-ppl/air-law";
import { CANADA_TC_PPL_NAVIGATION_QUESTIONS } from "../categories/canada-tc-ppl/navigation";
import { CANADA_TC_PPL_METEOROLOGY_QUESTIONS } from "../categories/canada-tc-ppl/meteorology";
import { CANADA_TC_PPL_AERONAUTICS_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge";
import { CANADA_TC_PPL_AIR_LAW_2_QUESTIONS } from "../categories/canada-tc-ppl/air-law-2";
import { CANADA_TC_PPL_NAVIGATION_2_QUESTIONS } from "../categories/canada-tc-ppl/navigation-2";
import { CANADA_TC_PPL_METEOROLOGY_2_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-2";
import { CANADA_TC_PPL_AERONAUTICS_2_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-2";
import { CANADA_TC_PPL_AIR_LAW_3_QUESTIONS } from "../categories/canada-tc-ppl/air-law-3";
import { CANADA_TC_PPL_NAVIGATION_3_QUESTIONS } from "../categories/canada-tc-ppl/navigation-3";
import { CANADA_TC_PPL_METEOROLOGY_3_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-3";
import { CANADA_TC_PPL_AERONAUTICS_3_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-3";
import { CANADA_TC_PPL_DIAGRAM_QUESTIONS } from "../categories/canada-tc-ppl/diagram-questions";
import { CANADA_TC_PPL_AIR_LAW_4_QUESTIONS } from "../categories/canada-tc-ppl/air-law-4";
import { CANADA_TC_PPL_NAVIGATION_4_QUESTIONS } from "../categories/canada-tc-ppl/navigation-4";
import { CANADA_TC_PPL_METEOROLOGY_4_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-4";
import { CANADA_TC_PPL_AERONAUTICS_4_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-4";
import { CANADA_TC_PPL_AIR_LAW_5_QUESTIONS } from "../categories/canada-tc-ppl/air-law-5";
import { CANADA_TC_PPL_NAVIGATION_5_QUESTIONS } from "../categories/canada-tc-ppl/navigation-5";
import { CANADA_TC_PPL_METEOROLOGY_5_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-5";
import { CANADA_TC_PPL_AERONAUTICS_5_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-5";
import { CANADA_TC_PPL_AIR_LAW_6_QUESTIONS } from "../categories/canada-tc-ppl/air-law-6";
import { CANADA_TC_PPL_NAVIGATION_6_QUESTIONS } from "../categories/canada-tc-ppl/navigation-6";
import { CANADA_TC_PPL_METEOROLOGY_6_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-6";
import { CANADA_TC_PPL_AERONAUTICS_6_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-6";
import { CANADA_TC_PPL_NAVIGATION_7_QUESTIONS } from "../categories/canada-tc-ppl/navigation-7";
import { CANADA_TC_PPL_METEOROLOGY_7_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-7";
import { CANADA_TC_PPL_AERONAUTICS_7_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-7";
import { CANADA_TC_PPL_DIAGRAM_2_QUESTIONS } from "../categories/canada-tc-ppl/diagram-questions-2";
import { CANADA_TC_PPL_AIR_LAW_8_QUESTIONS } from "../categories/canada-tc-ppl/air-law-8";
import { CANADA_TC_PPL_NAVIGATION_8_QUESTIONS } from "../categories/canada-tc-ppl/navigation-8";
import { CANADA_TC_PPL_METEOROLOGY_8_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-8";
import { CANADA_TC_PPL_AERONAUTICS_8_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-8";
import { CANADA_TC_PPL_AIR_LAW_9_QUESTIONS } from "../categories/canada-tc-ppl/air-law-9";
import { CANADA_TC_PPL_NAVIGATION_9_QUESTIONS } from "../categories/canada-tc-ppl/navigation-9";
import { CANADA_TC_PPL_METEOROLOGY_9_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-9";
import { CANADA_TC_PPL_AERONAUTICS_9_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-9";
import { CANADA_TC_PPL_AIR_LAW_10_QUESTIONS } from "../categories/canada-tc-ppl/air-law-10";
import { CANADA_TC_PPL_NAVIGATION_10_QUESTIONS } from "../categories/canada-tc-ppl/navigation-10";
import { CANADA_TC_PPL_METEOROLOGY_10_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-10";
import { CANADA_TC_PPL_AERONAUTICS_10_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-10";

// One subject's questions, in display order. Kept in its own module so the
// main app can load each subject as a separate chunk on demand (see
// src/data/bank.ts) instead of shipping the whole bank on first paint.
// IDs are NOT assigned here -- see src/data/index.ts / bank.ts.
//
// Sections follow the four mandatory subject areas of Transport Canada's
// PPL written-exam guide (TP 12880).
// Progress log and conventions: docs/canada-tc-ppl-progress.md
export const SUBJECT = "Canada TC PPL";

const questions: Question[] = [
  ...CANADA_TC_PPL_AIR_LAW_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_QUESTIONS,
  // Batch 2 (appended after batch 1 so existing question IDs never shift)
  ...CANADA_TC_PPL_AIR_LAW_2_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_2_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_2_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_2_QUESTIONS,
  // Batch 3, plus diagram questions (original SVGs in public/diagrams/ppl-*)
  ...CANADA_TC_PPL_AIR_LAW_3_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_3_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_3_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_3_QUESTIONS,
  ...CANADA_TC_PPL_DIAGRAM_QUESTIONS,
  // Batch 4 (chart, compass card, airspace and performance-table diagrams included)
  ...CANADA_TC_PPL_AIR_LAW_4_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_4_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_4_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_4_QUESTIONS,
  // Batch 5 (route chart and drift-line diagrams included)
  ...CANADA_TC_PPL_AIR_LAW_5_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_5_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_5_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_5_QUESTIONS,
  // Batch 6 (CG envelope and crosswind chart diagrams included)
  ...CANADA_TC_PPL_AIR_LAW_6_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_6_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_6_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_6_QUESTIONS,
  // Batch 7 (altimeter faces, density altitude chart, nav log, HI)
  ...CANADA_TC_PPL_NAVIGATION_7_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_7_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_7_QUESTIONS,
  ...CANADA_TC_PPL_DIAGRAM_2_QUESTIONS,
  // Batch 8 (VOR indicator diagrams included)
  ...CANADA_TC_PPL_AIR_LAW_8_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_8_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_8_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_8_QUESTIONS,
  // Batch 9 (airside sign diagrams included)
  ...CANADA_TC_PPL_AIR_LAW_9_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_9_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_9_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_9_QUESTIONS,
  // Batch 10 (core facts asked a second way, TC style)
  ...CANADA_TC_PPL_AIR_LAW_10_QUESTIONS,
  ...CANADA_TC_PPL_NAVIGATION_10_QUESTIONS,
  ...CANADA_TC_PPL_METEOROLOGY_10_QUESTIONS,
  ...CANADA_TC_PPL_AERONAUTICS_10_QUESTIONS,
].map((q) => ({ ...q, subject: q.subject ?? SUBJECT }));

export default questions;
