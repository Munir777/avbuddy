import { SUBJECTS, SUBJECT_META, SYSTEMS_BY_SUBJECT, QUESTIONS } from "../data";
import type { Question } from "../types";

// Slugs for the public /library URLs. Deterministic and derived straight
// from the live question bank -- add a new subject or category anywhere in
// src/data and it shows up here automatically, no manual list to update.
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface LibraryCategory {
  subjectName: string;
  subjectSlug: string;
  system: string;
  slug: string;
  questionCount: number;
}

export interface LibrarySubject {
  name: string;
  slug: string;
  blurb: string;
  accent: string;
  questionCount: number;
  categories: LibraryCategory[];
}

function questionsForSubject(subjectName: string): Question[] {
  return QUESTIONS.filter((q) => (q.subject ?? "A320 Systems") === subjectName);
}

export function getLibrarySubjects(): LibrarySubject[] {
  return SUBJECTS.map((name) => {
    const meta = SUBJECT_META[name];
    const subjectSlug = slugify(name);
    const subjectQuestions = questionsForSubject(name);
    const systems = SYSTEMS_BY_SUBJECT[name].filter((s) => s !== "All");
    const categories: LibraryCategory[] = systems.map((system) => ({
      subjectName: name,
      subjectSlug,
      system,
      slug: slugify(system),
      questionCount: subjectQuestions.filter((q) => q.system === system).length,
    }));
    return {
      name,
      slug: subjectSlug,
      blurb: meta.blurb,
      accent: meta.accent,
      questionCount: subjectQuestions.length,
      categories,
    };
  });
}

export function findLibrarySubject(subjectSlug: string): LibrarySubject | undefined {
  return getLibrarySubjects().find((s) => s.slug === subjectSlug);
}

export function findLibraryCategory(subjectSlug: string, systemSlug: string): LibraryCategory | undefined {
  return findLibrarySubject(subjectSlug)?.categories.find((c) => c.slug === systemSlug);
}

// A small, deterministic, evenly-spaced sample -- representative of the
// full category rather than always the first N, and stable across rebuilds
// so the page's indexed content doesn't shuffle every deploy.
export function getSampleQuestions(subjectName: string, system: string, sampleSize = 8): Question[] {
  const pool = questionsForSubject(subjectName).filter((q) => q.system === system);
  if (pool.length <= sampleSize) return pool;
  const step = pool.length / sampleSize;
  const sample: Question[] = [];
  for (let i = 0; i < sampleSize; i++) {
    sample.push(pool[Math.floor(i * step)]);
  }
  return sample;
}

// Subjects whose every question gets its own public, crawlable page at
// /library/:subjectSlug/:systemSlug/:questionSlug. Question slugs come from
// the question text (not the numeric id, which shifts whenever a subject
// earlier in SUBJECT_BANKS grows), so URLs stay stable across releases as
// long as a question's wording doesn't change.
export const QUESTION_PAGE_SUBJECTS = new Set<string>(["Canada TC PPL"]);

export function hasQuestionPages(subjectName: string): boolean {
  return QUESTION_PAGE_SUBJECTS.has(subjectName);
}

export interface LibraryQuestion {
  question: Question;
  slug: string;
  index: number; // position within its category (0-based)
}

function stemSlug(text: string): string {
  const full = slugify(text);
  if (full.length <= 80) return full;
  const cut = full.slice(0, 80);
  return cut.slice(0, cut.lastIndexOf("-") > 40 ? cut.lastIndexOf("-") : 80);
}

const categoryQuestionCache = new Map<string, LibraryQuestion[]>();

// All questions of a category, in bank order, each with a unique slug.
// Identical stems (e.g. several "altimeter shown" diagram questions) get
// -2, -3 ... suffixes in order of appearance.
export function getCategoryQuestions(subjectName: string, system: string): LibraryQuestion[] {
  const key = `${subjectName}\u0000${system}`;
  const cached = categoryQuestionCache.get(key);
  if (cached) return cached;
  const seen = new Map<string, number>();
  const list = questionsForSubject(subjectName)
    .filter((q) => q.system === system)
    .map((question, index) => {
      const base = stemSlug(question.q) || `question-${index + 1}`;
      const n = (seen.get(base) ?? 0) + 1;
      seen.set(base, n);
      return { question, slug: n === 1 ? base : `${base}-${n}`, index };
    });
  categoryQuestionCache.set(key, list);
  return list;
}

