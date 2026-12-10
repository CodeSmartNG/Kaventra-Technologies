import React from 'react';
import { BookOpen, ShieldCheck, Landmark, RefreshCcw, UserCheck, ArrowRight, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';

const Products = () => {
  // Product Data Array
  const products = [
    {
      name: "Kaventra Academic",
      description: "A comprehensive school management system designed to streamline administration, student records, and academic performance tracking.",
      icon: <BookOpen className="w-8 h-8 text-blue-600" />,
      category: "Education Technology",
      link: "/contact", // Internal link for demo request
    },
    {
      name: "Kaventra ERMS",
      description: "Enterprise Resource Management System that integrates all your business processes into a single, unified platform for maximum efficiency.",
      icon: <RefreshCcw className="w-8 h-8 text-blue-600" />,
      category: "Software Engineering",
      link: "/contact",
    },
    {
      name: "Kaventra TruthWatch",
      description: "An advanced AI-driven monitoring and verification platform designed to detect anomalies and ensure data integrity in real-time.",
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      category: "Artificial Intelligence",
      link: "/contact",
    },
    {
      name: "Kaventra Exchange",
      description: "A secure and high-performance digital marketplace facilitating seamless financial transactions and asset management.",
      icon: <Landmark className="w-8 h-8 text-blue-600" />,
      category: "FinTech",
      link: "/contact",
    },
    {
      name: "Kaventra Mirath",
      description: "A specialized digital platform for secure legacy management, estate planning, and inheritance distribution.",
      icon: <UserCheck className="w-8 h-8 text-blue-600" />,
      category: "Government & Legal",
      link: "/contact",
    },
    {
      name: "Kaventra ID Maker",
      description: "A robust and scalable identity generation and verification system for organizations requiring secure credentialing.",
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />, 
      category: "Digital Infrastructure",
      link: "/contact",
    },
    // ---------------------------------------------------------
    // ADD YOUR NEW APPS/SOFTWARE BELOW LIKE THIS:
    // ---------------------------------------------------------
    {
      name: "My New Awesome App",
      description: "A revolutionary tool that helps users do XYZ faster and better than ever before. Built for the future.",
      icon: <Rocket className="w-8 h-8 text-blue-600" />, // Make sure Rocket is imported above
      category: "New Launch",
      link: "https://my-new-app.vercel.app", // Use an EXTERNAL URL here
    },
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-[#04122e] text-white py-16 px-6 md:px-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Flagship Products</h1>
        <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
          Discover the Kaventra suite of innovative solutions designed to empower businesses, governments, and communities globally.
        </p>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {products.map((product, index) => {
            // Check if the link is external (starts with http) or internal
            const isExternal = product.link.startsWith("http");

            return (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
              >
                {/* Icon & Category */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-colors">
                    {product.icon}
                  </div>
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-700 transition-colors">
                  {product.name}
                </h2>
                <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                  {product.description}
                </p>

                {/* Action Button (Dynamic based on link type) */}
                {isExternal ? (
                  <a 
                    href={product.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors mt-auto"
                  >
                    Launch App
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                ) : (
                  <Link 
                    to={product.link} 
                    className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors mt-auto"
                  >
                    Request a Demo
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
              </div>
            );
          })}

        </div>
      </div>
    </div>
  );
};

export default Products;
