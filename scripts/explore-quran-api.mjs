const BASE = "https://api.quran.com/api/v4";

async function get(path) {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
  return res.json();
}

const { tafsirs } = await get("/resources/tafsirs");
console.log("--- التفاسير العربية ---");
for (const t of tafsirs) {
  if (t.language_name === "arabic") {
    console.log(t.id, "|", t.name, "|", t.author_name);
  }
}

const text = await get("/quran/verses/uthmani?chapter_number=112");
console.log("--- نص سورة 112 ---");
console.log(JSON.stringify(text, null, 2));