'use client';

import { useState, useEffect } from 'react';

export default function CTA() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = document.getElementById('cta-section')?.getBoundingClientRect();
      if (rect) {
        setMousePosition({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100
        });
      }
    };

    const ctaSection = document.getElementById('cta-section');
    ctaSection?.addEventListener('mousemove', handleMouseMove);
    
    return () => ctaSection?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="cta-section" className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Interactive background */}
      <div className="absolute inset-0">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-purple-900/40 to-cyan-900/40"></div>
        
        {/* Mouse-following gradient */}
        <div 
          className="absolute w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl transition-all duration-700 ease-out"
          style={{
            left: `${mousePosition.x}%`,
            top: `${mousePosition.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        ></div>
        
        {/* Floating particles */}
        {Array.from({ length: 40 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
        
        {/* Geometric shapes */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border border-blue-500/20 rounded-full animate-spin-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-24 h-24 border-2 border-purple-500/20 rotate-45 animate-pulse"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg animate-bounce"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Top badge */}
        <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full text-blue-300 text-sm mb-8 backdrop-blur-sm">
          <div className="w-2 h-2 bg-blue-400 rounded-full mr-3 animate-pulse"></div>
          <span className="font-medium">Dijital Geleceğiniz Bir Tık Uzağınızda</span>
          <div className="w-2 h-2 bg-purple-400 rounded-full ml-3 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        </div>

        {/* Main heading */}
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-gradient-x">
            Dijital Evrende
          </span><br />
          <span className="relative">
            Liderliğe Hazır mısınız?
            {/* Underline animation */}
            <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
          </span>
        </h2>
        
        {/* Description */}
        <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
          AI, blockchain ve quantum teknolojilerinin gücüyle markanızı 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-semibold"> geleceğe taşıyalım</span>.
          Sınırsız potansiyelinizi keşfedin.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          {/* Primary CTA */}
          <a href="#contact" className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white rounded-full transition-all duration-300 cursor-pointer overflow-hidden transform hover:scale-105 shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/50">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 animate-gradient-x"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            {/* Shine effect */}
            <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-700 skew-x-12"></div>
            
            {/* Content */}
            <span className="relative z-10 flex items-center">
              <div className="w-6 h-6 flex items-center justify-center mr-2">
                <i className="ri-rocket-line text-xl"></i>
              </div>
              Dijital Yolculuğa Başla
              <div className="w-5 h-5 flex items-center justify-center ml-2 transform group-hover:translate-x-1 transition-transform">
                <i className="ri-arrow-right-line"></i>
              </div>
            </span>
          </a>
          
          {/* Secondary CTA */}
          <a href="#portfolio" className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-blue-400 rounded-full border-2 border-blue-500/50 hover:border-blue-400 transition-all duration-300 cursor-pointer backdrop-blur-sm hover:bg-blue-500/10 transform hover:scale-105">
            <div className="w-6 h-6 flex items-center justify-center mr-2">
              <i className="ri-play-circle-line text-xl"></i>
            </div>
            <span>Demo İzle</span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>
        </div>

        {/* Features showcase */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { icon: 'ri-brain-line', text: 'AI Powered', color: 'blue' },
            { icon: 'ri-shield-check-line', text: 'Blockchain Secure', color: 'emerald' },
            { icon: 'ri-speed-line', text: 'Lightning Fast', color: 'yellow' },
            { icon: 'ri-global-line', text: 'Global Scale', color: 'purple' }
          ].map((feature, index) => (
            <div key={index} className="group flex flex-col items-center p-4 bg-gray-800/30 backdrop-blur-sm rounded-xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300 transform hover:scale-105">
              <div className={`w-12 h-12 bg-gradient-to-r from-${feature.color}-500/20 to-${feature.color}-600/20 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className={`${feature.icon} text-xl text-${feature.color}-400`}></i>
                </div>
              </div>
              <span className="text-sm text-gray-300 group-hover:text-white transition-colors font-medium">
                {feature.text}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom decoration */}
        <div className="flex justify-center mt-16">
          <div className="flex space-x-2">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-12 bg-gradient-to-t from-blue-500/30 via-purple-500/30 to-transparent rounded-full animate-pulse"
                style={{ 
                  animationDelay: `${i * 0.2}s`,
                  height: `${20 + Math.random() * 30}px`
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}