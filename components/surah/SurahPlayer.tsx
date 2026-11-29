"use client";

import { useEffect, useRef, useState } from "react";
import { AudioLines, Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { audioUrl, formatTime } from "@/lib/audio";

type Status = "idle" | "loading" | "ready" | "error";

const BTN =
  "inline-flex min-h-10 items-center gap-1 rounded-control px-5 text-sm font-bold transition-colors duration-150";

export default function SurahPlayer({ surahId }: { surahId: number }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);

    useEffect(() => {
    const audio = audioRef.current;
    return () => {
      audio?.pause();
    };
  }, []);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setStatus((s) => (s === "ready" ? s : "loading"));
    try {
      await audio.play();
    } catch (e) {
      if (e instanceof DOMException && e.name === "AbortError") return;
      setStatus("error");
    }
  }

  function retry() {
    const audio = audioRef.current;
    if (!audio) return;
    setStatus("loading");
    audio.load();
    void toggle();
  }

  function replay() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrent(0);
    if (audio.paused) void toggle();
  }

  function seek(value: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = value;
    setCurrent(value);
  }

  const statusText =
    status === "error"
      ? "تعذّر تحميل التلاوة. تحقق من الاتصال بالإنترنت."
      : status === "loading"
        ? "جاري تحميل التلاوة..."
        : status === "idle"
          ? "جاهز للتشغيل (يتطلب اتصالاً بالإنترنت)"
          : playing
            ? "جاري التشغيل"
            : "متوقف مؤقتاً";

  return (
    <section
      aria-label="تلاوة السورة"
      className="flex flex-col gap-4 rounded-md border border-outline-variant bg-surface-low p-4 sm:p-5"
    >
      <audio
        ref={audioRef}
        src={audioUrl(surahId)}
        preload="none"
        onPlaying={() => {
          setPlaying(true);
          setStatus("ready");
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onWaiting={() => setStatus("loading")}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onError={() => {
          setPlaying(false);
          setStatus("error");
        }}
      />

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-on-primary">
            <AudioLines size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="font-bold">تلاوة القارئ: أحمد النفيس</p>
            <p role="status" className="text-xs text-on-surface-variant">
              {statusText}
            </p>
          </div>
        </div>
        <span
          dir="ltr"
          className="text-xs text-on-surface-variant tabular-nums"
        >
          {formatTime(current)} / {duration ? formatTime(duration) : "--:--"}
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={duration || 0}
        step={1}
        value={Math.min(current, duration || 0)}
        disabled={!duration}
        onChange={(e) => seek(Number(e.target.value))}
        aria-label="شريط تقدم التلاوة"
        aria-valuetext={`${formatTime(current)} من ${formatTime(duration)}`}
        className="w-full cursor-pointer accent-primary disabled:cursor-default disabled:opacity-50"
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {status === "error" ? (
            <button
              type="button"
              onClick={retry}
              className={`${BTN} bg-primary text-on-primary hover:bg-primary-container`}
            >
              <RotateCcw size={18} aria-hidden="true" />
              أعد المحاولة
            </button>
          ) : (
            <button
              type="button"
              onClick={toggle}
              className={`${BTN} bg-primary text-on-primary hover:bg-primary-container`}
            >
              {playing ? (
                <Pause size={20} aria-hidden="true" />
              ) : (
                <Play size={20} aria-hidden="true" />
              )}
              {playing ? "إيقاف مؤقت" : "تشغيل"}
            </button>
          )}
          <button
            type="button"
            onClick={replay}
            disabled={status === "idle" || status === "error"}
            aria-label="إعادة الاستماع من البداية"
            className={`${BTN} border border-outline-variant bg-surface-lowest text-on-surface hover:bg-surface-container disabled:opacity-50`}
          >
            <RotateCcw size={18} aria-hidden="true" />
            إعادة
          </button>
        </div>

        <label className="flex items-center gap-2">
          <Volume2
            size={18}
            className="text-on-surface-variant"
            aria-hidden="true"
          />
          <span className="sr-only">مستوى الصوت</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            className="w-24 cursor-pointer accent-primary"
          />
        </label>
      </div>
    </section>
  );
}