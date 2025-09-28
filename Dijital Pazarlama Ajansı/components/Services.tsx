'use client';

import { useState } from 'react';

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const services = [
    {
      icon: 'ri-search-eye-line',
      title: 'AI-Powered SEO',
      description: 'Yapay zeka destekli SEO stratejileri ile arama motorlarında rakipsiz görünürlük.',
      features: ['Machine Learning Analiz', 'Otomatik Optimizasyon', 'Voice Search SEO', 'Predictive Analytics'],
      color: 'blue',
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: 'ri-robot-line',
      title: 'Social Media Automation',
      description: 'Otomasyon teknolojileri ile 7/24 aktif sosyal medya varlığı.',
      features: ['Akıllı İçerik Planlama', 'Chatbot Entegrasyonu', 'Sentiment Analysis', 'Auto Engagement'],
      color: 'purple',
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: 'ri-brain-line',
      title: 'Neural Content Marketing',
      description: 'Nöral ağ teknolojisi ile hedef kitleye özel dinamik içerik üretimi.',
      features: ['AI Content Generation', 'Personalizasyon', 'A/B Testing AI', 'Content Optimization'],
      color: 'cyan',
      gradient: 'from-cyan-500 to-teal-500'
    },
    {
      icon: 'ri-mail-send-line',
      title: 'Smart Email Marketing',
      description: 'Makine öğrenmesi ile kişiselleştirilmiş e-mail kampanyaları.',
      features: ['Behavior Tracking', 'Dynamic Content', 'Send Time Optimization', 'Predictive Scoring'],
      color: 'emerald',
      gradient: 'from-emerald-500 to-green-500'
    },
    {
      icon: 'ri-line-chart-line',
      title: 'Quantum Analytics',
      description: 'Gelişmiş veri analizi ile geleceği öngören iş zekası çözümleri.',
      features: ['Real-time Dashboards', 'Predictive Modeling', 'Customer Journey AI', 'ROI Forecasting'],
      color: 'orange',
      gradient: 'from-orange-500 to-red-500'
    },
    {
      icon: 'ri-rocket-line',
      title: 'Digital Transformation 4.0',
      description: 'Industry 4.0 teknolojileri ile tam dijital ekosistem dönüşümü.',
      features: ['IoT Integration', 'Blockchain Solutions', 'AR/VR Experiences', 'Cloud Native Apps'],
      color: 'violet',
      gradient: 'from-violet-500 to-purple-500'
    }
  ];

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full text-blue-300 text-sm mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
            Next-Gen Solutions
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-gradient-x">
              Teknoloji Destekli
            </span><br />
            Dijital Hizmetler
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Yapay zeka, makine öğrenmesi ve gelişmiş otomasyon teknolojileri ile geleceğin pazarlama çözümlerini sunuyoruz.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative bg-gray-800/50 backdrop-blur-xl p-8 rounded-2xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-500 transform hover:scale-105 cursor-pointer overflow-hidden"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Animated background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
              
              {/* Glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
                <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-${service.color}-500/25 group-hover:shadow-${service.color}-500/50`}>
                  <div className="w-8 h-8 flex items-center justify-center">
                    <i className={`${service.icon} text-2xl text-white`}></i>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  {service.title}
                </h3>
                
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors">
                      <div className="w-5 h-5 flex items-center justify-center mr-3">
                        <i className={`ri-check-line text-${service.color}-400`}></i>
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Hover indicator */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`w-3 h-3 bg-${service.color}-400 rounded-full animate-ping`}></div>
                </div>
              </div>
              
              {/* Animated border */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.gradient} p-[1px]`}>
                  <div className="w-full h-full bg-gray-800 rounded-2xl"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}