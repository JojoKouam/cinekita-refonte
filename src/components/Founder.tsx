export default function Founder() {
  return (
    <section className="py-24 bg-[#f4edde] text-[#1a1a1a] px-4 md:px-8 border-t border-gray-300">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Photo de la fondatrice (Simulation avec une image Unsplash pro ou une image placeholder) */}
          <div className="relative h-[450px] w-full rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <img 
              src="MADEKA-2.png" 
              alt="Madéka Kouadio-Timmerman"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Texte de la biographie / mot de la fondatrice */}
          <div className="space-y-6">
            <div>
              <span className="text-[#430c0a] font-bold tracking-widest uppercase text-xs bg-[#430c0a]/10 px-3 py-1 rounded">
                Fondatrice de Cinékita
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] mt-3">
                Madéka Kouadio-Timmerman
              </h2>
              <p className="text-sm text-gray-600 font-medium mt-1">
                Officier de l'Ordre National du Mérite Ivoirien
              </p>
            </div>

            <div className="text-gray-700 text-sm md:text-base font-light space-y-4 leading-relaxed">
              <p>
                En 1996, je mettais ma carrière de chanteuse en sourdine pour monter en France, CINÉKITA, ma société spécialisée dans le doublage de programmes télévisés : séries, documentaires, films.
              </p>
              <p>
                Puis, face au succès de cette structure, je lui offrais une petite sœur ivoirienne : CINÉKITA Côte d’Ivoire.
              </p>
              <p className="font-medium text-[#430c0a]">
                Mon objectif est d’offrir à mes jeunes compatriotes l’opportunité d’appréhender directement les métiers de l'audiovisuel et plus précisément du doublage.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}