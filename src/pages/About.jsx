// src/pages/About.jsx
import React from 'react';

const About = () => {
  return (
    <div className="w-full">
      {/* Page Header */}
      <div className="bg-[#04122e] text-white py-16 px-6 md:px-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg">
          One Company. Multiple Innovations. Global Impact.
        </p>
      </div>

      {/* Content Section */}
      <div className="py-16 px-6 md:px-16 max-w-4xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          Driving Technological Advancement
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-6">
          Kaventra Technologies is a global technology powerhouse dedicated to building intelligence for tomorrow. We bridge the gap between complex challenges and innovative solutions, serving businesses, governments, and communities across the globe.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed mb-12">
          Our diverse portfolio spans six core divisions—from Software Engineering and Artificial Intelligence to FinTech and Digital Infrastructure—allowing us to deliver holistic, end-to-end solutions that drive real-world impact.
        </p>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <h3 className="text-xl font-bold text-blue-900 mb-3">Our Mission</h3>
            <p className="text-gray-600">
              To empower organizations with cutting-edge technology that solves complex problems, enhances efficiency, and creates sustainable growth.
            </p>
          </div>
          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
            <h3 className="text-xl font-bold text-blue-900 mb-3">Our Vision</h3>
            <p className="text-gray-600">
              To be the global leader in integrated technological innovation, shaping a future where intelligence drives every aspect of society.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
