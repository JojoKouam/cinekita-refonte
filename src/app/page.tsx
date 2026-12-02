import Hero from "@/components/Hero";
import DNA from "@/components/DNA";
import Stats from "@/components/Stats";
import References from "@/components/References";
import Partners from "@/components/Partners";
import Founder from "@/components/Founder";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <DNA />
      <Stats />
      <References />
      <Partners />
      <Founder />
      <Footer />
    </main>
  );
}