import Hero from "@/components/Hero";
import DNA from "@/components/DNA";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <DNA />
      <Stats />
    </main>
  );
}