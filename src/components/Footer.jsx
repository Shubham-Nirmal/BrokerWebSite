import React from "react";

function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white pt-20 pb-10 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Section: Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Logo & Tagline */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#14b8a6] to-[#8b5cf6] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">📈</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">BrokerCalc</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-[250px]">
              Smart brokerage calculator for modern investors and traders.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Home</li>
              <li className="hover:text-white cursor-pointer transition-colors">Calculator</li>
              <li className="hover:text-white cursor-pointer transition-colors">Tools</li>
              <li className="hover:text-white cursor-pointer transition-colors">About</li>
            </ul>
          </div>

          {/* Column 3: Tools */}
          <div>
            <h4 className="text-lg font-bold mb-6">Tools</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="hover:text-white cursor-pointer transition-colors">Brokerage Calculator</li>
              <li className="hover:text-white cursor-pointer transition-colors">Profit Calculator</li>
              <li className="hover:text-white cursor-pointer transition-colors">SIP Calculator</li>
              <li className="hover:text-white cursor-pointer transition-colors">ROI Calculator</li>
            </ul>
          </div>

          {/* Column 4: Social Connect */}
          <div>
            <h4 className="text-lg font-bold mb-6">Connect</h4>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer transition">𝕏</div>
              <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer transition">in</div>
              <div className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center rounded-lg hover:bg-white/10 cursor-pointer transition">🐙</div>
            </div>
          </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="pt-10 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm">
            © 2026 BrokerCalc. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;