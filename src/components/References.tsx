import { moviesData } from "@/data/moviesData";
import { ArrowRight } from "lucide-react";

export default function References() {
  return (
    <section className="py-24 bg-[#FEFEFE] text-[#1a1a1a] px-4 md:px-8 border-t border-gray-300">
      <div className="max-w-7xl mx-auto">
        
        {/* En-tête de la section */}
        <div className="text-center mb-16">
          <span className="text-[#430c0a] font-bold tracking-widest uppercase text-xs bg-[#430c0a]/10 px-3 py-1 rounded">
            Nos Références
          </span>
          <h2 className="text-3xl md:text-5xl font-light text-[#1a1a1a] mt-3">
            Documentaires - Séries - Fictions
          </h2>
        </div>

        {/* Grille des films (Format Affiche de Cinéma) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {moviesData.map((movie) => (
            <div 
              key={movie.id}
              className="group relative bg-white rounded-2xl overflow-hidden border border-gray-300 shadow-xl cursor-pointer hover:border-[#430c0a] transform hover:-translate-y-2 transition-all duration-300"
            >
              {/* Conteneur de l'image au format poster de cinéma (plus haut) */}
              <div className="relative h-96 w-full overflow-hidden bg-zinc-950 flex items-center justify-center">
                <img 
                  src={movie.image} 
                  alt={movie.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Dégradé sombre au survol pour faire ressortir le texte */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              </div>

              {/* Informations du film en bas de la carte */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <span className="text-xs font-semibold text-yellow-400 tracking-wider uppercase">
                  {movie.category}
                </span>
                <h3 className="text-xl font-bold text-white mt-1 group-hover:text-red-400 transition-colors">
                  {movie.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Texte explicatif et bouton */}
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <p className="text-gray-700 text-sm md:text-base font-light leading-relaxed">
            Fondée en 1996 en France et depuis 2012 en Côte d'Ivoire, CINÉKITA est une entreprise spécialisée dans la production et la post-production audiovisuelle. Elle offre une variété de services dédiés à l'industrie du cinéma et de la télévision.
          </p>
          <div>
            <button className="bg-[#430c0a] hover:bg-red-900 text-white px-8 py-3.5 rounded-full font-semibold text-sm tracking-wider uppercase transition-all duration-300 shadow-lg cursor-pointer">
              Toutes nos références
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}