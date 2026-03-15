function Calculator() {
  return (
    <>
      {/* Top Section */}
      <div className="bg-gray-100 py-16 text-center">
        <h1 className="text-5xl font-bold text-gray-900">
          Brokerage Calculator
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Calculate your trading costs, brokerage fees, and profit/loss instantly
        </p>
      </div>

      {/* Next Section */}
      <div className="bg-gray-100 py-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

          {/* Left Side - Trade Details */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-6">Trade Details</h2>

            <div className="space-y-4">
              <input type="number" placeholder="Buy Price (₹)"
                className="w-full border p-3 rounded-lg"/>

              <input type="number" placeholder="Sell Price (₹)"
                className="w-full border p-3 rounded-lg"/>

              <input type="number" placeholder="Quantity"
                className="w-full border p-3 rounded-lg"/>

              <input type="number" placeholder="Brokerage (%)"
                className="w-full border p-3 rounded-lg"/>

              <input type="number" placeholder="Exchange Charges (%)"
                className="w-full border p-3 rounded-lg"/>

              <input type="number" placeholder="GST (%)"
                className="w-full border p-3 rounded-lg"/>

              <input type="number" placeholder="Other Charges (₹)"
                className="w-full border p-3 rounded-lg"/>

              <button className="w-full bg-gradient-to-r from-teal-400 to-purple-500 text-white p-3 rounded-lg font-semibold">
                Calculate Now
              </button>
            </div>
          </div>

          {/* Right Side - Results */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-6">Results</h2>

            <div className="grid grid-cols-2 gap-4">

              <div className="p-4 rounded-xl text-white bg-teal-500">
                <p>Total Investment</p>
                <h3 className="text-xl font-bold">₹0.00</h3>
              </div>

              <div className="p-4 rounded-xl text-white bg-pink-500">
                <p>Brokerage Fee</p>
                <h3 className="text-xl font-bold">₹0.00</h3>
              </div>

              <div className="p-4 rounded-xl text-white bg-orange-500">
                <p>Total Charges</p>
                <h3 className="text-xl font-bold">₹0.00</h3>
              </div>

              <div className="p-4 rounded-xl text-white bg-green-500">
                <p>Net Profit/Loss</p>
                <h3 className="text-xl font-bold">₹0.00</h3>
              </div>

            </div>

            <div className="mt-6 p-6 bg-blue-500 text-white rounded-xl">
              <p>Final Return</p>
              <h3 className="text-3xl font-bold">0%</h3>
            </div>

            <div className="mt-6 p-6 bg-blue-500 text-white rounded-xl">
              <p>💡 Pro Tip
</p>
              <h3 className="text-2xl font-bold">Always calculate your brokerage and charges before placing a trade to understand your actual profit margins and make informed decisions.

</h3>
            </div>


          </div>

        </div>
      </div>
    </>
  );
}

export default Calculator;