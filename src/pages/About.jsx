import React from "react";

function About() {
  return (
    <div className="bg-[#f8fafc] min-h-screen">
      {/* 1. Hero Section (Header) */}
      <div className="py-24 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold text-[#0f172a] mb-6">
          About <span className="bg-gradient-to-r from-[#14b8a6] via-[#3b82f6] to-[#8b5cf6] bg-clip-text text-transparent">
            BrokerCalc
          </span>
        </h1>
        <p className="text-[#64748b] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Empowering traders and investors with accurate, instant brokerage calculations
        </p>
      </div>

      {/* 2. Mission & Statistics Section (image प्रमाणे) */}
      <div className="pb-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Text Content */}
          <div className="space-y-8">
            <span className="text-sm font-bold bg-[#ecfdf5] text-[#14b8a6] px-4 py-2 rounded-full inline-block tracking-wider">
              OUR MISSION
            </span>

            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-[#0f172a]">
              Making Financial Tools <br />
              <span className="bg-gradient-to-r from-[#14b8a6] to-[#3b82f6] bg-clip-text text-transparent">
                Simple and Accessible
              </span>
            </h2>

            <p className="text-[#64748b] text-lg leading-relaxed">
              At BrokerCalc, we believe that every trader and investor deserves
              access to powerful, easy-to-use financial tools. Our mission is to
              provide a simple way for traders to calculate brokerage fees and make
              better trading decisions with complete transparency.
            </p>

            {/* Feature Points */}
            <div className="space-y-6">
              <div className="flex items-start gap-5">
                <div className="w-10 h-10 bg-[#14b8a6] text-white flex items-center justify-center rounded-xl shadow-sm flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-[#1e293b] text-lg">Transparency First</h4>
                  <p className="text-sm text-[#64748b]">Complete breakdown of all trading costs and charges</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-10 h-10 bg-[#8b5cf6] text-white flex items-center justify-center rounded-xl shadow-sm flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-[#1e293b] text-lg">User-Friendly Design</h4>
                  <p className="text-sm text-[#64748b]">Intuitive interface that anyone can use</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-10 h-10 bg-[#ea580c] text-white flex items-center justify-center rounded-xl shadow-sm flex-shrink-0">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-[#1e293b] text-lg">Accurate Calculations</h4>
                  <p className="text-sm text-[#64748b]">Precise results you can trust for your trades</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Gradient Statistics Box */}
          <div className="relative">
            <div className="bg-gradient-to-br from-[#14b8a6] via-[#3b82f6] to-[#8b5cf6] p-12 md:p-16 rounded-[40px] shadow-2xl space-y-8">
              
              {/* Stat Card 1 */}
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 text-center transform hover:scale-105 transition-transform">
                <h3 className="text-5xl font-extrabold text-white">10,000+</h3>
                <p className="text-white/80 mt-2 font-medium">Active Users</p>
              </div>

              {/* Stat Card 2 */}
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 text-center transform hover:scale-105 transition-transform">
                <h3 className="text-5xl font-extrabold text-white">50,000+</h3>
                <p className="text-white/80 mt-2 font-medium">Calculations Made</p>
              </div>

              {/* Stat Card 3 */}
              <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 text-center transform hover:scale-105 transition-transform">
                <h3 className="text-5xl font-extrabold text-white">99.9%</h3>
                <p className="text-white/80 mt-2 font-medium">Accuracy Rate</p>
              </div>

            </div>
            {/* Background Decorative Circle */}
            <div className="absolute -top-10 -right-10 h-32 w-32 bg-[#8b5cf6] rounded-full blur-3xl opacity-20 -z-10"></div>
          </div>
        </div>
      </div>
      {/* 3. Why This Tool Exists Section */}
<div className="py-24 px-6 bg-white">
  <div className="max-w-6xl mx-auto text-center">
    
    {/* Heading */}
    <h2 className="text-4xl font-extrabold text-[#0f172a] mb-4">
      Why This Tool Exists
    </h2>
    <p className="text-[#64748b] text-lg max-w-3xl mx-auto mb-16 leading-relaxed">
      Many traders don't know their exact trading costs before executing trades, 
      leading to unexpected charges and reduced profits
    </p>

    {/* Small Feature Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      
      {/* Card 1: The Problem */}
      <div className="bg-[#f8fafc] p-10 rounded-3xl border border-gray-100 text-left hover:shadow-xl transition-shadow duration-300">
        <div className="w-12 h-12 bg-[#ef4444] text-white flex items-center justify-center rounded-xl mb-6 text-xl shadow-lg shadow-red-100">
          ⚠️
        </div>
        <h3 className="text-xl font-bold text-[#1e293b] mb-4">The Problem</h3>
        <p className="text-[#64748b] text-[15px] leading-relaxed">
          Hidden charges and complex fee structures make it difficult for traders to calculate their actual profit margins before placing trades.
        </p>
      </div>

      {/* Card 2: Our Solution */}
      <div className="bg-[#f8fafc] p-10 rounded-3xl border border-gray-100 text-left hover:shadow-xl transition-shadow duration-300">
        <div className="w-12 h-12 bg-[#14b8a6] text-white flex items-center justify-center rounded-xl mb-6 text-xl shadow-lg shadow-teal-100">
          💡
        </div>
        <h3 className="text-xl font-bold text-[#1e293b] mb-4">Our Solution</h3>
        <p className="text-[#64748b] text-[15px] leading-relaxed">
          A transparent, easy-to-use calculator that shows all costs upfront, helping traders make informed decisions with confidence.
        </p>
      </div>

      {/* Card 3: The Result */}
      <div className="bg-[#f8fafc] p-10 rounded-3xl border border-gray-100 text-left hover:shadow-xl transition-shadow duration-300">
        <div className="w-12 h-12 bg-[#22c55e] text-white flex items-center justify-center rounded-xl mb-6 text-xl shadow-lg shadow-green-100">
          🏆
        </div>
        <h3 className="text-xl font-bold text-[#1e293b] mb-4">The Result</h3>
        <p className="text-[#64748b] text-[15px] leading-relaxed">
          Traders can now calculate exact costs in seconds, optimize their strategies, and maximize their trading profits effectively.
        </p>
      </div>

    </div>
  </div>
</div>
{/* 4. Our Vision Section */}
<div className="py-24 px-6 bg-[#f8fafc]">
  <div className="max-w-6xl mx-auto text-center">
    
    {/* Top Label */}
    <span className="text-[11px] font-bold uppercase tracking-[0.2em] bg-[#f5f3ff] text-[#8b5cf6] px-4 py-2 rounded-full inline-block mb-6">
      OUR VISION
    </span>

    {/* Main Title */}
    <h2 className="text-4xl md:text-5xl font-extrabold text-[#0f172a] mb-8">
      Building the Future of Financial Tools
    </h2>

    {/* Description */}
    <p className="text-[#64748b] text-lg md:text-xl max-w-4xl mx-auto leading-relaxed mb-16">
      We envision a world where every trader has access to professional-grade financial tools, 
      regardless of their experience level or investment size. Our goal is to democratize financial 
      calculations and empower everyone to make smarter investment decisions.
    </p>

    {/* Vision Cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Accessibility Card */}
      <div className="bg-[#f0fdfa] p-8 rounded-3xl text-left border border-teal-50">
        <div className="text-[#14b8a6] text-3xl mb-4">🌐</div>
        <h4 className="font-bold text-[#1e293b] text-xl mb-2">Accessibility</h4>
        <p className="text-[#64748b] text-sm">Free tools for everyone, everywhere</p>
      </div>

      {/* Reliability Card */}
      <div className="bg-[#f5f3ff] p-8 rounded-3xl text-left border border-purple-50">
        <div className="text-[#8b5cf6] text-3xl mb-4">🛡️</div>
        <h4 className="font-bold text-[#1e293b] text-xl mb-2">Reliability</h4>
        <p className="text-[#64748b] text-sm">Accurate calculations you can trust</p>
      </div>

      {/* Innovation Card */}
      <div className="bg-[#fff7ed] p-8 rounded-3xl text-left border border-orange-50">
        <div className="text-[#f97316] text-3xl mb-4">🚀</div>
        <h4 className="font-bold text-[#1e293b] text-xl mb-2">Innovation</h4>
        <p className="text-[#64748b] text-sm">Continuously improving our tools</p>
      </div>

    </div>
  </div>
</div>
    </div>
  );
}

export default About;