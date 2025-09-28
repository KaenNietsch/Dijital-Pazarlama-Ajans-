'use client';

import { useState, useEffect } from 'react';

export default function Testimonials() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  const testimonials = [
    {
      id: 1,
      name: 'Ahmet Yılmaz',
      title: 'CTO',
      company: 'TechVision Startup',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Turkish%20tech%20executive%20with%20confident%20smile%2C%20modern%20office%20environment%2C%20futuristic%20background%20with%20holographic%20elements%2C%2035-45%20years%20old%2C%20business%20suit%2C%20innovation%20leader%20portrait&width=200&height=200&seq=testimonial-tech-1&orientation=squarish',
      text: 'DigitalPro\'nun AI destekli çözümleri sayesinde platformumuzun performansı 10 kat arttı. Gerçek anlamda dijital dönüşüm yaşadık.',
      rating: 5,
      metrics: { improvement: '1000%', time: '3 ay', roi: '450%' },
      color: 'blue'
    },
    {
      id: 2,
      name: 'Dr. Elif Demir',
      title: 'Innovation Director',
      company: 'QuantumSoft Labs',
      image: 'https://readdy.ai/api/search-image?query=Professional%20Turkish%20female%20tech%20leader%20with%20modern%20hairstyle%2C%20laboratory%20background%20with%20quantum%20computing%20elements%2C%20confident%20expression%2C%20futuristic%20technology%20environment%2C%20innovation%20expert&width=200&height=200&seq=testimonial-tech-2&orientation=squarish',
      text: 'Machine learning entegrasyonları ve otomasyon sistemleri ile iş süreçlerimizi tamamen yeniden tasarladık. Muhteşem sonuçlar!',
      rating: 5,
      metrics: { efficiency: '85%', automation: '90%', cost: '-60%' },
      color: 'purple'
    },
    {
      id: 3,
      name: 'Mehmet Kaan Öztürk',
      title: 'Founder & CEO',
      company: 'NextGen Dynamics',
      image: 'https://readdy.ai/api/search-image?query=Young%20Turkish%20entrepreneur%20with%20innovative%20mindset%2C%20startup%20office%20background%20with%20multiple%20monitors%20and%20tech%20gadgets%2C%20confident%20leadership%20pose%2C%20modern%20business%20casual%20attire&width=200&height=200&seq=testimonial-tech-3&orientation=squarish',
      text: 'Blockchain entegrasyonu ve smart contract geliştirme projemizde DigitalPro ekibinin uzmanlığı bizim için oyun değiştirici oldu.',
      rating: 5,
      metrics: { growth: '300%', security: '99.9%', speed: '5x' },
      color: 'emerald'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating particles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border border-emerald-500/30 rounded-full text-emerald-300 text-sm mb-6 backdrop-blur-sm">
            <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
            Success Stories
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 animate-gradient-x">
              Teknoloji Liderleri
            </span><br />
            Ne Diyor?
          </h2>
          
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Dijital dönüşüm yolculuğunda birlikte çalıştığımız sektör liderlerinin deneyimleri.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Main testimonial card */}
          <div className="relative bg-gray-800/30 backdrop-blur-xl rounded-3xl border border-gray-700/50 p-8 md:p-12 overflow-hidden">
            {/* Animated background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br from-${testimonials[currentSlide].color}-500/10 via-transparent to-purple-500/10 transition-all duration-1000`}></div>
            
            {/* Content */}
            <div className="relative z-10">
              {/* Rating stars */}
              <div className="flex justify-center mb-6">
                <div className="flex space-x-1">
                  {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                    <div key={i} className="w-6 h-6 flex items-center justify-center">
                      <i className="ri-star-fill text-2xl text-yellow-400 animate-pulse" style={{ animationDelay: `${i * 0.1}s` }}></i>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Quote */}
              <blockquote className="text-xl md:text-2xl text-center text-gray-200 mb-8 leading-relaxed italic font-light">
                "{testimonials[currentSlide].text}"
              </blockquote>
              
              {/* Metrics */}
              <div className="flex justify-center space-x-8 mb-8">
                {Object.entries(testimonials[currentSlide].metrics).map(([key, value], index) => (
                  <div key={index} className="text-center">
                    <div className={`text-2xl font-bold text-${testimonials[currentSlide].color}-400 animate-pulse`}>
                      {value}
                    </div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide">
                      {key}
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Author info */}
              <div className="flex items-center justify-center space-x-6">
                <div className="relative">
                  <img 
                    src={testimonials[currentSlide].image}
                    alt={testimonials[currentSlide].name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-gray-700/50 shadow-lg"
                  />
                  {/* Animated ring */}
                  <div className={`absolute inset-0 rounded-full border-2 border-${testimonials[currentSlide].color}-400/50 animate-ping`}></div>
                </div>
                
                <div className="text-center">
                  <div className="font-bold text-xl text-white mb-1">
                    {testimonials[currentSlide].name}
                  </div>
                  <div className={`text-${testimonials[currentSlide].color}-400 font-medium mb-1`}>
                    {testimonials[currentSlide].title}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {testimonials[currentSlide].company}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute top-8 left-8 w-16 h-16 border-2 border-gray-700/30 rounded-full"></div>
            <div className="absolute bottom-8 right-8 w-12 h-12 border-2 border-gray-600/30 rounded-full"></div>
          </div>

          {/* Navigation arrows */}
          <button 
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 bg-gray-800/80 backdrop-blur-sm rounded-full border border-gray-700/50 flex items-center justify-center hover:bg-gray-700/80 transition-all duration-300 cursor-pointer transform hover:scale-110 shadow-lg"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-300"></i>
            </div>
          </button>
          
          <button 
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 bg-gray-800/80 backdrop-blur-sm rounded-full border border-gray-700/50 flex items-center justify-center hover:bg-gray-700/80 transition-all duration-300 cursor-pointer transform hover:scale-110 shadow-lg"
          >
            <div className="w-6 h-6 flex items-center justify-center">
              <i className="ri-arrow-right-line text-xl text-gray-300"></i>
            </div>
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`relative w-4 h-4 rounded-full transition-all duration-300 cursor-pointer ${
                  currentSlide === index 
                    ? `bg-${testimonials[index].color}-400 shadow-lg shadow-${testimonials[index].color}-500/50` 
                    : 'bg-gray-700 hover:bg-gray-600'
                }`}
              >
                {currentSlide === index && (
                  <div className={`absolute inset-0 rounded-full bg-${testimonials[index].color}-400 animate-ping`}></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom decoration */}
        <div className="flex justify-center mt-16">
          <div className="flex space-x-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="w-1 h-8 bg-gradient-to-t from-gray-700 to-transparent rounded-full animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}