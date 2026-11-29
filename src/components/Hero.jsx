// src/components/Hero.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import HeroImage from './HeroImage';

const Hero = () => {
  return (
    <div className="bg-[#04122e] text-white px-6 pt-12 pb-24 md:pt-20 md:pb-32 rounded-b-3xl relative overflow-hidden">
      
      {/* Background Glow effect */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-3xl rounded-full -mr-20 -mt-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Side: Text & Buttons */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-block border border-green-500/50 bg-green-900/30 px-3 py-1.5 rounded-md text-green-400 text-xs font-medium mb-6">
            Global Vision
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 tracking-tight">
            Building Intelligence for Tomorrow.
          </h2>
          
          <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
            Innovative technology solutions for businesses, governments and communities.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link 
              to="/solutions" 
              className="bg-[#fbbf24] text-[#04122e] px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-yellow-500 transition-colors w-full sm:w-auto text-center"
            >
              Explore Our Solutions
            </Link>
            <Link 
              to="/contact" 
              className="border border-gray-400 text-white px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-white/10 transition-colors w-full sm:w-auto text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Right Side: Hero Image (Visible only on large screens) */}
        <div className="hidden lg:block lg:w-1/2">
          <HeroImage />
        </div>

      </div>
    </div>
  );
};

export default Hero;
