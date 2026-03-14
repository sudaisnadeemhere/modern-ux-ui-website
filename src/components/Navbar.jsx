import React from 'react';
import Logo from '../assets/logo.png'; 
const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 flex items-center justify-center">
            <img 
              src= {Logo}
              alt="Logo" 
              className="w-full h-full object-contain" 
            />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">CodeFlow</span>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="#features" className="hover:text-blue-400 transition-colors">Features</a>
          <a href="#pricing" className="hover:text-blue-400 transition-colors">Pricing</a>
          <a href="#testimonials" className="hover:text-blue-400 transition-colors">Testimonials</a>
        </div>

        {/* Action Button */}
        <div className="flex items-center">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-all">
            Get Started
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;