import React from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, Heart, Zap, Globe } from 'lucide-react';

const Careers = () => {
  const jobs = [
    {
      title: "Senior Frontend Engineer",
      department: "Software Engineering",
      location: "Remote / Washington D.C.",
      type: "Full-time",
    },
    {
      title: "AI/ML Research Scientist",
      department: "Artificial Intelligence",
      location: "Remote",
      type: "Full-time",
    },
    {
      title: "Product Manager (FinTech)",
      department: "FinTech",
      location: "Hybrid / Washington D.C.",
      type: "Full-time",
    },
    {
      title: "UI/UX Designer",
      department: "Design",
      location: "Remote",
      type: "Contract",
    }
  ];

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-[#04122e] text-white py-20 px-6 md:px-16 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4 relative z-10">Join Our Team</h1>
        <p className="text-gray-300 max-w-2xl mx-auto text-lg relative z-10">
          Help us build intelligence for tomorrow. We are looking for passionate innovators to shape the future of technology.
        </p>
      </div>

      {/* Why Work With Us */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
              <Globe size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Global Impact</h3>
            <p className="text-gray-600 text-sm">Work on projects that impact millions of lives across the globe.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
              <Zap size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Innovation First</h3>
            <p className="text-gray-600 text-sm">We push boundaries. You'll have the freedom to experiment and build cutting-edge solutions.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
            <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
              <Heart size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Great Culture</h3>
            <p className="text-gray-600 text-sm">Enjoy flexible hours, remote work options, and a supportive, diverse team.</p>
          </div>
        </div>

        {/* Open Positions */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Open Positions</h2>
          
          <div className="space-y-4">
            {jobs.map((job, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow"
              >
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1"><Briefcase size={16} /> {job.department}</span>
                    <span className="flex items-center gap-1"><MapPin size={16} /> {job.location}</span>
                    <span className="flex items-center gap-1"><Clock size={16} /> {job.type}</span>
                  </div>
                </div>
                
                {/* Apply Button (Opens Email) */}
                <a 
                  href={`mailto:careers@kaventra.com?subject=Application for ${job.title}&body=Hello Hiring Team,%0D%0A%0D%0AI am interested in the ${job.title} position. Please find my CV attached.%0D%0A%0D%0ABest regards,`}
                  className="inline-flex items-center justify-center bg-[#04122e] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-900 transition-colors whitespace-nowrap"
                >
                  Apply Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </a>
              </div>
            ))}
          </div>

          {/* Speculative Application */}
          <div className="mt-12 text-center bg-blue-50 p-8 rounded-2xl border border-blue-100">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Don't see a role that fits?</h3>
            <p className="text-gray-600 mb-6">We are always looking for exceptional talent. Send us your resume anyway!</p>
            <a 
              href="mailto:careers@kaventra.com?subject=Speculative Application"
              className="inline-block border-2 border-[#04122e] text-[#04122e] px-8 py-3 rounded-xl font-bold hover:bg-[#04122e] hover:text-white transition-colors"
            >
              Send Speculative Application
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Careers;
