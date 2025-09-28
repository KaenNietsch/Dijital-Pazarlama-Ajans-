'use client';

import { useEffect, useState } from 'react';

export default function Stats() {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState([0, 0, 0, 0]);

  const stats = [
    {
      number: 500,
      suffix: '+',
      label: 'AI Destekli Proje',
      icon: 'ri-trophy-line',
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      number: 250,
      suffix: '+',
      label: 'Dijital Partner',
      icon: 'ri-team-line',
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      number: 5,
      suffix: '+',
      label: 'Yıl İnovasyon',
      icon: 'ri-time-line',
      color: 'emerald',
      gradient: 'from-emerald-500 to-teal-500'
    },
    {
      number: 340,
      suffix: '%',
      label: 'Ortalama ROI Boost',
      icon: 'ri-line-chart-line',
      color: 'orange',
      gradient: 'from-orange-500 to-red-500'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const section = document.getElementById('stats-section');
    if (section) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      stats.forEach((stat, index) => {
        let start = 0;
        const end = stat.number;
        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            start = end;
            clearInterval(timer);
          }
          setCounters(prev => {
            const newCounters = [...prev];
            newCounters[index] = Math.floor(start);
            return newCounters;
          });
        }, 16);
      });
    }
  }, [isVisible]);

  return (
    <section id="stats-section" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400/30 rounded-full animate-ping"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          ></div>
        ))}
        
        {/* Moving gradients */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full text-blue-300 text-sm mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
            Performance Metrics
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-gradient-x">
              Kanıtlanmış Başarı
            </span><br />
            Hikayeleri
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Teknoloji ve yaratıcılığın mükemmel birleşimi ile elde ettiğimiz sonuçlar.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="group text-center relative">
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-all duration-500`}></div>
              
              {/* Main container */}
              <div className="relative bg-gray-800/30 backdrop-blur-xl p-8 rounded-2xl border border-gray-700/50 group-hover:border-gray-600/50 transition-all duration-500 transform group-hover:scale-105">
                {/* Icon container */}
                <div className={`w-20 h-20 bg-gradient-to-br ${stat.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-${stat.color}-500/25 group-hover:shadow-${stat.color}-500/50`}>
                  <div className="w-10 h-10 flex items-center justify-center">
                    <i className={`${stat.icon} text-3xl text-white`}></i>
                  </div>
                  
                  {/* Rotating ring */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-white/20 group-hover:animate-spin transition-all duration-1000"></div>
                </div>
                
                {/* Number display */}
                <div className={`text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${stat.gradient} mb-2 font-mono`}>
                  {counters[index]}{stat.suffix}
                </div>
                
                {/* Label */}
                <div className="text-lg text-gray-300 group-hover:text-white transition-colors font-medium">
                  {stat.label}
                </div>
                
                {/* Animated pulse effect */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`w-2 h-2 bg-${stat.color}-400 rounded-full animate-ping`}></div>
                </div>
                
                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-700/50 rounded-b-2xl overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${stat.gradient} transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 ease-out`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Bottom decoration */}
        <div className="flex justify-center mt-16">
          <div className="flex space-x-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-blue-400/50 rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}