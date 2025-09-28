'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen bg-gray-900 flex items-center overflow-hidden">
      {/* Interactive background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/30 to-purple-900/30"></div>
        
        {/* Moving gradient based on mouse position */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl transition-all duration-1000 ease-out"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        ></div>
        
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent animate-pulse"></div>
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(59, 130, 246, 0.1)" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating elements */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400/30 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <div className="mb-6">
              <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300 text-sm mb-6 backdrop-blur-sm">
                <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
                Dijital Dönüşüm Uzmanları
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="animate-fade-in-up">Dijital Dönüşümde</span><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-gradient-x animate-fade-in-up delay-200">
                Geleceği Yazıyoruz
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-gray-300 leading-relaxed animate-fade-in-up delay-400">
              AI destekli pazarlama stratejileri ve next-gen teknolojiler ile 
              markanızı dijital evrende zirveye taşıyoruz.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-600">
              <a href="#contact" className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 text-center whitespace-nowrap cursor-pointer overflow-hidden">
                <span className="relative z-10">Dijital Yolculuğa Başla</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12"></div>
              </a>
              
              <a href="#portfolio" className="group relative border-2 border-blue-500/50 text-blue-400 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-500/10 transition-all duration-300 text-center whitespace-nowrap cursor-pointer backdrop-blur-sm">
                <span className="flex items-center justify-center">
                  <div className="w-5 h-5 flex items-center justify-center mr-2">
                    <i className="ri-play-circle-line"></i>
                  </div>
                  Çalışmalarımızı İzle
                </span>
              </a>
            </div>
          </div>
          
          <div className="relative lg:block">
            <div className="relative">
              {/* Holographic effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl animate-pulse"></div>
              
              <div className="relative bg-gray-800/50 backdrop-blur-xl rounded-2xl p-8 border border-gray-700/50">
                {/* Animated dashboard elements */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="text-white font-semibold">Dijital Performans</div>
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                  
                  {/* Animated bars */}
                  <div className="space-y-4">
                    {[
                      { label: 'SEO Performansı', value: 89, color: 'blue' },
                      { label: 'Sosyal Medya ROI', value: 76, color: 'purple' },
                      { label: 'E-ticaret Dönüşüm', value: 94, color: 'cyan' }
                    ].map((item, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-300">
                          <span>{item.label}</span>
                          <span>{item.value}%</span>
                        </div>
                        <div className="w-full bg-gray-700/50 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full bg-gradient-to-r from-${item.color}-400 to-${item.color}-600 animate-progress shadow-lg shadow-${item.color}-500/25`}
                            style={{ width: `${item.value}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Stats cards */}
                  <div className="grid grid-cols-2 gap-4 mt-6">
                    <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/30">
                      <div className="text-2xl font-bold text-green-400">+340%</div>
                      <div className="text-xs text-gray-400">ROI Artışı</div>
                    </div>
                    <div className="bg-gray-700/30 rounded-lg p-4 border border-gray-600/30">
                      <div className="text-2xl font-bold text-blue-400">2.5M</div>
                      <div className="text-xs text-gray-400">Erişim</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements around dashboard */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-bounce shadow-lg shadow-blue-500/50"></div>
              <div className="absolute -bottom-6 -left-6 w-6 h-6 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full animate-ping shadow-lg shadow-purple-500/50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}