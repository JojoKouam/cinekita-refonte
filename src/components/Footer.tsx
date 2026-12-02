import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t border-gray-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Grille principale du Footer */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Colonne 1 : Logo & Description */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center">
              <Image
                src="/logo1.png"
                alt="Logo Cinékita"
                width={140}
                height={40}
                style={{ width: "auto", height: "35px" }}
              />
            </div>
            <p className="text-gray-400 text-sm font-light leading-relaxed">
              Entreprise spécialisée dans la production, la post-production et le doublage audiovisuel en France et en Côte d'Ivoire.
            </p>
          </div>

          {/* Colonne 2 : Liens rapides */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-yellow-400">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-300 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">Accueil</li>
              <li className="hover:text-white cursor-pointer transition-colors">Notre ADN</li>
              <li className="hover:text-white cursor-pointer transition-colors">Nos Services</li>
              <li className="hover:text-white cursor-pointer transition-colors">Nos Références</li>
            </ul>
          </div>

          {/* Colonne 3 : Contact & Adresses */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-yellow-400">Contact</h4>
            <p className="text-sm text-gray-300 font-light leading-relaxed">
              39 Rue Voltaire<br />
              92800 Puteaux, France
            </p>
            <p className="text-sm text-gray-300 font-light">
              Abidjan, Côte d'Ivoire
            </p>
          </div>

          {/* Colonne 4 : Réseaux sociaux (avec texte / initiales pro) */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold tracking-wider uppercase text-yellow-400">Suivez-nous</h4>
            <div className="flex space-x-3 text-gray-300">
              <a href="#" className="bg-zinc-900 px-3 py-2 rounded text-xs font-bold hover:text-white hover:bg-[#430c0a] transition-colors">FB</a>
              <a href="#" className="bg-zinc-900 px-3 py-2 rounded text-xs font-bold hover:text-white hover:bg-[#430c0a] transition-colors">IG</a>
              <a href="#" className="bg-zinc-900 px-3 py-2 rounded text-xs font-bold hover:text-white hover:bg-[#430c0a] transition-colors">IN</a>
              <a href="#" className="bg-zinc-900 px-3 py-2 rounded text-xs font-bold hover:text-white hover:bg-[#430c0a] transition-colors">YT</a>
            </div>
          </div>

        </div>

        {/* Bas du footer (Copyright) */}
        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 font-light">
          <p>© 2026 CINÉKITA - Tous droits réservés. Refonte fait  par Josée Kouamé.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:underline cursor-pointer">Mentions légales</span>
            <span className="hover:underline cursor-pointer">Termes & Conditions</span>
          </div>
        </div>

      </div>
    </footer>
  );
}