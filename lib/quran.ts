import { readFile } from "node:fs/promises";
import path from "node:path";
import type { SurahContent } from "./types";

export async function getSurahContent(id: number): Promise<SurahContent> {
  "use cache";
  const file = path.join(process.cwd(), "data", "quran", `${id}.json`);
  return JSON.parse(await readFile(file, "utf8")) as SurahContent;
}