export function findLibraryQuestion(
  subjectSlug: string,
  systemSlug: string,
  questionSlug: string
): { category: LibraryCategory; item: LibraryQuestion; all: LibraryQuestion[] } | undefined {
  const category = findLibraryCategory(subjectSlug, systemSlug);
  if (!category || !hasQuestionPages(category.subjectName)) return undefined;
  const all = getCategoryQuestions(category.subjectName, category.system);
  const item = all.find((x) => x.slug === questionSlug);
  return item ? { category, item, all } : undefined;
}

export function questionPath(category: LibraryCategory, item: LibraryQuestion): string {
  return `/library/${category.subjectSlug}/${category.slug}/${item.slug}`;
}

// How people actually search for each exam (Bing/Google keyword research:
// the ranking pages all say "Question Bank" / "Type Rating", exam names like
// SAMRA/SARON, "ATP written") -- used for page titles, descriptions and
// headings so each Library page matches those searches. `refs` describes
// what the explanations cite, accurately per subject.
interface SubjectSeo {
  short: string; // prefix for a category, e.g. "A320" -> "A320 Hydraulic System"
  bankName: string; // e.g. "A320 Question Bank"
  tagline: string; // what the bank is for
  shortTagline: string; // compact version for category-page titles
  refs: string; // what explanations are backed by
}

const SUBJECT_SEO: Record<string, SubjectSeo> = {
  "A320 Systems": {
    short: "A320",
    bankName: "A320 Question Bank",
    tagline: "Type Rating & Technical Interview Practice",
    shortTagline: "Type Rating Prep",
    refs: "explanations and FCOM-based references",
  },
  "737 MAX 8": {
    short: "737 MAX",
    bankName: "737 MAX Question Bank",
    tagline: "Type Rating & Systems Practice",
    shortTagline: "Type Rating Prep",
    refs: "explanations",
  },
  "ATPL General Knowledge": {
    short: "ATPL",
    bankName: "ATPL Question Bank",
    tagline: "ATPL Theory & Airline Interview Practice",
    shortTagline: "ATPL Exam Prep",
    refs: "explanations",
  },
  "FAA ATP": {
    short: "FAA ATP",
    bankName: "FAA ATP Written Test Questions",
    tagline: "ATP Knowledge Test Practice",
    shortTagline: "ATP Written Prep",
    refs: "explanations and 14 CFR references",
  },
  "Canada TC ATPL": {
    short: "SAMRA/SARON",
    bankName: "SAMRA & SARON Practice Questions",
    tagline: "Transport Canada ATPL Exam Prep",
    shortTagline: "TC ATPL Exam Prep",
    refs: "explanations and CARs / TC AIM references",
  },
  "Canada TC PPL": {
    short: "TC PPL",
    bankName: "Transport Canada PPL Practice Questions",
    tagline: "Private Pilot Licence Written Exam Prep",
    shortTagline: "TC PPL Exam Prep",
    refs: "explanations and CARs / TC AIM references",
  },
  "Canada TC CPL": {
    short: "TC CPL",
    bankName: "Transport Canada CPL Practice Questions",
    tagline: "Commercial Pilot Licence Written Exam Prep",
    shortTagline: "TC CPL Exam Prep",
    refs: "explanations and CARs / TC AIM references",
  },
};

export function subjectSeo(subjectName: string): SubjectSeo {
  return (
    SUBJECT_SEO[subjectName] ?? {
      short: subjectName,
      bankName: `${subjectName} Question Bank`,
      tagline: "Practice Questions",
      shortTagline: "Practice",
      refs: "explanations",
    }
  );
}
