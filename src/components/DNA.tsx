import { Mic, Clapperboard, Camera, ArrowRight, ShoppingCart} from "lucide-react";

export default function DNA() {
  return (
    <section className="py-24 bg-[#FEFEFE] text-[#1a1a1a] px-4 md:px-8 border-t border-gray-300">
      <div className="max-w-7xl mx-auto">
        
        {/* --- PARTIE INTRODUCTION (De Paris à Abidjan) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-3xl md:text-5xl font-light text-[#1a1a1a] leading-tight">
              De Paris à Abidjan, une équipe mobilisée sur vos projets audiovisuels.
            </h2>
            <p className="text-[#430c0a] font-bold mt-4 tracking-wider uppercase text-sm bg-[#430c0a]/10 inline-block px-3 py-1 rounded">
              CinéKita : votre partenaire audiovisuel de confiance.
            </p>
          </div>
          
          <div className="text-gray-700 space-y-4 text-base font-light border-l-2 border-[#430c0a] pl-6">
            <p className="font-semibold text-[#1a1a1a]">
              Depuis 30 ans :
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-[#430c0a] mr-2">▪</span>
                <span>nous <strong className="text-[#1a1a1a] font-medium">cultivons les talents</strong> dans l'ensemble des métiers de l'audiovisuel.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#430c0a] mr-2">▪</span>
                <span>nous explorons et <strong className="text-[#1a1a1a] font-medium">maîtrisons les nouvelles technologies</strong> en France et à l'international.</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#430c0a] mr-2">▪</span>
                <span>nous proposons nos compétences pour tous projets de <strong className="text-[#1a1a1a] font-medium">production et postproduction</strong>.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* --- PARTIE 3 PILIERS (Cartes bordeaux sur fond #f4edde) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Carte 1 : Localisation */}
          <div className="bg-[#430c0a] text-white border border-red-950 p-8 rounded-2xl shadow-xl flex flex-col justify-between hover:scale-105 transition-all duration-300 group">
            <div>
              <div className="mb-6 bg-black/20 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 text-yellow-400">
                <Mic size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                Localisation de version
              </h3>
              <ul className="space-y-3 text-sm text-gray-200 font-light">
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Traduction & adaptation</li>
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Doublage voice-over, synchro labiale</li>
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Sous-titrage multilingue</li>
              </ul>
            </div>
            <div className="mt-10 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest">Service pro</span>
              <span className="text-yellow-400 font-bold text-sm group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Explorer <ArrowRight size={16} />
              </span>
            </div>
          </div>

          {/* Carte 2 : Postproduction */}
          <div className="bg-[#430c0a] text-white border border-red-950 p-8 rounded-2xl shadow-xl flex flex-col justify-between hover:scale-105 transition-all duration-300 group">
            <div>
              <div className="mb-6 bg-black/20 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 text-yellow-400">
                <Clapperboard size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                Postproduction audiovisuelle
              </h3>
              <ul className="space-y-3 text-sm text-gray-200 font-light">
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Postproduction vidéo qualité broadcast</li>
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Postproduction audio mixage & sounddesign</li>
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Conformité et sécurisation des données</li>
              </ul>
            </div>
            <div className="mt-10 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest">Service pro</span>
              <span className="text-yellow-400 font-bold text-sm group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Explorer <ArrowRight size={16} />
              </span>
            </div>
          </div>

          {/* Carte 3 : Location */}
          <div className="bg-[#430c0a] text-white border border-red-950 p-8 rounded-2xl shadow-xl flex flex-col justify-between hover:scale-105 transition-all duration-300 group">
            <div>
              <div className="mb-6 bg-black/20 w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 text-yellow-400">
                <ShoppingCart size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-white">
                Location de matériel
              </h3>
              <ul className="space-y-3 text-sm text-gray-200 font-light">
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Matériel en Côte d'Ivoire</li>
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Régie / studio en Côte d'Ivoire</li>
                <li className="hover:text-yellow-300 transition-colors cursor-pointer underline-offset-4 hover:underline">→ Régie / studio en France</li>
              </ul>
            </div>
            <div className="mt-10 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-300 uppercase tracking-widest">Équipement</span>
              <span className="text-yellow-400 font-bold text-sm group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Explorer <ArrowRight size={16} />
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}