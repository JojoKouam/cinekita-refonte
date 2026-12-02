export default function Stats() {
  return (
    <section className="py-20 bg-[#430c0a] text-white px-4 md:px-8">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Citation ou slogan fort */}
        <h3 className="text-xl md:text-3xl font-light italic tracking-wide text-yellow-300 max-w-3xl mx-auto mb-16">
          "Professionnalisme - Écoute - Confiance. Je choisis CINÉKITA pour mes doublages depuis plus de 10 ans."
        </h3>

        {/* Grille des chiffres clés */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-8 border-t border-white/10">
          
          {/* Chiffre 1 */}
          <div className="space-y-2">
            <p className="text-4xl md:text-6xl font-black text-white">2</p>
            <p className="text-xs md:text-sm uppercase tracking-widest text-gray-300 font-semibold">
              Sites de production
            </p>
          </div>

          {/* Chiffre 2 */}
          <div className="space-y-2">
            <p className="text-4xl md:text-6xl font-black text-white">+50 000</p>
            <p className="text-xs md:text-sm uppercase tracking-widest text-gray-300 font-semibold">
              Heures de doublage et de montage
            </p>
          </div>

          {/* Chiffre 3 */}
          <div className="space-y-2">
            <p className="text-4xl md:text-6xl font-black text-white">+5 000</p>
            <p className="text-xs md:text-sm uppercase tracking-widest text-gray-300 font-semibold">
              Films et séries traités depuis 1996
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}