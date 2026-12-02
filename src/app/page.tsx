import Hero from "@/components/Hero";
import DNA from "@/components/DNA";
import Stats from "@/components/Stats";
import References from "@/components/References";
import Partners from "@/components/Partners";
import Founder from "@/components/Founder";
import Footer from "@/components/Footer";
import ScrollAnimation from "@/components/ScrollAnimation"; // <-- On importe notre animation

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-hidden">
      {/* Le Hero s'affiche direct */}
      <Hero />

      {/* Chaque section suivante apparaît en douceur au scroll */}
      <ScrollAnimation>
        <DNA />
      </ScrollAnimation>

      <ScrollAnimation>
        <Stats />
      </ScrollAnimation>

      <ScrollAnimation>
        <References />
      </ScrollAnimation>

      <ScrollAnimation>
        <Partners />
      </ScrollAnimation>

      <ScrollAnimation>
        <Founder />
      </ScrollAnimation>

      <Footer />
    </main>
  );
}