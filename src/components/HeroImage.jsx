import React from 'react';

const HeroImage = () => {
  return (
    <div className="relative w-full h-64 md:h-80 lg:h-[400px] rounded-2xl overflow-hidden shadow-2xl bg-[#021026] mt-6 lg:-mt-10 lg:mx-10 z-20">
      
      {/* If you have the actual image, uncomment this and remove the CSS art below: */}
      {/* <img src="/your-hero-image.jpg" alt="Digital Infrastructure" className="w-full h-full object-cover" /> */}

      {/* CSS Art Placeholder mimicking the screenshot */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/40 via-[#021026] to-[#021026]"></div>
      
      {/* Glowing Globe Effect */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-64 md:h-64 rounded-full border border-cyan-400/30 bg-cyan-400/5 blur-md shadow-[0_0_80px_rgba(34,211,238,0.3)]"></div>
      
      {/* Data Bars Container */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 flex items-end justify-center gap-1.5 md:gap-3 px-8 pb-0">
        {/* Neon Base Line */}
        <div className="absolute bottom-0 w-full h-1 bg-cyan-400/80 shadow-[0_0_20px_rgba(34,211,238,0.8)] z-10"></div>
        
        {/* Bars */}
        {[30, 50, 70, 40, 80, 100, 60, 90, 45, 75].map((height, i) => (
          <div 
            key={i} 
            style={{ height: `${height}%` }} 
            className="w-full max-w-[20px] md:max-w-[30px] bg-gradient-to-t from-cyan-500/20 to-cyan-400/80 rounded-t-sm z-0 relative"
          >
             {/* Inner glow highlight */}
             <div className="absolute top-0 left-0 w-full h-full bg-cyan-300/20 blur-sm"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroImage;
