'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg shadow-lg shadow-blue-500/25"></div>
              <span className="font-bold text-xl text-white">DigitalPro</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse ml-2"></div>
            </div>
            
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Yapay zeka, blockchain ve quantum teknolojileri ile dijital geleceği inşa ediyoruz. 
              <span className="text-blue-400"> Sınırsız potansiyelinizi keşfedin</span>.
            </p>
            
            {/* Tech badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {['AI/ML', 'Blockchain', 'Quantum', 'IoT', 'AR/VR'].map((tech, index) => (
                <span key={index} className="px-3 py-1 bg-gray-800/50 border border-gray-700/50 text-xs text-gray-300 rounded-full backdrop-blur-sm">
                  {tech}
                </span>
              ))}
            </div>
            
            {/* Social links */}
            <div className="flex space-x-4">
              {[
                { icon: 'ri-twitter-x-line', label: 'Twitter' },
                { icon: 'ri-linkedin-fill', label: 'LinkedIn' },
                { icon: 'ri-github-fill', label: 'GitHub' },
                { icon: 'ri-youtube-fill', label: 'YouTube' }
              ].map((social, index) => (
                <a key={index} href="#" className="group relative w-10 h-10 bg-gray-800/50 hover:bg-gray-700/50 rounded-lg flex items-center justify-center transition-all duration-300 cursor-pointer border border-gray-700/50 hover:border-gray-600/50 backdrop-blur-sm">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className={`${social.icon} text-lg text-gray-400 group-hover:text-white transition-colors`}></i>
                  </div>
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-white flex items-center">
              <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mr-3"></div>
              Quick Access
            </h3>
            <ul className="space-y-3">
              {[
                { label: 'AI Solutions', href: '#services' },
                { label: 'Blockchain Dev', href: '#portfolio' },
                { label: 'Quantum Computing', href: '#stats' },
                { label: 'Success Stories', href: '#testimonials' }
              ].map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="group flex items-center text-gray-400 hover:text-blue-400 transition-all duration-300 cursor-pointer">
                    <div className="w-1 h-1 bg-gray-600 rounded-full mr-3 group-hover:bg-blue-400 group-hover:scale-150 transition-all duration-300"></div>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-white flex items-center">
              <div className="w-1 h-6 bg-gradient-to-b from-emerald-500 to-cyan-500 rounded-full mr-3"></div>
              Connect
            </h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center border border-gray-700/50 group-hover:border-blue-500/50 transition-colors">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-phone-line text-sm"></i>
                  </div>
                </div>
                <span className="group-hover:text-blue-400 transition-colors">+90 212 555 0123</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center border border-gray-700/50 group-hover:border-purple-500/50 transition-colors">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-mail-line text-sm"></i>
                  </div>
                </div>
                <span className="group-hover:text-purple-400 transition-colors">ai@digitalpro.com.tr</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <div className="w-8 h-8 bg-gray-800/50 rounded-lg flex items-center justify-center border border-gray-700/50 group-hover:border-emerald-500/50 transition-colors">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-map-pin-line text-sm"></i>
                  </div>
                </div>
                <span className="group-hover:text-emerald-400 transition-colors">İstanbul Tech Hub</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-gray-400 text-sm">
              <span>&copy; 2024 DigitalPro</span>
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
              <span>Next-Gen Solutions</span>
              <div className="w-1 h-1 bg-gray-600 rounded-full"></div>
              <span>AI Powered</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-blue-400 transition-colors cursor-pointer">Privacy Policy</a>
              <a href="#" className="hover:text-purple-400 transition-colors cursor-pointer">Terms of Service</a>
              <a href="#" className="hover:text-emerald-400 transition-colors cursor-pointer">Cookies</a>
            </div>
          </div>
          
          {/* Status indicator */}
          <div className="flex justify-center mt-8">
            <div className="flex items-center space-x-2 px-4 py-2 bg-gray-800/50 rounded-full border border-gray-700/50 backdrop-blur-sm">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-gray-400">All Systems Operational</span>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}