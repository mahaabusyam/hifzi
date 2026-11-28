import { mkdir, writeFile } from "node:fs/promises";

const PLACES = {
  makkah: "makki",
  meccan: "makki",
  madinah: "madani",
  medinan: "madani",
};

const res = await fetch("https://api.quran.com/api/v4/chapters?language=ar");
if (!res.ok) throw new Error(`فشل الطلب: HTTP ${res.status}`);
const { chapters } = await res.json();

const surahs = chapters.map((c) => {
  const place = PLACES[c.revelation_place];
  if (!place) {
    throw new Error(`قيمة غير متوقعة: ${c.revelation_place} (سورة ${c.id})`);
  }
  return {
    id: c.id,
    name: c.name_arabic,
    ayahCount: c.verses_count,
    place,
  };
});

const total = surahs.reduce((sum, s) => sum + s.ayahCount, 0);
if (surahs.length !== 114) throw new Error(`عدد السور ${surahs.length}`);
if (total !== 6236) throw new Error(`مجموع الآيات ${total}`);
if (!surahs.every((s, i) => s.id === i + 1)) throw new Error("ترتيب غير صحيح");

await mkdir("data", { recursive: true });
await writeFile("data/surahs.json", JSON.stringify(surahs, null, 2));
console.log(`تم: ${surahs.length} سورة، ${total} آية`);