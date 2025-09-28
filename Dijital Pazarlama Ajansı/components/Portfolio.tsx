'use client';

import { useState } from 'react';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filters = [
    { id: 'all', label: 'Tüm Projeler', icon: 'ri-grid-line' },
    { id: 'ecommerce', label: 'E-ticaret', icon: 'ri-shopping-cart-line' },
    { id: 'saas', label: 'SaaS Platforms', icon: 'ri-cloud-line' },
    { id: 'mobile', label: 'Mobile Apps', icon: 'ri-smartphone-line' },
    { id: 'ai', label: 'AI Solutions', icon: 'ri-robot-line' }
  ];

  const projects = [
    {
      id: 1,
      title: 'TechStore E-ticaret Platform',
      category: 'ecommerce',
      description: 'AI destekli kişiselleştirme ile %400 dönüşüm artışı',
      image: 'https://readdy.ai/api/search-image?query=Modern%20e-commerce%20website%20interface%20with%20AI-powered%20product%20recommendations%2C%20dark%20theme%20design%2C%20sleek%20product%20cards%2C%20shopping%20cart%20functionality%2C%20tech%20gadgets%20displayed%2C%20futuristic%20UI%20elements%2C%20holographic%20effects&width=600&height=400&seq=portfolio-1&orientation=landscape',
      tech: ['Next.js', 'AI/ML', 'Stripe', 'PostgreSQL'],
      metrics: { conversion: '+400%', revenue: '$2.5M', users: '150K' },
      color: 'blue'
    },
    {
      id: 2,
      title: 'CloudAnalytics SaaS Dashboard',
      category: 'saas',
      description: 'Real-time veri analizi ve predictive insights platformu',
      image: 'https://readdy.ai/api/search-image?query=Professional%20SaaS%20dashboard%20interface%20with%20data%20analytics%20charts%2C%20real-time%20metrics%2C%20dark%20modern%20UI%20design%2C%20graphs%20and%20statistics%2C%20cloud%20computing%20visualization%2C%20futuristic%20data%20visualization&width=600&height=400&seq=portfolio-2&orientation=landscape',
      tech: ['React', 'D3.js', 'Python', 'AWS'],
      metrics: { users: '50K+', uptime: '99.9%', satisfaction: '4.8/5' },
      color: 'purple'
    },
    {
      id: 3,
      title: 'FitTrack Mobile Uygulaması',
      category: 'mobile',
      description: 'AI fitness coach ile kişiselleştirilmiş antrenman deneyimi',
      image: 'https://readdy.ai/api/search-image?query=Mobile%20fitness%20app%20interface%20showing%20workout%20tracking%2C%20AI%20coach%20recommendations%2C%20dark%20themed%20mobile%20UI%2C%20exercise%20statistics%2C%20health%20metrics%20dashboard%2C%20modern%20app%20design&width=600&height=400&seq=portfolio-3&orientation=landscape',
      tech: ['React Native', 'TensorFlow', 'Firebase', 'HealthKit'],
      metrics: { downloads: '500K+', rating: '4.7', retention: '85%' },
      color: 'emerald'
    },
    {
      id: 4,
      title: 'SmartBot AI Asistanı',
      category: 'ai',
      description: 'Doğal dil işleme ile müşteri hizmetlerinde %90 otomasyon',
      image: 'https://readdy.ai/api/search-image?query=AI%20chatbot%20interface%20with%20natural%20language%20processing%2C%20conversation%20bubbles%2C%20smart%20assistant%20features%2C%20dark%20futuristic%20design%2C%20neural%20network%20visualization%2C%20automated%20customer%20service&width=600&height=400&seq=portfolio-4&orientation=landscape',
      tech: ['Python', 'OpenAI', 'NLP', 'Docker'],
      metrics: { automation: '90%', response: '0.5s', languages: '15+' },
      color: 'orange'
    },
    {
      id: 5,
      title: 'CryptoTrade Platform',
      category: 'saas',
      description: 'Blockchain tabanlı güvenli kripto trading platformu',
      image: 'https://readdy.ai/api/search-image?query=Cryptocurrency%20trading%20platform%20interface%20with%20price%20charts%2C%20market%20data%2C%20blockchain%20visualization%2C%20dark%20professional%20trading%20UI%2C%20real-time%20crypto%20metrics%2C%20futuristic%20financial%20dashboard&width=600&height=400&seq=portfolio-5&orientation=landscape',
      tech: ['Vue.js', 'Blockchain', 'Web3', 'Redis'],
      metrics: { volume: '$50M+', trades: '1M+', security: 'AAA' },
      color: 'cyan'
    },
    {
      id: 6,
      title: 'EcoMarket Sürdürülebilir E-ticaret',
      category: 'ecommerce',
      description: 'Karbon ayak izi takipli çevre dostu alışveriş deneyimi',
      image: 'https://readdy.ai/api/search-image?query=Sustainable%20e-commerce%20platform%20with%20eco-friendly%20product%20showcase%2C%20carbon%20footprint%20tracking%2C%20green%20technology%20interface%2C%20environmental%20impact%20metrics%2C%20dark%20modern%20eco%20design&width=600&height=400&seq=portfolio-6&orientation=landscape',
      tech: ['Svelte', 'GraphQL', 'Supabase', 'Stripe Climate'],
      metrics: { impact: '-40% CO2', products: '10K+', communities: '500+' },
      color: 'green'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-full text-purple-300 text-sm mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-purple-400 rounded-full mr-2 animate-pulse"></div>
            Innovation Showcase
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-400 animate-gradient-x">
              Dijital Başyapıtlar
            </span><br />
            Portfolyosu
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Teknoloji ve yaratıcılığın buluştuğu noktada ortaya çıkan, sektör lideri projelerimiz.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`group flex items-center px-6 py-3 rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700/50 backdrop-blur-sm'
              }`}
            >
              <div className="w-5 h-5 flex items-center justify-center mr-2">
                <i className={`${filter.icon} text-lg`}></i>
              </div>
              <span>{filter.label}</span>
            </button>
          ))}
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group relative bg-gray-800/30 backdrop-blur-xl rounded-2xl overflow-hidden border border-gray-700/50 hover:border-gray-600/50 transition-all duration-500 transform hover:scale-105 cursor-pointer"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                
                {/* Floating tech badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {project.tech.slice(0, 2).map((tech, techIndex) => (
                    <span key={techIndex} className="px-3 py-1 bg-black/50 backdrop-blur-sm text-xs text-white rounded-full border border-gray-700/50">
                      {tech}
                    </span>
                  ))}
                  {project.tech.length > 2 && (
                    <span className="px-3 py-1 bg-black/50 backdrop-blur-sm text-xs text-gray-300 rounded-full border border-gray-700/50">
                      +{project.tech.length - 2}
                    </span>
                  )}
                </div>
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                      <div className="w-8 h-8 flex items-center justify-center">
                        <i className="ri-eye-line text-2xl text-white"></i>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-6">
                <div className={`inline-block w-3 h-3 bg-${project.color}-400 rounded-full mb-4 animate-pulse`}></div>
                
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Metrics */}
                <div className="flex justify-between items-center text-xs text-gray-500">
                  {Object.entries(project.metrics).map(([key, value], metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <div className={`text-${project.color}-400 font-bold`}>{value}</div>
                      <div className="capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Animated border */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-${project.color}-500/50 to-purple-500/50 p-[1px]`}>
                  <div className="w-full h-full bg-gray-800 rounded-2xl"></div>
                </div>
              </div>
              
              {/* Glow effect */}
              <div className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-${project.color}-500/20 to-purple-500/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
            </div>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <a href="#contact" className="group inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-lg font-semibold transition-all duration-300 cursor-pointer transform hover:scale-105 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40">
            <span>Tüm Projeleri Görüntüle</span>
            <div className="w-5 h-5 flex items-center justify-center ml-2 transform group-hover:translate-x-1 transition-transform">
              <i className="ri-arrow-right-line"></i>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}