const API = "https://mp3quran.net/api/v3/reciters?language=ar";

const res = await fetch(API);
if (!res.ok) throw new Error(`فشل الطلب: HTTP ${res.status}`);
const { reciters } = await res.json();

const matches = reciters.filter((r) => r.name.includes("نفيس"));
console.log("عدد القراء المطابقين:", matches.length);

for (const r of matches) {
  console.log(`\n${r.id} | ${r.name}`);
  for (const m of r.moshaf) {
    const has67 = m.surah_list.split(",").includes("67");
    console.log(" -", m.id, "|", m.name, "|", m.server, "| سور:", m.surah_total, "| فيها 67:", has67);
  }
}

const moshaf = matches
  .flatMap((r) => r.moshaf)
  .find((m) => m.name.includes("حفص") && m.surah_list.split(",").includes("67"));

if (!moshaf) {
  console.log("\nما لقينا رواية حفص فيها سورة 67");
} else {
  const url = `${moshaf.server}067.mp3`;
  const head = await fetch(url, { method: "HEAD" });
  const bytes = Number(head.headers.get("content-length"));
  console.log("\nHEAD", url);
  console.log("status:", head.status);
  console.log("type:", head.headers.get("content-type"));
  console.log("size MB:", (bytes / 1e6).toFixed(1));
  console.log("accept-ranges:", head.headers.get("accept-ranges"));
}