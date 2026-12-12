// src/App.jsx
import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Businesses from './pages/Businesses';
import Products from './pages/Products';
import Solutions from './pages/Solutions';
import Contact from './pages/Contact';
import Navbar from './components/Navbar'; // We will update this soon
import Footer from './components/Footer';
import Careers from './pages/Careers';

// Helper to scroll to top on page change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
      <ScrollToTop />
      <Navbar /> {/* We need to move Navbar to App level so it shows on all pages */}
      <main className="flex-grow flex justify-center">
        <div className="w-full max-w-7xl bg-white shadow-xl md:my-8 md:rounded-3xl overflow-hidden flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/businesses" element={<Businesses />} />
            <Route path="/products" element={<Products />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/careers" element={<Careers />} />
          </Routes>
          <Footer />
        </div>
      </main>
    </div>
  );
}

export default App;
