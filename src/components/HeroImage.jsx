// src/components/HeroImage.jsx
import React from 'react';

const HeroImage = () => {
  return (
    <div className="relative w-full h-56 md:h-80 lg:h-[360px] rounded-2xl overflow-hidden shadow-2xl border border-blue-500/20 bg-[#021026]">
      
      {/* Glowing Circuit Board Image */}
      <img 
        src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80" 
        alt="Smart Digital Circuit Technology" 
        className="w-full h-full object-cover opacity-85"
      />

      {/* Blue Neon Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#021026] via-blue-900/20 to-transparent"></div>
      <div className="absolute inset-0 bg-blue-500/10 mix-blend-overlay"></div>

      {/* Small bottom-left badge like in screenshot */}
      <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-md px-3 py-1 rounded-lg text-white text-xs font-medium border border-white/10">
        bcg
      </div>
    </div>
  );
};

export default HeroImage;
