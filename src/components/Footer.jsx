import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Facebook, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#04122e] text-gray-300 pt-16 pb-8 border-t border-gray-800 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        
        {/* Top Section: 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand & About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white text-blue-600 font-bold text-xl rounded-lg w-10 h-10 flex items-center justify-center">
                K
              </div>
              <div>
                <h2 className="font-bold text-lg text-white leading-none tracking-wide">KAVENTRA</h2>
                <p className="text-[10px] text-gray-400 tracking-widest mt-1">TECHNOLOGIES</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              One Company. Multiple Innovations. Global Impact. Building intelligence for tomorrow across businesses, governments, and communities.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-white/20 hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/businesses" className="hover:text-white transition-colors">Our Businesses</Link></li>
              <li><Link to="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/solutions" className="hover:text-white transition-colors">Solutions</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/careers" className="hover:text-white transition-colors">Careers</Link></li>
              
            </ul>
          </div>

          {/* Column 3: Our Divisions */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Our Divisions</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/businesses" className="hover:text-white transition-colors">Software Engineering</Link></li>
              <li><Link to="/businesses" className="hover:text-white transition-colors">Artificial Intelligence</Link></li>
              <li><Link to="/businesses" className="hover:text-white transition-colors">FinTech</Link></li>
              <li><Link to="/businesses" className="hover:text-white transition-colors">Education Technology</Link></li>
              <li><Link to="/businesses" className="hover:text-white transition-colors">Government Solutions</Link></li>
              <li><Link to="/businesses" className="hover:text-white transition-colors">Digital Infrastructure</Link></li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-500 shrink-0 mt-0.5" />
                <span>123 Innovation Drive,<br />Nigeria, Katsina State </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 shrink-0" />
                <a href="mailto:info@kaventra.com" className="hover:text-white transition-colors">info@kaventra.com</a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-blue-500 shrink-0" />
                <a href="tel:+234 802 102 5168" className="hover:text-white transition-colors">+234 802 102 5168 </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section: Copyright & Back to Top */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            &copy; {currentYear} Kaventra Technologies. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6 text-xs text-gray-500">
            <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms of Service</Link>
            
            {/* Back to Top Button */}
            <button 
              onClick={scrollToTop}
              className="bg-white/10 p-2 rounded-full hover:bg-white/20 hover:text-white transition-colors ml-2"
              aria-label="Back to top"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
