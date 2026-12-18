// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Cpu, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <div className="bg-[#04122e] text-white px-6 pt-8 pb-6 md:pt-12 md:pb-8 rounded-t-3xl relative overflow-hidden">
      
      {/* Background Glow effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Row: Chip Logo & Technology Badge */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500/20 border border-blue-400/30 p-2.5 rounded-xl text-cyan-400 shadow-inner">
              <Cpu size={28} />
            </div>
            <div>
              <h1 className="font-bold text-xl md:text-2xl text-white leading-none tracking-wide">
                KAVENTRA
              </h1>
              <p className="text-xs text-gray-300 tracking-widest mt-1.5">
                TECHNOLOGIES
              </p>
            </div>
          </div>

          <div className="border border-green-500/40 bg-green-900/30 px-3.5 py-1.5 rounded-full text-green-400 text-xs font-medium">
            Technology
          </div>
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight text-white">
          Building Smart Digital Solutions for a Better Tomorrow.
        </h2>
        
        {/* Subtext */}
        <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-2xl">
          We develop innovative software, intelligent platforms and digital solutions for businesses, schools and organisations.
        </p>

        {/* Primary Action Button */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/products" 
            className="inline-flex items-center justify-center bg-[#0284c7] hover:bg-[#0369a1] text-white px-8 py-4 rounded-xl font-bold text-base md:text-lg transition-all shadow-lg hover:scale-[1.02] w-full sm:w-auto"
          >
            Explore Our Products
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Hero;
