import React from 'react';
import Navbar from '../components/Navbar';
import HeroImage from '../components/HeroImage';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';
import { Icons } from '../components/Icons';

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
    <div className="min-h-screen bg-gray-50 py-0 md:py-8 flex justify-center">
      {/* Container: Max width for desktop, full width for mobile */}
      <div className="w-full max-w-7xl bg-white shadow-xl rounded-none md:rounded-3xl overflow-hidden flex flex-col">
        
        {/* Header & Hero Text */}
        <Navbar />

        {/* Hero Image (Responsive height and negative margin on desktop to overlap slightly) */}
        <HeroImage />

        {/* Main Content Area */}
        <div className="px-6 md:px-10 lg:px-16 py-12 flex-grow">
          
          {/* Technology Divisions Grid */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Our Technology Divisions</h2>
            
            {/* Responsive Grid: 2 cols mobile, 3 cols tablet, 6 cols desktop */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
              {divisions.map((div, index) => (
                <ProductCard key={index} icon={div.icon} title={div.title} />
              ))}
            </div>
          </div>

          {/* Flagship Products List */}
          <div className="mb-8 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Our Flagship Products</h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              <span className="hover:text-blue-600 cursor-pointer transition-colors">Kaventra Academic</span> · 
              <span className="hover:text-blue-600 cursor-pointer transition-colors"> Kaventra ERMS</span> · 
              <span className="hover:text-blue-600 cursor-pointer transition-colors"> Kaventra TruthWatch</span> · 
              <span className="hover:text-blue-600 cursor-pointer transition-colors"> Kaventra Exchange</span> · 
              <span className="hover:text-blue-600 cursor-pointer transition-colors"> Kaventra Mirath</span> · 
              <span className="hover:text-blue-600 cursor-pointer transition-colors"> Kaventra ID Maker</span>
            </p>
          </div>

        </div>

        {/* Footer */}
        <Footer />
        
      </div>
    </div>
  );
};

export default Home;
