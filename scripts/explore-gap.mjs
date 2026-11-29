const url =
  "https://api.quran.com/api/v4/tafsirs/16/by_chapter/4?per_page=50&page=2";
const { tafsirs } = await (await fetch(url)).json();

const keys = tafsirs.map((t) => t.verse_key);
console.log("المفاتيح الموجودة من 63 إلى 72:");
console.log(keys.filter((k) => {
  const n = Number(k.split(":")[1]);
  return n >= 63 && n <= 72;
}).join("  "));

const t66 = tafsirs.find((t) => t.verse_key === "4:66");
const t69 = tafsirs.find((t) => t.verse_key === "4:69");
console.log("\nتفسير 4:66:\n", t66?.text);
console.log("\nتفسير 4:69:\n", t69?.text);