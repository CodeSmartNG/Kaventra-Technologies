import React from 'react';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const Home = () => {
  // Placeholder SVGs for icons (matching the screenshots)
  const icons = {
    code: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>,
    brain: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path></svg>,
    wallet: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"></path><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"></path><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"></path></svg>,
    cap: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>,
    bank: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="22" x2="21" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>,
    cloud: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"></path></svg>
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl overflow-hidden relative">
      
      {/* Dark Blue Header Section */}
      <Navbar />

      {/* Hero Image Area */}
      <div className="px-4 -mt-2 mb-6">
        <div className="w-full h-48 bg-blue-900 rounded-xl overflow-hidden relative shadow-lg">
           {/* CSS Gradient to mimic the image abstract art */}
           <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-blue-800 to-transparent opacity-50"></div>
           <div className="absolute bottom-0 w-full h-2/3 bg-gradient-to-t from-cyan-400/20 to-transparent flex items-end justify-center gap-1 pb-4">
             {/* Abstract bars */}
             {[...Array(10)].map((_, i) => (
                <div key={i} style={{height: `${Math.random() * 60 + 20}px`}} className="w-2 bg-cyan-400/60 rounded-t-sm"></div>
             ))}
           </div>
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-32 h-32 rounded-full border border-cyan-400/30 bg-cyan-400/10 blur-sm shadow-[0_0_30px_rgba(34,211,238,0.5)]"></div>
           </div>
        </div>
      </div>

      {/* Technology Divisions Grid */}
      <div className="px-4">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Our Technology Divisions</h2>
        
        <div className="grid grid-cols-2 gap-3 mb-8">
          <ProductCard icon={icons.code} title="Software Engineering" />
          <ProductCard icon={icons.brain} title="Artificial Intelligence" />
          <ProductCard icon={icons.wallet} title="FinTech" />
          <ProductCard icon={icons.cap} title="Education Technology" />
          <ProductCard icon={icons.bank} title="Government Solutions" />
          <ProductCard icon={icons.cloud} title="Digital Infrastructure" />
        </div>

        {/* Flagship Products List */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Our Flagship Products</h2>
          <p className="text-gray-700 text-sm leading-loose">
            Kaventra Academic · Kaventra ERMS · Kaventra TruthWatch · Kaventra Exchange · Kaventra Mirath · Kaventra ID Maker
          </p>
        </div>
      </div>

      {/* Footer */}
      <Footer />
      
    </div>
  );
};

export default Home;
