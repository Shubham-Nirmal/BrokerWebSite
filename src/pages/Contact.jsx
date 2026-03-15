import React from "react";

function Contact() {
  return (
    <div className="bg-[#f8fafc] min-h-screen py-20 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* 1. Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-[#0f172a] mb-4">
            Get in <span className="bg-gradient-to-r from-[#14b8a6] to-[#8b5cf6] bg-clip-text text-transparent">Touch</span>
          </h1>
          <p className="text-[#64748b] text-lg">
            Have questions or feedback? We'd love to hear from you
          </p>
        </div>

        {/* 2. Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Side: Contact Form Card */}
          <div className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-[#1e293b] mb-8">Send us a Message</h2>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[#64748b] mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="Your name" 
                  className="w-full p-4 bg-[#f8fafc] border border-gray-100 rounded-2xl outline-none focus:border-teal-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#64748b] mb-2">Email</label>
                <input 
                  type="email" 
                  placeholder="your@email.com" 
                  className="w-full p-4 bg-[#f8fafc] border border-gray-100 rounded-2xl outline-none focus:border-teal-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-[#64748b] mb-2">Message</label>
                <textarea 
                  rows="4" 
                  placeholder="Tell us what's on your mind..." 
                  className="w-full p-4 bg-[#f8fafc] border border-gray-100 rounded-2xl outline-none focus:border-teal-500 transition-colors resize-none"
                ></textarea>
              </div>
              <button className="w-full py-4 bg-gradient-to-r from-[#14b8a6] to-[#8b5cf6] text-white font-bold rounded-2xl shadow-lg shadow-teal-500/20 hover:opacity-90 transition-opacity">
                Send Message
              </button>
            </form>
          </div>

          {/* Right Side: Info & Socials */}
          <div className="space-y-8">
            
            {/* Contact Information Card */}
            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 space-y-6">
              <h3 className="text-xl font-bold text-[#1e293b] mb-2">Contact Information</h3>
              
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-teal-500 text-white flex items-center justify-center rounded-xl text-xl">
                  ✉
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1e293b]">Email</p>
                  <p className="text-sm text-[#64748b]">support@brokercalc.com</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-purple-500 text-white flex items-center justify-center rounded-xl text-xl">
                  🕒
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1e293b]">Response Time</p>
                  <p className="text-sm text-[#64748b]">Within 24 hours</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="w-12 h-12 bg-orange-500 text-white flex items-center justify-center rounded-xl text-xl">
                  🎧
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1e293b]">Support</p>
                  <p className="text-sm text-[#64748b]">24/7 Online Support</p>
                </div>
              </div>
            </div>

            {/* Follow Us Card */}
            <div className="bg-gradient-to-br from-[#14b8a6] via-[#3b82f6] to-[#8b5cf6] p-8 rounded-[32px] text-white shadow-xl">
              <h3 className="text-xl font-bold mb-2">Follow Us</h3>
              <p className="text-white/80 text-sm mb-6">Stay connected on social media for updates and tips</p>
              
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md flex items-center justify-center rounded-lg cursor-pointer hover:bg-white/30 transition">𝕏</div>
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md flex items-center justify-center rounded-lg cursor-pointer hover:bg-white/30 transition">in</div>
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md flex items-center justify-center rounded-lg cursor-pointer hover:bg-white/30 transition">🐙</div>
                <div className="w-10 h-10 bg-white/20 backdrop-blur-md flex items-center justify-center rounded-lg cursor-pointer hover:bg-white/30 transition">f</div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;