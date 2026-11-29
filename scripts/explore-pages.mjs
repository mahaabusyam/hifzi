const BASE = "https://api.quran.com/api/v4";

for (const q of ["per_page=50&page=1", "per_page=50&page=2", ""]) {
  const res = await fetch(`${BASE}/tafsirs/16/by_chapter/2?${q}`);
  const data = await res.json();
  console.log(`\n--- ${q || "بدون معاملات"} → HTTP ${res.status}`);
  console.log("عدد التفاسير:", data.tafsirs?.length);
  console.log(
    "أول مفتاح:",
    data.tafsirs?.[0]?.verse_key,
    "| آخر مفتاح:",
    data.tafsirs?.at(-1)?.verse_key,
  );
  console.log("meta:", JSON.stringify(data.meta));
}