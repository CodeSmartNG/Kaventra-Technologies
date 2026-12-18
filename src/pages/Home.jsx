// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import HeroImage from '../components/HeroImage';
import ProductCard from '../components/ProductCard';
import { Icons } from '../components/Icons';
import { Link } from 'react-router-dom';
import { 
  Rocket, 
  ArrowRight, 
  AppWindow, 
  Globe, 
  GraduationCap, 
  Video, 
  Code2, 
  BrainCircuit, 
  Landmark, 
  Cloud 
} from 'lucide-react';

const Home = () => {
  // 1. Top "Our Products" Quick Grid (Matches your screenshot)
  const topProducts = [
    {
      title: "School Management",
      subtitle: "Smart education administration and student tracking.",
      icon: <GraduationCap className="w-7 h-7 text-gray-900" />,
      link: "https://code-smart-ng-academic-three.vercel.app/login",
      external: true
    },
    {
      title: "AI Video Studio",
      subtitle: "AI video generation and automated content creation.",
      icon: <Video className="w-7 h-7 text-gray-900" />,
      link: "/products",
      external: false
    },
    {
      title: "STEM Education",
      subtitle: "Online courses, quizzes, and student progress tracking.",
      icon: <Code2 className="w-7 h-7 text-gray-900" />,
      link: "https://code-stem-education-system-i5dv.vercel.app/",
      external: true
    },
    {
      title: "Kaventra ERMS SAS",
      subtitle: "Election Result Management System across Nigeria.",
      icon: <Landmark className="w-7 h-7 text-gray-900" />,
      link: "https://erms-frontend-mu.vercel.app/",
      external: true
    },
    {
      title: "ID Card Maker",
      subtitle: "Generate professional front-and-back QR verified ID cards.",
      icon: <AppWindow className="w-7 h-7 text-gray-900" />,
      link: "https://codesmartngidcardmaker-frontend.vercel.app/login?redirect=%2Fcards%2Fhistory",
      external: true
    },
    {
      title: "Monogram Designs",
      subtitle: "Multi-vendor embroidery design marketplace.",
      icon: <Globe className="w-7 h-7 text-gray-900" />,
      link: "https://kaventra-embroidery-theta.vercel.app/",
      external: true
    },
  ];

  // 2. Technology Divisions
  const divisions = [
    { title: "Software Engineering", icon: Icons.Software },
    { title: "Artificial Intelligence", icon: Icons.AI },
    { title: "FinTech", icon: Icons.FinTech },
    { title: "Education Technology", icon: Icons.Education },
    { title: "Government Solutions", icon: Icons.Government },
    { title: "Digital Infrastructure", icon: Icons.Infrastructure },
  ];

  // 3. Detailed Featured Apps (Your real links with short descriptions for clean cards)
  const featuredApps = [
    {
      name: "Kaventra School Management",
      tagline: "Smart School Management, Better Learning.",
      description:
        "A modern school management platform for African schools to digitize admissions, attendance, results, fees, and parent engagement with role-specific dashboards.",
      url: "https://code-smart-ng-academic-three.vercel.app/login",
      icon: <Rocket className="w-8 h-8 text-white" />
    },
    {
      name: "Kaventra STEM Education",
      tagline: "Empowering the Next Generation Through Technology.",
      description:
        "An online STEM learning platform connecting students and teachers through courses, video lessons, quizzes, assessments, and progress tracking.",
      url: "https://code-stem-education-system-i5dv.vercel.app/",
      icon: <Rocket className="w-8 h-8 text-white" />
    },
    {
      name: "Kaventra ERMS SAS",
      tagline: "Election Result Management System.",
      description:
        "A structured election data platform covering states, LGAs, wards, and polling units to monitor activities and centralize result reporting in Nigeria.",
      url: "https://erms-frontend-mu.vercel.app/",
      icon: <Landmark className="w-8 h-8 text-white" />
    },
    {
      name: "Kaventra ID Card Maker",
      tagline: "Smart ID Card Management Portal.",
      description:
        "Manage member info, upload photos, generate professional front-and-back ID cards, create unique membership numbers, and verify via QR code.",
      url: "https://codesmartngidcardmaker-frontend.vercel.app/login?redirect=%2Fcards%2Fhistory",
      icon: <AppWindow className="w-8 h-8 text-white" />
    },
    {
      name: "Kaventra Monogram Designs",
      tagline: "Embroidery Design Marketplace.",
      description:
        "A multi-vendor digital marketplace connecting embroidery businesses, fashion designers, and tailors across Nigeria with machine-ready designs.",
      url: "https://kaventra-embroidery-theta.vercel.app/",
      icon: <Globe className="w-8 h-8 text-white" />
    },
  ];

  return (
    <div className="flex flex-col bg-white">
      
      {/* Dark Hero Card Wrapper (Matches Screenshot) */}
      <div className="bg-[#04122e] md:rounded-3xl md:mx-6 md:mt-6 p-2 md:p-6 shadow-xl">
        <Hero />
        
        {/* Hero Image inside the dark card */}
        <div className="px-4 pb-6 md:px-6 md:pb-4">
          <HeroImage />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="px-6 md:px-12 lg:px-16 py-12 bg-white flex-grow">
        
        <div className="max-w-7xl mx-auto">
          
          {/* Our Products Quick Grid (Matches Screenshot) */}
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Our Products
            </h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {topProducts.map((item, index) => {
                const CardWrapper = item.external ? 'a' : Link;
                const linkProps = item.external 
                  ? { href: item.link, target: "_blank", rel: "noopener noreferrer" } 
                  : { to: item.link };

                return (
                  <CardWrapper 
                    key={index}
                    {...linkProps}
                    className="bg-gray-100 hover:bg-gray-200/80 rounded-2xl p-5 md:p-6 transition-all flex flex-col justify-between group border border-gray-200/60"
                  >
                    <div>
                      <div className="mb-4 p-2.5 bg-white rounded-xl w-fit shadow-sm">
                        {item.icon}
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-1 leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                    
                    <div className="mt-4 flex items-center text-blue-600 font-semibold text-xs md:text-sm">
                      {item.external ? "Launch App" : "Learn more"}
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardWrapper>
                );
              })}
            </div>
          </div>

          {/* Detailed Featured Apps Grid */}
          <div className="mb-20">
            <div className="flex items-center gap-3 mb-8">
              <Rocket className="text-blue-600 w-8 h-8" />
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Explore Our Latest Apps</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredApps.map((app, index) => (
                <div 
                  key={index} 
                  className="bg-gradient-to-br from-[#04122e] to-blue-900 rounded-3xl p-8 shadow-lg relative overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-yellow-400/40 transition-colors duration-500"></div>

                  <div className="relative z-10">
                    <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20 mb-6">
                      {app.icon}
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-1">{app.name}</h3>
                    <p className="text-yellow-400 text-xs font-semibold mb-3">{app.tagline}</p>
                    <p className="text-gray-300 text-sm leading-relaxed mb-8">
                      {app.description}
                    </p>
                  </div>

                  <a 
                    href={app.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full bg-[#fbbf24] text-[#04122e] px-6 py-3 rounded-xl font-bold text-sm hover:bg-yellow-400 transition-all shadow-md relative z-10"
                  >
                    Launch App
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Divisions Grid */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">Our Technology Divisions</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
              {divisions.map((div, index) => (
                <ProductCard key={index} icon={div.icon} title={div.title} />
              ))}
            </div>
          </div>

          {/* Flagship Products List */}
          <div className="mb-12 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Our Flagship Products</h2>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed bg-gray-50 p-6 rounded-2xl border border-gray-200/80">
              <Link to="/products" className="hover:text-blue-600 font-medium transition-colors">Kaventra Academic</Link> · 
              <Link to="/products" className="hover:text-blue-600 font-medium transition-colors"> Kaventra ERMS</Link> · 
              <Link to="/products" className="hover:text-blue-600 font-medium transition-colors"> Kaventra TruthWatch</Link> · 
              <Link to="/products" className="hover:text-blue-600 font-medium transition-colors"> Kaventra Exchange</Link> · 
              <Link to="/products" className="hover:text-blue-600 font-medium transition-colors"> Kaventra Mirath</Link> · 
              <Link to="/products" className="hover:text-blue-600 font-medium transition-colors"> Kaventra ID Maker</Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
