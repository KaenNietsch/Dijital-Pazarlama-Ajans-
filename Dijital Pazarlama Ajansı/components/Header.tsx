'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="#home" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg transform group-hover:scale-110 transition-all duration-300 shadow-lg shadow-blue-500/25"></div>
              <span className="font-bold text-xl text-white group-hover:text-blue-400 transition-colors">DigitalPro</span>
            </a>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-300 hover:text-blue-400 transition-all duration-300 whitespace-nowrap cursor-pointer hover:glow-text">
              Ana Sayfa
            </a>
            <a href="#services" className="text-gray-300 hover:text-blue-400 transition-all duration-300 whitespace-nowrap cursor-pointer hover:glow-text">
              Hizmetler
            </a>
            <a href="#portfolio" className="text-gray-300 hover:text-blue-400 transition-all duration-300 whitespace-nowrap cursor-pointer hover:glow-text">
              Portfolyo
            </a>
            <a href="#stats" className="text-gray-300 hover:text-blue-400 transition-all duration-300 whitespace-nowrap cursor-pointer hover:glow-text">
              Başarılar
            </a>
            <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-all duration-300 whitespace-nowrap cursor-pointer hover:glow-text">
              İletişim
            </a>
            <a href="#contact" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:from-blue-500 hover:to-purple-500 transition-all duration-300 whitespace-nowrap cursor-pointer shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transform hover:scale-105">
              Teklif Al
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-blue-400 cursor-pointer transition-colors"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <i className={`ri-${isMenuOpen ? 'close' : 'menu'}-line text-xl`}></i>
              </div>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-700/50 bg-gray-900/95 backdrop-blur-sm">
            <div className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">
                Ana Sayfa
              </a>
              <a href="#services" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">
                Hizmetler
              </a>
              <a href="#portfolio" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">
                Portfolyo
              </a>
              <a href="#stats" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">
                Başarılar
              </a>
              <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors cursor-pointer">
                İletişim
              </a>
              <a href="#contact" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full hover:from-blue-500 hover:to-purple-500 transition-all text-center cursor-pointer">
                Teklif Al
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}