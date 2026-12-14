// src/pages/Home.jsx
import React from 'react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { Icons } from '../components/Icons';
import HeroImage from '../components/HeroImage';
import { Rocket, ArrowRight, AppWindow, Globe } from 'lucide-react'; 
import { Link } from 'react-router-dom'; 

const Home = () => {
  const divisions = [
    { title: "Software Engineering", icon: Icons.Software },
    { title: "Artificial Intelligence", icon: Icons.AI },
    { title: "FinTech", icon: Icons.FinTech },
    { title: "Education Technology", icon: Icons.Education },
    { title: "Government Solutions", icon: Icons.Government },
    { title: "Digital Infrastructure", icon: Icons.Infrastructure },
  ];

  // ---------------------------------------------------------
  // ADD YOUR MULTIPLE APP LINKS HERE
  // ---------------------------------------------------------
  const featuredApps = [
       
      {
  name: "Kaventra School Management",
  tagline: "Smart School Management, Better Learning.",
  description:
    "Kaventra is a modern school management platform built by Kaventra Technologies to help African schools digitize their daily operations. From admissions and attendance to results, fees, and parent engagement, Kaventra gives every stakeholder a powerful, role-specific dashboard — securely, reliably, and at an affordable price.\n\n🏫 For School Owners — Manage your entire school from one dashboard: pupils, staff, fees, classes, and subscriptions. Supports both Primary and Secondary sections seamlessly.\n\n👩‍🏫 For Teachers — Mark attendance, publish homework, record results, and communicate with admins in one simple, fast portal.\n\n👨‍👩‍👧 For Parents — Track your child's attendance, results, fees, and report cards in real time. Stay connected to the school anytime, anywhere.",
  url: "https://code-smart-ng-academic-three.vercel.app/login",
  icon: <Rocket className="w-8 h-8 text-white" />,
},
{
  name: "Kaventra STEM Education",
  tagline: "Empowering the Next Generation Through Technology and STEM Education.",
  description:
    "Kaventra Education System is an online STEM learning platform designed to connect students and teachers through digital education. It provides a platform for learning, teaching, accessing courses, taking quizzes, and monitoring academic progress.\n\nMain Features:\n• Online courses and learning materials\n• Student and teacher dashboards\n• Video-based learning\n• Quizzes and assessments\n• Student progress tracking\n• Online payments for premium learning content\n• Teacher and student communication",
  url: "https://code-stem-education-system-i5dv.vercel.app/",
  icon: <Rocket className="w-8 h-8 text-white" />,
},

       {
      name: "My First App",
      description: "A revolutionary tool that helps users do XYZ faster and better than ever before.",
      url: "https://my-first-app.vercel.app", // Paste Link 1 here
      icon: <Rocket className="w-8 h-8 text-white" />
    },
    {
      name: "kaventra ERMS SAS",
      description: "ERMS is a web-based Election Result Management System designed to support structured election data management across Nigeria. The platform provides an organised administrative hierarchy covering states, local government areas, wards, and polling units. It is designed to help manage electoral information, monitor activities, organise polling unit records, and support efficient election result reporting through a centralised digital platform.",
      url: "https://erms-frontend-mu.vercel.app/", // Paste Link 1 here
      icon: <Rocket className="w-8 h-8 text-white" />
    },
    {
      name: "kaventra ID Card Maker",
      description: "Developing a modern ID Card Management Portal for schools, associations, companies, and organizations. The platform is designed to manage member information, upload profile photos, generate professional front-and-back ID cards, create unique membership numbers, and support QR code verification. It aims to simplify member registration, ID card design, management, and printing through an easy-to-use web interface. ",
      url: "https://codesmartngidcardmaker-frontend.vercel.app/login?redirect=%2Fcards%2Fhistory", // Paste Link 2 here
      icon: <AppWindow className="w-8 h-8 text-white" />
    },
    {
      name: "Kaventra Monogram Designs",
      description: "KAVENTRA Embroidery Market is a modern, multi-vendor digital marketplace built by KAVENTRA Technologies that connects embroidery businesses, fashion designers, tailors, and craft makers across Nigeria with high-quality, machine-ready embroidery designs",
      url: "https://kaventra-embroidery-theta.vercel.app/", // Paste Link 3 here
      icon: <Globe className="w-8 h-8 text-white" />
    }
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
        {/* MULTIPLE FEATURED APPS GRID                              */}
        {/* --------------------------------------------------------- */}
        <div className="max-w-7xl mx-auto mb-20">
          <div className="flex items-center gap-3 mb-8">
            <Rocket className="text-blue-600 w-8 h-8" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Explore Our Latest Apps</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredApps.map((app, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-[#04122e] to-blue-900 rounded-3xl p-8 shadow-lg relative overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Background Glow */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-yellow-400/40 transition-colors duration-500"></div>

                <div className="relative z-10">
                  <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20 mb-6">
                    {app.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{app.name}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-8">
                    {app.description}
                  </p>

                  <a 
                    href={app.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full bg-[#fbbf24] text-[#04122e] px-6 py-3 rounded-xl font-bold text-sm hover:bg-yellow-400 transition-all shadow-md"
                  >
                    Launch App
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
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
