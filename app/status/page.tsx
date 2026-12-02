import type { Metadata } from "next";
import StatusReport from "@/components/pwa/StatusReport";

export const metadata: Metadata = {
  title: "حالة التطبيق",
};

export default function StatusPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-bold">حالة التطبيق</h1>
      <StatusReport />
    </main>
  );
}