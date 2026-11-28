import ActivityCard from "@/components/home/ActivityCard";
import HeroSection from "@/components/home/HeroSection";
import ReviewCard from "@/components/home/ReviewCard";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-8 sm:px-6">
      <HeroSection />
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <ReviewCard />
        <ActivityCard />
      </section>
    </main>
  );
}