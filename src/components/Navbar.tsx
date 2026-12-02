import Image from "next/image";
export default function Navbar() {
  return (
    <header className="bg-black text-white shadow-md border-b border-[#430c0a]/40">
      {/* Barre supérieure (Langue, Logo, Recherche, Connexion) */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Sélecteur de langue (version simple) */}
        <div className="flex items-center space-x-1 text-sm text-gray-300 cursor-pointer">
          <span>🇫🇷</span>
          <span>FR</span>
        </div>

        {/* Logo Cinékita (centré) */}
        <div className="text-3xl font-black tracking-widest text-white">
          <Image
        src="/logo1.png"
        alt="Logo de mon site"
        width={150}
        height={40}
        loading="eager" // Charge le logo immédiatement (recommandé pour le header)
      />
        </div>

        {/* Recherche et Compte */}
        <div className="flex items-center space-x-6">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-gray-900 text-sm text-white px-3 py-1.5 rounded-full border border-gray-700 focus:outline-none focus:border-[#430c0a] transition-colors"
            />
          </div>
          <button className="text-sm text-gray-300 hover:text-white transition-colors">
            Se connecter
          </button>
        </div>
      </div>

      {/* Barre de navigation principale (les liens officiels) */}
      <nav className="bg-zinc-950 border-t border-gray-800">
        <ul className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-start space-x-6 py-3 text-xs md:text-sm font-semibold tracking-wider text-gray-300">
          <li className="hover:text-red-500 cursor-pointer transition-colors text-white border-b-2 border-red-600 pb-1">ACCUEIL</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">NOTRE ADN</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">NOS SERVICES</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">NOS RÉFÉRENCES</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">À PROPOS DE NOUS</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">CONTACTS</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">BLOG</li>
        </ul>
      </nav>
    </header>
  );
}