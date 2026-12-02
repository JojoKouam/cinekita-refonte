"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const words = [
    "Création",
    "Tournage",
    "Production",
    "Cinéma"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % words.length);
    }, 3000); // Change toutes les 3 secondes
    return () => clearInterval(interval);
  }, [words.length]);

  return (
    <section className="relative w-full h-[85vh] md:h-[90vh] bg-black flex items-center justify-center overflow-hidden">
      
      {/* Fond Vidéo */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source 
            src="cinekita.mp4" 
            type="video/mp4" 
          />
        </video>
      </div>

      {/* Contenu */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-7xl font-bold text-white tracking-tight drop-shadow-lg">
          CinéKita
        </h1>
        
        {/* Texte qui défile */}
        <div className="mt-4 text-xl md:text-3xl text-gray-200 font-light tracking-wide h-12 flex items-center justify-center">
          <span>Agence de&nbsp;</span>
          <span className="text-yellow-400 font-semibold underline decoration-red-600 underline-offset-4 transition-all duration-500">
            {words[currentIndex]}
          </span>
        </div>
      </div>

    </section>
  );
}