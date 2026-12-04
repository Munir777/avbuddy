import type { Question } from "../../types";
import { CANADA_TC_PPL_AIR_LAW_QUESTIONS } from "../categories/canada-tc-ppl/air-law";
import { CANADA_TC_PPL_NAVIGATION_QUESTIONS } from "../categories/canada-tc-ppl/navigation";
import { CANADA_TC_PPL_METEOROLOGY_QUESTIONS } from "../categories/canada-tc-ppl/meteorology";
import { CANADA_TC_PPL_AERONAUTICS_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge";
import { CANADA_TC_PPL_AIR_LAW_2_QUESTIONS } from "../categories/canada-tc-ppl/air-law-2";
import { CANADA_TC_PPL_NAVIGATION_2_QUESTIONS } from "../categories/canada-tc-ppl/navigation-2";
import { CANADA_TC_PPL_METEOROLOGY_2_QUESTIONS } from "../categories/canada-tc-ppl/meteorology-2";
import { CANADA_TC_PPL_AERONAUTICS_2_QUESTIONS } from "../categories/canada-tc-ppl/aeronautics-general-knowledge-2";

// One subject's questions, in display order. Kept in its own module so the
// main app can load each subject as a separate chunk on demand (see
// src/data/bank.ts) instead of shipping the whole bank on first paint.
// IDs are NOT assigned here -- see src/data/index.ts / bank.ts.
//
// Sections follow the four mandatory subject areas of Transport Canada's
// PPL written-exam guide (TP 12880).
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
].map((q) => ({ ...q, subject: q.subject ?? SUBJECT }));

export default questions;
