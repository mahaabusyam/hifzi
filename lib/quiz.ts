import { normalizeArabic } from "./arabic";
import type { Ayah } from "./types";

export type QuizMode = "choice" | "write";
type Rng = () => number;

export interface Question {
  n: number;
  prompt: string;
  missing: string;
  full: string;
  choices: string[];
  hint: string;
}

export interface QuizOptions {
  ayahs: Ayah[];
  candidates: number[];
  count: number;
  mode: QuizMode;
  rng?: Rng;
}

const MARK_ONLY = /^[\u06D6-\u06ED]+$/;

function isMark(token: string): boolean {
  return MARK_ONLY.test(token);
}

export function canon(text: string): string {
  return normalizeArabic(text)
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ء/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .join(" ");
}

export function shuffle<T>(items: readonly T[], rng: Rng = Math.random): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

interface Split {
  head: string;
  tail: string;
  hidden: number;
}

function splitAyah(text: string, hide?: number): Split | null {
  const tokens = text.split(/\s+/).filter(Boolean);
  const wordCount = tokens.filter((t) => !isMark(t)).length;
  if (wordCount < 3) return null;

  const hidden = hide ?? Math.min(4, Math.max(1, Math.round(wordCount / 4)));
  if (hidden >= wordCount) return null;

  let seen = 0;
  let start = tokens.length;
  while (start > 0 && seen < hidden) {
    start--;
    if (!isMark(tokens[start])) seen++;
  }

  return {
    head: tokens.slice(0, start).join(" "),
    tail: tokens.slice(start).join(" "),
    hidden,
  };
}

function collectDistractors(
  ayahs: Ayah[],
  ownN: number,
  correct: string,
  hidden: number,
  rng: Rng,
): string[] {
  const seen = new Set([canon(correct)]);
  const result: string[] = [];

  for (const other of shuffle(ayahs, rng)) {
    if (other.n === ownN) continue;
    const split = splitAyah(other.text, hidden);
    if (!split) continue;
    const key = canon(split.tail);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(split.tail);
    if (result.length === 3) break;
  }
  return result;
}

function makeQuestion(
  ayah: Ayah,
  ayahs: Ayah[],
  mode: QuizMode,
  rng: Rng,
): Question | null {
  const split = splitAyah(ayah.text);
  if (!split) return null;

  let choices: string[] = [];
  if (mode === "choice") {
    const wrong = collectDistractors(ayahs, ayah.n, split.tail, split.hidden, rng);
    if (wrong.length < 2) return null;
    choices = shuffle([split.tail, ...wrong], rng);
  }

  const letter = canon(split.tail)[0] ?? "";
  return {
    n: ayah.n,
    prompt: `${split.head} ...`,
    missing: split.tail,
    full: ayah.text,
    choices,
    hint: `تبدأ التكملة بحرف «${letter}» وعدد كلماتها: ${split.hidden}`,
  };
}

export function buildQuiz({
  ayahs,
  candidates,
  count,
  mode,
  rng = Math.random,
}: QuizOptions): Question[] {
  const result: Question[] = [];
  for (const n of shuffle(candidates, rng)) {
    const ayah = ayahs[n - 1];
    const question = ayah ? makeQuestion(ayah, ayahs, mode, rng) : null;
    if (question) result.push(question);
    if (result.length === count) break;
  }
  return result;
}

export function isCorrect(input: string, missing: string): boolean {
  const answer = canon(input);
  return answer !== "" && answer === canon(missing);
}