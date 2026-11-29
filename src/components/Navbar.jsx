import React from 'react';

const Navbar = () => {
  return (
    <div className="bg-[#04122e] text-white p-6 md:p-10 lg:px-20 lg:py-16 rounded-t-2xl lg:rounded-2xl relative overflow-hidden">
      {/* Background abstract styling for desktop */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/40 to-transparent hidden lg:block pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-8">
        
        {/* Left Side: Logo & Text */}
        <div className="flex-1 max-w-2xl">
          <div className="flex justify-between items-center mb-8 lg:mb-6 w-full">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-white text-blue-600 font-bold text-2xl rounded-xl w-12 h-12 flex items-center justify-center shadow-sm">
                K
              </div>
              <div>
                <h1 className="font-bold text-xl md:text-2xl leading-none tracking-wide">KAVENTRA</h1>
                <p className="text-[10px] md:text-xs text-gray-300 tracking-widest mt-1">TECHNOLOGIES</p>
              </div>
            </div>
            
            {/* Global Vision Badge */}
            <div className="border border-green-500/50 bg-green-900/30 px-3 py-1.5 rounded-md text-green-400 text-xs font-medium">
              Global Vision
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 tracking-tight">
            Building Intelligence for Tomorrow.
          </h2>
          <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed max-w-xl">
            Innovative technology solutions for businesses, governments and communities.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[#fbbf24] text-[#04122e] px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-yellow-500 transition-colors w-full sm:w-auto">
              Explore Our Solutions
            </button>
            <button className="border border-gray-400 text-white px-8 py-3.5 rounded-lg font-semibold text-base hover:bg-white/10 transition-colors w-full sm:w-auto">
              Contact Us
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
