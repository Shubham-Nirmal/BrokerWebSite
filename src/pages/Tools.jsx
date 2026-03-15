import React from "react";

const toolsData = [
  
  {
    title: "Brokerage Calculator",
    desc: "Calculate trading costs and brokerage fees instantly with detailed breakdown of all charges",
    icon: "📑", 
    category: "Calculators",
    color: "bg-teal-500",
  },
  {
    title: "Profit/Loss Calculator",
    desc: "Analyze your trading profits and losses accurately with comprehensive cost analysis",
    icon: "💰",
    category: "Calculators",
    color: "bg-gradient-to-br from-purple-500 to-pink-500",
  },
  {
    title: "SIP Calculator",
    desc: "Plan your systematic investment strategy and calculate future returns on investments",
    icon: "📈",
    category: "Calculators",
    color: "bg-orange-600",
  },
  // आधीची ६ कार्डे
  {
    title: "Investment Calculator",
    desc: "Calculate returns on your investments with compound interest and growth projections",
    icon: "💹",
    category: "Calculators",
    color: "bg-green-500",
  },
  {
    title: "Tax Estimator",
    desc: "Estimate your trading tax obligations and plan your tax-saving strategies effectively",
    icon: "%",
    category: "Estimators",
    color: "bg-blue-600",
  },
  {
    title: "ROI Calculator",
    desc: "Measure your return on investment and compare different investment opportunities",
    icon: "📊",
    category: "Calculators",
    color: "bg-pink-500",
  },
  {
    title: "Trading Margin Calculator",
    desc: "Calculate margin requirements for your trades and manage leverage effectively",
    icon: "⇄",
    category: "Calculators",
    color: "bg-blue-400",
  },
  {
    title: "Portfolio Analyzer",
    desc: "Analyze your investment portfolio allocation and diversification strategies",
    icon: "🕒",
    category: "Analyzers",
    color: "bg-purple-500",
  },
  {
    title: "Risk Calculator",
    desc: "Assess trading risks and calculate position sizing for optimal risk management",
    icon: "📋",
    category: "Analyzers",
    color: "bg-orange-500",
  },
];

function Tools() {
  return (
    <div className="bg-gray-50 py-16 px-6">
      {/* Header Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-teal-500 to-purple-600 bg-clip-text text-transparent mb-4">
          Financial Tools
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Powerful calculators and analyzers to help you make better investment
          decisions and maximize your trading profits.
        </p>
      </div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {toolsData.map((tool, index) => (
          <div 
            key={index} 
            className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-300 group border border-gray-100"
          >
            {/* Icon box with specific colors */}
            <div className={`w-16 h-16 ${tool.color} text-white flex items-center justify-center rounded-2xl mb-6 text-3xl shadow-md group-hover:scale-110 transition-transform`}>
              {tool.icon}
            </div>

            <span className="text-[11px] font-bold uppercase tracking-widest bg-blue-50 text-blue-600 px-3 py-1 rounded-lg">
              {tool.category}
            </span>

            <h2 className="text-2xl font-bold mt-4 text-gray-800 group-hover:text-teal-600 transition-colors">
              {tool.title}
            </h2>

            <p className="text-gray-500 mt-3 text-[15px] leading-relaxed">
              {tool.desc}
            </p>

            <button className="mt-8 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition shadow-lg shadow-purple-100">
              Launch Tool <span>→</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tools;