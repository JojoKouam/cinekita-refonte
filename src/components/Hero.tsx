export default function Hero() {
  return (
    <section className="relative w-full h-[80vh] bg-black flex items-center justify-center overflow-hidden">
      
      {/* Simulation d'une vidéo/image de fond (Ambiance tournage pro) */}
      <div className="absolute inset-0 z-0 opacity-50">
        <div className="w-full h-full bg-linear-to-r from-black via-zinc-900 to-black flex items-center justify-center">
          {/* Ici, plus tard, on pourra mettre une vraie balise <video> */}
          <span className="text-gray-700 text-9xl font-black select-none">CINÉKITA</span>
        </div>
      </div>

      {/* Contenu superposé (Le texte et le slogan) */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-light text-white tracking-wide italic">
          et que chaque film
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold text-yellow-400 mt-2 italic tracking-wide">
          and each movie
        </h2>
        
        <p className="mt-6 text-gray-300 text-sm md:text-base max-w-2xl mx-auto font-light">
          Agence de production audiovisuelle, de tournage et de création cinématographique.
        </p>

        {/* Boutons d'action (Call to Action) */}
        <div className="mt-8 flex justify-center gap-4">
          <button className="bg-[#430c0a] hover:bg-red-900 text-white px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 shadow-lg">
            Découvrir nos services
          </button>
          <button className="bg-transparent hover:bg-white/10 text-white border border-white/30 px-6 py-3 rounded-full font-medium text-sm transition-all duration-300">
            Nous contacter
          </button>
        </div>
      </div>

    </section>
  );
}