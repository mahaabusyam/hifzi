import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildQuiz, canon, isCorrect } from "./quiz";
import type { Ayah, SurahContent } from "./types";

function loadSurah(id: number): Ayah[] {
  const file = readFileSync(`public/quran/${id}.json`, "utf8");
  return (JSON.parse(file) as SurahContent).ayahs;
}

// مولّد أرقام عشوائية ثابت: نفس البذرة تعطي نفس النتيجة دائماً
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe("canon و isCorrect", () => {
  it("يتجاهل التشكيل وأشكال الألف والهمزة", () => {
    expect(canon("ٱلرَّحْمَـٰنِ")).toBe(canon("الرحمن"));
    expect(canon("ءَامَنُوا۟")).toBe(canon("آمنوا"));
  });

  it("يقبل الجواب الكامل فقط", () => {
    expect(isCorrect("قدير", "قَدِيرٌ")).toBe(true);
    expect(isCorrect("", "قَدِيرٌ")).toBe(false);
    expect(isCorrect("عليم", "قَدِيرٌ")).toBe(false);
    expect(isCorrect("عمل", "عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ")).toBe(false);
  });
});

describe("buildQuiz", () => {
  it("يستخدم الآيات المرشحة فقط ويحترم العدد", () => {
    const ayahs = loadSurah(67);
    const result = buildQuiz({
      ayahs,
      candidates: [1, 2, 3],
      count: 2,
      mode: "write",
      rng: seeded(1),
    });
    expect(result.length).toBe(2);
    expect(result.every((q) => [1, 2, 3].includes(q.n))).toBe(true);
  });

  it("يعمل على كل آيات القرآن بدون أخطاء", () => {
    const failures: string[] = [];
    let total = 0;
    let writable = 0;
    let choosable = 0;

    for (let id = 1; id <= 114; id++) {
      const ayahs = loadSurah(id);
      const candidates = ayahs.map((a) => a.n);
      total += ayahs.length;

      const write = buildQuiz({
        ayahs, candidates, count: ayahs.length, mode: "write", rng: seeded(id),
      });
      const choice = buildQuiz({
        ayahs, candidates, count: ayahs.length, mode: "choice", rng: seeded(id),
      });
      writable += write.length;
      choosable += choice.length;

      for (const q of [...write, ...choice]) {
        const key = `${id}:${q.n}`;
        const original = ayahs[q.n - 1].text.split(/\s+/).join(" ");
        const head = q.prompt.replace(/ \.\.\.$/, "");
        if (`${head} ${q.missing}` !== original) failures.push(`${key} split`);
        if (!head || !q.missing) failures.push(`${key} empty`);
        if (!isCorrect(q.missing, q.missing)) failures.push(`${key} self`);
      }

      for (const q of choice) {
        const key = `${id}:${q.n}`;
        const keys = q.choices.map(canon);
        if (new Set(keys).size !== keys.length) failures.push(`${key} duplicate`);
        if (q.choices.length < 3 || q.choices.length > 4) {
          failures.push(`${key} count=${q.choices.length}`);
        }
        const right = q.choices.filter((c) => isCorrect(c, q.missing)).length;
        if (right !== 1) failures.push(`${key} correct=${right}`);
      }
    }

    console.log(
      `آيات: ${total} | تصلح للكتابة: ${writable} | تصلح للاختيارات: ${choosable}`,
    );
    expect(failures.slice(0, 20)).toEqual([]);
  });
});