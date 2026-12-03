import React from 'react';
import { Building2, Landmark, GraduationCap, Coins, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Businesses = () => {
  const businessSectors = [
    {
      title: "Public Sector & Government",
      description: "Secure, transparent, and scalable digital infrastructure for national agencies, local governments, and public institutions.",
      icon: <Landmark className="w-8 h-8 text-blue-600" />,
      tags: ["Smart Governance", "Identity Management", "Data Security"]
    },
    {
      title: "Financial Services & FinTech",
      description: "Next-generation financial platforms, secure digital exchanges, and compliance tools for modern banking and asset management.",
      icon: <Coins className="w-8 h-8 text-blue-600" />,
      tags: ["Digital Wallets", "Secure Exchanges", "RegTech"]
    },
    {
      title: "Education & Academia",
      description: "Empowering schools and universities with comprehensive management systems and advanced e-learning technologies.",
      icon: <GraduationCap className="w-8 h-8 text-blue-600" />,
      tags: ["Student ERMS", "E-Learning", "Campus Security"]
    },
    {
      title: "Enterprise & Corporate",
      description: "Custom software engineering and AI integration to streamline operations, boost productivity, and drive growth.",
      icon: <Building2 className="w-8 h-8 text-blue-600" />,
      tags: ["ERP Systems", "AI Automation", "Cloud Migration"]
    }
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      
      {/* Page Header */}
      <div className="bg-[#04122e] text-white py-16 px-6 md:px-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Businesses</h1>
        <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          Delivering specialized technology solutions across diverse sectors to drive global impact and innovation.
        </p>
      </div>

      {/* Business Sectors List */}
      <div className="max-w-5xl mx-auto px-6 md:px-16 py-16">
        <div className="space-y-6">
          
          {businessSectors.map((sector, index) => (
            <div 
              key={index}
              className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col md:flex-row gap-6 items-start"
            >
              {/* Icon */}
              <div className="bg-blue-50 p-4 rounded-xl">
                {sector.icon}
              </div>

              {/* Content */}
              <div className="flex-grow">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{sector.title}</h2>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {sector.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {sector.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-4 md:mt-0 w-full md:w-auto flex justify-end">
                <Link 
                  to="/solutions"
                  className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg transition-colors"
                >
                  View Solutions
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
};

export default Businesses;
