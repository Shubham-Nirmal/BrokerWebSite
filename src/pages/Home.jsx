function Home() {
  return (
    <>

      {/* HERO SECTION */}
      <section className="min-h-screen bg-gradient-to-br from-[#081a34] via-[#0f2a46] to-[#0c3a3f] text-white flex items-center">

        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div>

            <div className="inline-flex items-center gap-2 px-5 py-2 mb-8 rounded-full bg-white/10 text-sm">
              {/* 🔔 Smart Trading Tools */}
            </div>

            <h1 className="text-6xl md:text-7xl font-bold leading-tight">
              Smart{" "}
              <span className="bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text text-transparent">
                Brokerage
              </span>
              <br />
              Calculator
            </h1>

            <p className="text-gray-300 mt-8 text-xl max-w-xl leading-relaxed">
              Instantly calculate trading costs, brokerage fees, and profits
              before placing a trade. Make smarter investment decisions with
              powerful tools designed for modern traders.
            </p>

            <div className="flex gap-6 mt-10">

              <button className="px-8 py-4 text-lg rounded-full font-medium bg-gradient-to-r from-teal-400 to-purple-500 hover:opacity-90">
                Calculate Brokerage
              </button>

              <button className="px-8 py-4 text-lg rounded-full border border-gray-400 hover:bg-white hover:text-black transition">
                Explore Tools
              </button>

            </div>

          </div>

          {/* RIGHT SIDE CARD */}
          <div className="relative">

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8 w-full max-w-lg ml-auto">

              <div className="space-y-6">

                <div className="flex justify-between bg-gradient-to-r from-teal-500/40 to-blue-500/40 p-5 rounded-xl text-lg">
                  <span>Investment</span>
                  <span className="text-teal-300 font-semibold">₹50,000</span>
                </div>

                <div className="flex justify-between bg-gradient-to-r from-purple-500/40 to-pink-500/40 p-5 rounded-xl text-lg">
                  <span>Brokerage</span>
                  <span className="text-purple-300 font-semibold">₹125</span>
                </div>

                <div className="flex justify-between bg-gradient-to-r from-green-500/40 to-emerald-500/40 p-5 rounded-xl text-lg">
                  <span>Net Profit</span>
                  <span className="text-green-300 font-semibold">₹2,375</span>
                </div>

              </div>

            </div>

            <div className="absolute -top-8 -right-8 w-20 h-20 flex items-center justify-center rounded-xl bg-gradient-to-r from-teal-400 to-purple-500 text-white text-2xl shadow-xl">
              📊
            </div>

          </div>

        </div>

      </section>


      {/* WHY CHOOSE SECTION */}

      <section className="py-24 bg-gray-50">

        <div className="max-w-7xl mx-auto px-6">

          {/* heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Why Choose BrokerCalc?
            </h2>
            <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
              Everything you need to calculate trading costs accurately and efficiently
            </p>
          </div>

          {/* cards */}
          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-teal-500 text-white text-xl mb-6">
                ⚡
              </div>
              <h3 className="text-lg font-semibold mb-3">Instant Calculations</h3>
              <p className="text-gray-600 text-sm">
                Calculate brokerage fees in seconds with real-time results
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl mb-6">
                📊
              </div>
              <h3 className="text-lg font-semibold mb-3">Accurate Breakdown</h3>
              <p className="text-gray-600 text-sm">
                See detailed trading charges and cost analysis
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-xl mb-6">
                📱
              </div>
              <h3 className="text-lg font-semibold mb-3">Mobile Friendly</h3>
              <p className="text-gray-600 text-sm">
                Use the calculator anywhere on any device
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-500 text-white text-xl mb-6">
                🔒
              </div>
              <h3 className="text-lg font-semibold mb-3">No Login Required</h3>
              <p className="text-gray-600 text-sm">
                Start calculating instantly without registration
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* HOW IT WORKS */}

<section className="py-24 bg-white">

  <div className="max-w-7xl mx-auto px-6">

    {/* heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-gray-900">
        How It Works
      </h2>
      <p className="text-gray-600 mt-4 text-lg">
        Three simple steps to calculate your trading costs
      </p>
    </div>

    {/* steps */}
    <div className="grid md:grid-cols-3 gap-10">

      {/* Step 1 */}
      <div className="bg-gray-50 p-8 rounded-2xl shadow-md relative">

        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-teal-400 to-purple-500 text-white font-bold mb-6">
          1
        </div>

        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-teal-100 text-xl mb-6">
          ✏️
        </div>

        <h3 className="text-xl font-semibold mb-3">
          Enter Trade Details
        </h3>

        <p className="text-gray-600">
          Input your investment amount, buy/sell prices, and quantity
        </p>

      </div>


      {/* Step 2 */}
      <div className="bg-gray-50 p-8 rounded-2xl shadow-md relative">

        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-teal-400 to-purple-500 text-white font-bold mb-6">
          2
        </div>

        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-teal-100 text-xl mb-6">
          🧮
        </div>

        <h3 className="text-xl font-semibold mb-3">
          Click Calculate
        </h3>

        <p className="text-gray-600">
          Our smart algorithm processes your data instantly
        </p>

      </div>


      {/* Step 3 */}
      <div className="bg-gray-50 p-8 rounded-2xl shadow-md relative">

        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-teal-400 to-purple-500 text-white font-bold mb-6">
          3
        </div>

        <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-teal-100 text-xl mb-6">
          📊
        </div>

        <h3 className="text-xl font-semibold mb-3">
          View Results
        </h3>

        <p className="text-gray-600">
          Get detailed breakdown of brokerage and profit/loss
        </p>

      </div>

    </div>

  </div>

</section>

{/* FINANCIAL TOOLS */}

<section className="py-24 bg-gray-50">

  <div className="max-w-7xl mx-auto px-6">

    {/* heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-gray-900">
        Financial Tools
      </h2>
      <p className="text-gray-600 mt-4 text-lg">
        Powerful calculators to help you make better investment decisions
      </p>
    </div>

    {/* tools grid */}
    <div className="grid md:grid-cols-3 gap-8">

      {/* Tool 1 */}
      <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-teal-500 text-white text-xl mb-6">
          🧮
        </div>
        <h3 className="text-xl font-semibold mb-3">Brokerage Calculator</h3>
        <p className="text-gray-600 mb-4">
          Calculate trading costs and brokerage fees instantly
        </p>
        <button className="text-teal-600 font-medium hover:underline">
          Open Tool →
        </button>
      </div>

      {/* Tool 2 */}
      <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl mb-6">
          💰
        </div>
        <h3 className="text-xl font-semibold mb-3">Profit/Loss Calculator</h3>
        <p className="text-gray-600 mb-4">
          Analyze your trading profits and losses accurately
        </p>
        <button className="text-teal-600 font-medium hover:underline">
          Open Tool →
        </button>
      </div>

      {/* Tool 3 */}
      <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-xl mb-6">
          📈
        </div>
        <h3 className="text-xl font-semibold mb-3">SIP Calculator</h3>
        <p className="text-gray-600 mb-4">
          Plan your systematic investment strategy
        </p>
        <button className="text-teal-600 font-medium hover:underline">
          Open Tool →
        </button>
      </div>

      {/* Tool 4 */}
      <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-500 text-white text-xl mb-6">
          📊
        </div>
        <h3 className="text-xl font-semibold mb-3">Investment Calculator</h3>
        <p className="text-gray-600 mb-4">
          Calculate returns on your investments
        </p>
        <button className="text-teal-600 font-medium hover:underline">
          Open Tool →
        </button>
      </div>

      {/* Tool 5 */}
      <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xl mb-6">
          %
        </div>
        <h3 className="text-xl font-semibold mb-3">Tax Estimator</h3>
        <p className="text-gray-600 mb-4">
          Estimate your trading tax obligations
        </p>
        <button className="text-teal-600 font-medium hover:underline">
          Open Tool →
        </button>
      </div>

      {/* Tool 6 */}
      <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">
        <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-pink-500 text-white text-xl mb-6">
          📉
        </div>
        <h3 className="text-xl font-semibold mb-3">ROI Calculator</h3>
        <p className="text-gray-600 mb-4">
          Measure your return on investment
        </p>
        <button className="text-teal-600 font-medium hover:underline">
          Open Tool →
        </button>
      </div>

    </div>

  </div>

</section>

{/* CTA SECTION */}

<section className="py-28 bg-gradient-to-r from-[#0f3d3e] via-[#1e3a5f] to-[#4c1d95] text-white">

  <div className="max-w-5xl mx-auto px-6 text-center">

    <h2 className="text-5xl font-bold mb-6">
      Start Calculating Your <br /> Trading Costs Today
    </h2>

    <p className="text-lg text-gray-200 mb-10 max-w-2xl mx-auto">
      Join thousands of traders who make smarter decisions with accurate
      brokerage calculations
    </p>

    <button className="px-10 py-4 text-lg font-medium rounded-full bg-gradient-to-r from-teal-400 to-purple-500 hover:opacity-90">
      Try Brokerage Calculator
    </button>

  </div>

</section>

    </>
  );
}

export default Home;