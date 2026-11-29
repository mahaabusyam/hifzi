import type { Ayah } from "@/lib/types";
import AyahCard from "./AyahCard";

interface AyahListProps {
  surahId: number;
  ayahs: Pick<Ayah, "n" | "text">[];
}

export default function AyahList({ surahId, ayahs }: AyahListProps) {
  return (
    <section aria-label="آيات السورة" className="flex flex-col gap-4">
      {ayahs.map((a) => (
        <AyahCard key={a.n} surahId={surahId} n={a.n} text={a.text} />
      ))}
    </section>
  );
}