export default function Hero() {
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
          <source 
            src="https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-professional-camera-42931-large.mp4" 
            type="video/mp4" 
          />
          Votre navigateur ne supporte pas la lecture de vidéos.
        </video>
      </div>

      {/* --- CONTENU --- */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-light text-white tracking-wide italic">
          et que chaque film
        </h1>
        <h2 className="text-3xl md:text-5xl font-bold text-yellow-400 mt-2 italic tracking-wide">
          and each movie
        </h2>
        <p className="mt-6 text-gray-200 text-sm md:text-base max-w-2xl mx-auto font-light drop-shadow-md">
          Agence de production audiovisuelle, de tournage et de création cinématographique.
        </p>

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
