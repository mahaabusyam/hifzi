const BASE = "https://api.quran.com/api/v4";

async function show(label, path) {
  console.log(`\n--- ${label}: ${path}`);
  try {
    const res = await fetch(`${BASE}${path}`);
    console.log("HTTP", res.status);
    const data = await res.json();
    console.log(JSON.stringify(data, null, 2).slice(0, 900));
  } catch (e) {
    console.log("خطأ:", e.message);
  }
}

await show("الطريقة 1", "/quran/tafsirs/16?chapter_number=112");
await show("الطريقة 2", "/tafsirs/16/by_chapter/112");