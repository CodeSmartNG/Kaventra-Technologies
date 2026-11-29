// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Icons } from '../components/Icons';
import HeroImage from '../components/HeroImage'; // For mobile view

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
            <span className="hover:text-blue-600 cursor-pointer font-medium transition-colors">Kaventra Academic</span> · 
            <span className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra ERMS</span> · 
            <span className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra TruthWatch</span> · 
            <span className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra Exchange</span> · 
            <span className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra Mirath</span> · 
            <span className="hover:text-blue-600 cursor-pointer font-medium transition-colors"> Kaventra ID Maker</span>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Home;
