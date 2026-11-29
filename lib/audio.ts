// المصدر: mp3quran.net API v3 — القارئ 259 (أحمد النفيس)، حفص عن عاصم - مرتل
// تم التحقق من الرابط يدوياً بتاريخ 2026-11-29 (سورة 67 فقط)
export const AUDIO_BASE = "https://cdn.mp3quran.net/audio/ahmad-nufais/r1/";

export function audioUrl(surahId: number): string {
  return `${AUDIO_BASE}${String(surahId).padStart(3, "0")}.mp3`;
}

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const mm = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const ss = String(total % 60).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}