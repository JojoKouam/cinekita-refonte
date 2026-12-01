"use client"; // Indique que ce composant est interactif (côté client)

import { useState, useEffect } from "react";

export default function Hero() {
  // 1. Notre liste de slogans qu'on veut faire défiler
  const slogans = [
    { fr: "et que chaque film", en: "and each movie" },
    { fr: "est unique", en: "is unique" },
    { fr: "laisse une trace", en: "leaves a trace" }
  ];

  // 2. Le State pour retenir l'index du slogan actuel (commence à 0)
  const [currentIndex, setCurrentIndex] = useState(0);

  // 3. Un effet pour changer de slogan toutes les 4 secondes automatiquement
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slogans.length);
    }, 4000); // Change toutes les 4000ms (4 secondes)

    return () => clearInterval(interval); // Nettoyage
  }, [slogans.length]);

  return (
    <section className="relative w-full h-[85vh] bg-black flex items-center justify-center overflow-hidden">
      
      {/* --- FOND VIDÉO --- */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          {/* Mets ici le lien ou le chemin de ta vraie vidéo téléchargée */}
          <source 
            src="cinekita.mp4" 
            type="video/mp4" 
          />
          Votre navigateur ne supporte pas la lecture de vidéos.
        </video>
      </div>

      {/* --- CONTENU --- */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        
        {/* Le texte dynamique qui change grâce au State */}
        <div className="transition-opacity duration-500">
          <h1 className="text-4xl md:text-6xl font-light text-white tracking-wide italic">
            {slogans[currentIndex].fr}
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-yellow-400 mt-2 italic tracking-wide">
            {slogans[currentIndex].en}
          </h2>
        </div>
        
        <p className="mt-6 text-gray-200 text-sm md:text-base max-w-2xl mx-auto font-light drop-shadow-md">
          Agence de production audiovisuelle, de tournage et de création cinématographique.
        </p>

        {/* Boutons d'action */}
        <div className="mt-8 flex justify-center gap-4">
          <button className="bg-[#430c0a] hover:bg-red-900 text-white px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 shadow-lg cursor-pointer">
            Découvrir nos services
          </button>
          <button className="bg-transparent hover:bg-white/20 text-white border border-white/40 px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 backdrop-blur-sm cursor-pointer">
            Nous contacter
          </button>
        </div>
      </div>

    </section>
  );
}