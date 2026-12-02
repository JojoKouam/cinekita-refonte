"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Liste des liens (pratique pour éviter de répéter le code, notion de "clean code")
  const navLinks = [
    { name: "ACCUEIL", href: "#" },
    { name: "NOTRE ADN", href: "#" },
    { name: "NOS SERVICES", href: "#" },
    { name: "NOS RÉFÉRENCES", href: "#" },
    { name: "À PROPOS DE NOUS", href: "#" },
    { name: "CONTACTS", href: "#" },
    { name: "BLOG", href: "#" },
  ];

  return (
    <header className="bg-black text-white shadow-md border-b border-[#430c0a]/40 relative z-50">
      {/* Barre supérieure */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        
        {/* Langue */}
        <div className="hidden md:flex items-center space-x-1 text-sm text-gray-300 hover:text-white transition-colors cursor-pointer">
          <span>🇫🇷</span>
          <span>FR</span>
        </div>

        {/* Logo avec effet d'agrandissement léger au survol */}
        <div className="flex items-center cursor-pointer transform hover:scale-105 transition-transform duration-300">
          <Image
            src="/logo1.png"
            alt="Logo Cinékita"
            width={130}
            height={35}
            style={{ width: "auto", height: "35px" }}
            priority
          />
        </div>

        {/* Desktop : Recherche & Connexion */}
        <div className="hidden md:flex items-center space-x-4">
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-gray-900 text-sm text-white px-4 py-2 rounded-full border border-gray-700 focus:outline-none focus:border-red-600 transition-all duration-300 w-48 focus:w-64 shadow-inner"
          />
          <button className="text-sm text-gray-300 hover:text-white hover:underline underline-offset-4 cursor-pointer transition-all">
            Se connecter
          </button>
        </div>

        {/* Bouton Burger */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none p-2 cursor-pointer hover:text-red-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Barre de navigation Desktop (avec effet de soulignement animé) */}
      <nav className="hidden md:block bg-zinc-950 border-t border-gray-800">
        <ul className="max-w-7xl mx-auto px-4 flex space-x-8 py-3 text-sm font-semibold tracking-wider text-gray-300">
          {navLinks.map((link, index) => (
            <li 
              key={index}
              className={`cursor-pointer transition-colors duration-300 hover:text-red-600 relative py-1 ${
                index === 0 ? "text-white font-bold" : ""
              }`}
            >
              {link.name}
              {index === 0 && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-600"></span>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {/* Menu Mobile déroulant (avec effets de glissement au survol) */}
      {isOpen && (
        <div className="md:hidden bg-zinc-950 border-t border-gray-800 px-6 py-6 space-y-6 animate-fadeIn">
          <input 
            type="text" 
            placeholder="Search..." 
            className="w-full bg-gray-900 text-sm text-white px-4 py-2.5 rounded-full border border-gray-700 focus:outline-none focus:border-red-600 transition-colors"
          />
          <ul className="flex flex-col space-y-4 text-base font-semibold tracking-wider text-gray-300">
            {navLinks.map((link, index) => (
              <li 
                key={index}
                className="cursor-pointer transition-all duration-300 hover:text-red-500 hover:translate-x-2 border-b border-gray-900 pb-2 flex justify-between items-center"
              >
                <span>{link.name}</span>
                <span className="text-red-600 opacity-0 hover:opacity-100 transition-opacity">→</span>
              </li>
            ))}
          </ul>
          <div className="pt-4 border-t border-gray-800 flex justify-between items-center">
            <span className="text-sm text-gray-300">🇫🇷 FR</span>
            <button className="text-sm text-red-500 font-semibold cursor-pointer hover:underline">
              Se connecter
            </button>
          </div>
        </div>
      )}
    </header>
  );
}