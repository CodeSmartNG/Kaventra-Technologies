import React from 'react';
import { Shield, Globe, Cpu, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Solutions = () => {
  const solutions = [
    {
      title: "Digital Transformation",
      description: "Modernize your legacy systems with cloud-native architecture. We help organizations transition smoothly to digital-first operations without disrupting daily workflows.",
      icon: <Cpu className="w-10 h-10 text-white" />,
      color: "bg-blue-600",
    },
    {
      title: "Smart Governance",
      description: "Empower public sector agencies with secure, transparent, and efficient digital infrastructure. From ID management to secure data exchange.",
      icon: <Shield className="w-10 h-10 text-white" />,
      color: "bg-[#04122e]",
    },
    {
      title: "Global Connectivity",
      description: "Bridge the digital divide with scalable infrastructure solutions. We build the networks that connect communities, businesses, and governments.",
      icon: <Globe className="w-10 h-10 text-white" />,
      color: "bg-yellow-500",
    }
  ];

  return (
    <div className="w-full bg-white min-h-screen">
      
      {/* Page Header */}
      <div className="bg-[#04122e] text-white py-20 px-6 md:px-16 text-center relative overflow-hidden">
        {/* Abstract background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"></div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-6 relative z-10">Our Solutions</h1>
        <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed relative z-10">
          We don't just build software; we solve complex, real-world challenges. Explore how Kaventra Technologies delivers global impact across sectors.
        </p>
      </div>

      {/* Solutions Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {solutions.map((solution, index) => (
            <div 
              key={index} 
              className="rounded-3xl p-8 bg-gray-50 border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              <div className={`${solution.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                {solution.icon}
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{solution.title}</h2>
              <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
                {solution.description}
              </p>
              <Link 
                to="/contact" 
                className="inline-flex items-center text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors mt-auto"
              >
                Discuss this solution
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          ))}

        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gray-50 py-16 px-6">
        <div className="max-w-4xl mx-auto bg-[#04122e] rounded-3xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/20 rounded-full blur-2xl"></div>
           
           <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 relative z-10">
             Ready to transform your organization?
           </h2>
           <p className="text-gray-300 mb-8 max-w-xl mx-auto relative z-10">
             Partner with Kaventra Technologies to build intelligence for tomorrow. Our experts are ready to tailor a solution for your specific needs.
           </p>
           <Link 
             to="/contact" 
             className="inline-block bg-[#fbbf24] text-[#04122e] px-8 py-3.5 rounded-lg font-bold text-lg hover:bg-yellow-400 transition-colors relative z-10"
           >
             Get in Touch
           </Link>
        </div>
      </div>

    </div>
  );
};

export default Solutions;
