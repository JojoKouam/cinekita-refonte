export default function DNA() {
  return (
    <section className="py-20 bg-white text-black px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* --- PARTIE INTRODUCTION (De Paris à Abidjan) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-light text-[#430c0a] leading-tight">
              De Paris à Abidjan, une équipe mobilisée sur vos projets audiovisuels.
            <span className="block font-bold mt-2">Cinékía : votre partenaire audiovisuel de confiance.</span>
            </h2>
          </div>
          
          <div className="text-gray-700 space-y-4 text-base font-light">
            <p>
              <strong className="font-semibold text-black">Depuis 30 ans :</strong>
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>nous <strong className="text-black">cultivons les talents</strong> dans l'ensemble des métiers de l'audiovisuel.</li>
              <li>nous explorons et <strong className="text-black">maîtrisons les nouvelles technologies</strong> et meilleures pratiques professionnelles en France, en Côte d'Ivoire et à l'international.</li>
              <li>nous proposons nos compétences et <strong className="text-black">notre expérience</strong> pour tous projets de production, de coproduction et de postproduction audiovisuelle.</li>
            </ul>
          </div>
        </div>

        {/* --- PARTIE 3 PILIERS (Les cartes de services) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          
          {/* Carte 1 : Localisation */}
          <div className="bg-[#430c0a] text-white p-8 rounded-xl shadow-lg flex flex-col justify-between hover:scale-105 transition-transform duration-300">
            <div>
              <div className="text-4xl mb-4">🎙️</div>
              <h3 className="text-xl font-bold mb-4">Localisation de version</h3>
              <ul className="space-y-2 text-sm text-gray-200 font-light">
                <li className="hover:underline cursor-pointer">Traduction & adaptation</li>
                <li className="hover:underline cursor-pointer">Doublage voice-over, synchronisation labiale</li>
                <li className="hover:underline cursor-pointer">Sous-titrage multilingue</li>
              </ul>
            </div>
            <button className="mt-8 text-xs font-bold uppercase tracking-wider underline underline-offset-4 text-yellow-400">
              En savoir plus →
            </button>
          </div>

          {/* Carte 2 : Postproduction */}
          <div className="bg-[#430c0a] text-white p-8 rounded-xl shadow-lg flex flex-col justify-between hover:scale-105 transition-transform duration-300">
            <div>
              <div className="text-4xl mb-4">🎬</div>
              <h3 className="text-xl font-bold mb-4">Postproduction audiovisuelle</h3>
              <ul className="space-y-2 text-sm text-gray-200 font-light">
                <li className="hover:underline cursor-pointer">Postproduction vidéo qualité broadcast</li>
                <li className="hover:underline cursor-pointer">Postproduction audio mixage & sounddesign</li>
                <li className="hover:underline cursor-pointer">Conformité et sécurisation des données</li>
              </ul>
            </div>
            <button className="mt-8 text-xs font-bold uppercase tracking-wider underline underline-offset-4 text-yellow-400">
              En savoir plus →
            </button>
          </div>

          {/* Carte 3 : Location */}
          <div className="bg-[#430c0a] text-white p-8 rounded-xl shadow-lg flex flex-col justify-between hover:scale-105 transition-transform duration-300">
            <div>
              <div className="text-4xl mb-4">🎥</div>
              <h3 className="text-xl font-bold mb-4">Location de matériel audiovisuel</h3>
              <ul className="space-y-2 text-sm text-gray-200 font-light">
                <li className="hover:underline cursor-pointer">Matériel en Côte d'Ivoire</li>
                <li className="hover:underline cursor-pointer">Régie / studio en Côte d'Ivoire</li>
                <li className="hover:underline cursor-pointer">Régie / studio en France</li>
              </ul>
            </div>
            <button className="mt-8 text-xs font-bold uppercase tracking-wider underline underline-offset-4 text-yellow-400">
              En savoir plus →
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}