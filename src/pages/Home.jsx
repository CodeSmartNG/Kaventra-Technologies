// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Icons } from '../components/Icons';
import HeroImage from '../components/HeroImage';
import { Rocket, ArrowRight } from 'lucide-react'; // Added for the Ad
import { Link } from 'react-router-dom'; // Added for the Ad

const Home = () => {
  const divisions = [
    { title: "Software Engineering", icon: Icons.Software },
    { title: "Artificial Intelligence", icon: Icons.AI },
    { title: "FinTech", icon: Icons.FinTech },
    { title: "Education Technology", icon: Icons.Education },
    { title: "Government Solutions", icon: Icons.Government },
    { title: "Digital Infrastructure", icon: Icons.Infrastructure },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Hero />

      {/* Mobile Hero Image (Only shows on smaller screens) */}
      <div className="lg:hidden px-6 -mt-16 relative z-20">
        <HeroImage />
      </div>

      {/* Main Content Area */}
      <div className="px-6 md:px-10 lg:px-16 py-16 bg-gray-50 flex-grow">
        
        {/* --------------------------------------------------------- */}
        {/* FEATURED APP AD / ANNOUNCEMENT                            */}
        {/* --------------------------------------------------------- */}
        <div className="max-w-7xl mx-auto mb-16">
          <div className="bg-gradient-to-r from-[#04122e] to-blue-900 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between shadow-xl relative overflow-hidden group">
            
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400/20 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-yellow-400/30 transition-colors duration-500"></div>

            <div className="flex items-center gap-6 mb-6 md:mb-0 relative z-10">
              <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/20">
                <Rocket className="w-10 h-10 text-yellow-400" />
              </div>
              <div>
                <span className="text-yellow-400 text-xs font-bold uppercase tracking-wider mb-1 block">New Launch</span>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Try our new app!</h2>
                <p className="text-gray-300 text-sm md:text-base max-w-lg">
                  Experience the future of technology with our latest software release. Built to solve your biggest challenges.
                </p>
              </div>
            </div>

            <div className="relative z-10 w-full md:w-auto">
              {/* Replace '#' with your new app's Vercel URL */}
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full md:w-auto bg-[#fbbf24] text-[#04122e] px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-400 transition-all hover:scale-105 shadow-lg"
              >
                Launch App
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </div>
          </div>
        </div>
        {/* --------------------------------------------------------- */}

        {/* Technology Divisions Grid */}
        <div className="mb-16 max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Our Technology Divisions</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {divisions.map((div, index) => (
              <ProductCard key={index} icon={div.icon} title={div.title} />
            ))}
          </div>
        </div>

        {/* Flagship Products List */}
        <div className="mb-12 max-w-4xl mx-auto text-center lg:text-left">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Our Flagship Products</h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <Link to="/products" className="hover:text-blue-600 cursor-pointer font-medium transition-colors">Kaventra Academic</Link> · 
            <Link to="/products" className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra ERMS</Link> · 
            <Link to="/products" className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra TruthWatch</Link> · 
            <Link to="/products" className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra Exchange</Link> · 
            <Link to="/products" className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra Mirath</Link> · 
            <Link to="/products" className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra ID Maker</Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Home;
