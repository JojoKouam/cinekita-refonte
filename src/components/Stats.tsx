export default function Stats() {
  return (
    <section className="relative py-24 bg-[#2D241E] text-white px-4 md:px-8 border-y-2 border-[#430c0a] overflow-hidden">
      
      {/* --- IMAGE DE FOND TEXTURÉE --- */}
      {/* 
         Remplace '/cinema-bg.png' par le nom exact de ton image dans le dossier public.
         'opacity-20' permet de rendre l'image discrète pour que le texte reste bien lisible.
      */}
      <div 
        className="absolute inset-0 bg-[url('/cinema-bg.jpg')] bg-cover bg-center opacity-40 z-0 pointer-events-none"
      ></div>

      {/* Voile noir supplémentaire pour garantir la lisibilité du texte */}
      <div className="absolute inset-0 bg-black/60 z-0 pointer-events-none"></div>

      <div className="relative z-10 max-w-7xl mx-auto text-center">
        
        {/* Citation / Témoignage */}
        <div className="max-w-3xl mx-auto mb-16 relative">
          <span className="text-6xl text-[#430c0a] absolute -top-8 -left-6 select-none opacity-50 font-serif">“</span>
          <p className="text-xl md:text-2xl font-light italic tracking-wide text-gray-200">
            Professionnalisme - Écoute - Confiance. Je choisis CINÉKITA pour mes doublages depuis plus de 10 ans.
          </p>
          <span className="text-6xl text-[#430c0a] absolute -bottom-12 -right-6 select-none opacity-50 font-serif">”</span>
        </div>

        {/* Grille des chiffres clés */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12 border-t border-gray-800/80">
          
          {/* Chiffre 1 */}
          <div className="space-y-2 group">
            <p className="text-5xl md:text-7xl font-black text-white tracking-tight group-hover:text-yellow-400 transition-colors">
              2
            </p>
            <p className="text-xs md:text-sm uppercase tracking-widest text-gray-400 font-semibold">
              Sites de production
            </p>
          </div>

          {/* Chiffre 2 */}
          <div className="space-y-2 group">
            <p className="text-5xl md:text-7xl font-black text-white tracking-tight group-hover:text-yellow-400 transition-colors">
              +50K
            </p>
            <p className="text-xs md:text-sm uppercase tracking-widest text-gray-400 font-semibold">
              Heures de doublage et de montage
            </p>
          </div>

          {/* Chiffre 3 */}
          <div className="space-y-2 group">
            <p className="text-5xl md:text-7xl font-black text-white tracking-tight group-hover:text-yellow-400 transition-colors">
              +5K
            </p>
            <p className="text-xs md:text-sm uppercase tracking-widest text-gray-400 font-semibold">
              Films et séries traités depuis 1996
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}