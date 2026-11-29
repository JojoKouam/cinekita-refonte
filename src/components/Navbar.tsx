export default function Navbar() {
  return (
    <header className="bg-black text-white p-4 shadow-md border-b border-[#430c0a]">
      <nav className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo Cinékita avec la couleur de la charte */}
        <div className="text-2xl font-bold tracking-wider text-[#430c0a]">
          CinéKita
        </div>

        {/* Liens de navigation */}
        <ul className="flex space-x-6 text-sm font-medium">
          <li className="hover:text-red-500 cursor-pointer transition-colors">Accueil</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">Films</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">À propos</li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">Contact</li>
        </ul>
      </nav>
    </header>
  );
}