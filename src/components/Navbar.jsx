import React from 'react';

const Navbar = () => {
  return (
    <div className="bg-[#04122e] text-white p-4 rounded-t-2xl">
      <div className="flex justify-between items-center mb-6">
        {/* Logo Area */}
        <div className="flex items-center gap-2">
          <div className="bg-white text-blue-600 font-bold text-xl rounded-lg w-10 h-10 flex items-center justify-center">
            K
          </div>
          <div>
            <h1 className="font-bold text-lg leading-none tracking-wide">KAVENTRA</h1>
            <p className="text-[10px] text-gray-300 tracking-wider">TECHNOLOGIES</p>
          </div>
        </div>
        
        {/* Global Vision Badge */}
        <div className="border border-green-500/50 bg-green-900/30 px-2 py-1 rounded text-green-400 text-xs font-medium">
          Global Vision
        </div>
      </div>

      {/* Hero Text */}
      <h2 className="text-3xl font-bold leading-tight mb-3">
        Building Intelligence for Tomorrow.
      </h2>
      <p className="text-gray-300 text-sm mb-6 leading-relaxed">
        Innovative technology solutions for businesses, governments and communities.
      </p>

      {/* Buttons */}
      <div className="flex gap-3">
        <button className="bg-[#fbbf24] text-[#04122e] px-4 py-2 rounded-lg font-semibold text-sm flex-1">
          Explore Our Solutions
        </button>
        <button className="border border-gray-400 text-white px-4 py-2 rounded-lg font-semibold text-sm flex-1">
          Contact Us
        </button>
      </div>
    </div>
  );
};

export default Navbar;
