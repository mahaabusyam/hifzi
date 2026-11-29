import { mkdir, readFile, writeFile } from "node:fs/promises";

const BASE = "https://api.quran.com/api/v4";
const TAFSIR_ID = 16; // التفسير الميسّر
const surahs = JSON.parse(await readFile("data/surahs.json", "utf8"));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const TAG = /<[^>]*>/g;

async function get(path) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(`${BASE}${path}`);
      if (res.ok) return await res.json();
      if (res.status !== 429 && res.status < 500) {
        const err = new Error(`${path} → HTTP ${res.status}`);
        err.fatal = true;
        throw err;
      }
    } catch (e) {
      if (e.fatal) throw e;
    }
    await sleep(1500 * attempt);
  }
  throw new Error(`فشل بعد عدة محاولات: ${path}`);
}

async function getTafsir(surahId, expected) {
  const all = [];
  for (let page = 1; all.length < expected; page++) {
    const data = await get(
      `/tafsirs/${TAFSIR_ID}/by_chapter/${surahId}?per_page=50&page=${page}`,
    );
    if (!Array.isArray(data.tafsirs)) {
      throw new Error(`شكل الرد غير متوقع (سورة ${surahId}، صفحة ${page})`);
    }
    if (data.tafsirs.length === 0) break;
    all.push(...data.tafsirs);
  }
  return all;
}

await mkdir("public/quran", { recursive: true });
const grouped = [];

for (const surah of surahs) {
  const [textRes, tafsirs] = await Promise.all([
    get(`/quran/verses/uthmani?chapter_number=${surah.id}`),
    getTafsir(surah.id, surah.ayahCount),
  ]);

  if (!Array.isArray(textRes.verses)) {
    throw new Error(`شكل النص غير متوقع (سورة ${surah.id})`);
  }
  if (textRes.verses.length !== surah.ayahCount) {
    throw new Error(
      `عدد آيات ${surah.id}: ${textRes.verses.length} بدل ${surah.ayahCount}`,
    );
  }

  const tafsirByKey = new Map();
  for (const t of tafsirs) {
    tafsirByKey.set(t.verse_key, t.text.replace(TAG, "").trim());
  }

  const ayahs = [];
  let lastWithTafsir = null;

  textRes.verses.forEach((v, i) => {
    const n = i + 1;
    if (v.verse_key !== `${surah.id}:${n}`) {
      throw new Error(`ترتيب غير صحيح: ${v.verse_key}`);
    }
    const text = v.text_uthmani.trim();
    const own = tafsirByKey.get(v.verse_key);

    if (own) {
      lastWithTafsir = n;
      ayahs.push({ n, text, tafsir: own });
      return;
    }
    if (lastWithTafsir === null) {
      throw new Error(`سورة ${surah.id}: الآية ${n} بدون تفسير ولا آية سابقة تشرحها`);
    }
    ayahs.push({ n, text, tafsir: null, tafsirFrom: lastWithTafsir });
    grouped.push(`${surah.id}:${n} -> ${surah.id}:${lastWithTafsir}`);
  });

  await writeFile(
    `public/quran/${surah.id}.json`,
    JSON.stringify({ id: surah.id, ayahs }),
  );
  if (surah.id % 10 === 0 || surah.id === 114) {
    console.log(`تم حتى سورة ${surah.id}`);
  }
  await sleep(300);
}

await writeFile("data/grouped-report.txt", grouped.join("\n"));
console.log(`انتهى: 114 سورة. آيات مجمّعة مع تفسير سابق: ${grouped.length}`);
console.log("التفاصيل في data/grouped-report.txt");