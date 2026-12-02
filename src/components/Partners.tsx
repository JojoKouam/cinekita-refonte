export default function Partners() {
  const partners = [
    { name: "McCann", logo: "McCann" },
    { name: "Itel", logo: "itel" },
    { name: "Netflix", logo: "NETFLIX" },
    { name: "Disney+", logo: "DISNEY+" },
    { name: "RMC Story", logo: "RMC STORY" },
    { name: "RMC Découverte", logo: "RMC DÉCOUVERTE" },
    { name: "Canal+ International", logo: "CANAL+ INTERNATIONAL" },
    { name: "Planète+", logo: "PLANÈTE+" }
  ];

  return (
    <section className="py-16 bg-white border-b border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
        <h3 className="text-xs font-bold tracking-widest text-gray-400 uppercase">
          Ils nous font confiance - Partenaires
        </h3>
      </div>

      {/* Conteneur du Slider */}
      <div className="flex space-x-16 animate-marquee whitespace-nowrap items-center">
        {/* On double la liste pour faire une boucle infinie fluide */}
        {[...partners, ...partners].map((partner, index) => (
          <div key={index} className="flex items-center justify-center min-w-[150px] grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
            <span className="text-xl md:text-2xl font-black tracking-tighter text-gray-800">
              {partner.logo}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}