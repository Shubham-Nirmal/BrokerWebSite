import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);

  // जेव्हा जेव्हा लोकेशन (URL) बदलेल, तेव्हा मेनू बंद होईल
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  return (
    <nav className={`w-full z-50 ${isHome ? "bg-transparent absolute top-0 left-0" : "bg-white shadow-sm"}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center rounded-md bg-gradient-to-r from-teal-400 to-purple-500 text-white font-bold">
            ↗
          </div>
          <h1 className={`text-xl font-semibold ${isHome ? "text-white" : "text-black"}`}>
            Broker<span className="text-teal-500">Calc</span>
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 font-medium ${isHome ? "text-gray-200" : "text-gray-700"}`}>
          <Link to="/">Home</Link>
          <Link to="/calculator">Calculator</Link>
          <Link to="/tools">Tools</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <Link to="/calculator">
            <button className="px-6 py-2 rounded-full text-white font-medium bg-gradient-to-r from-teal-400 to-purple-500 hover:opacity-90">
              Calculate Brokerage
            </button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`md:hidden text-2xl ${isHome ? "text-white" : "text-black"}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"} 
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={`md:hidden px-6 pb-6 space-y-4 shadow-lg ${isHome ? "bg-[#0b1f3a] text-white" : "bg-white text-black"}`}>

          
          <Link to="/" onClick={() => setMenuOpen(false)} className="block py-2">Home</Link>
          <Link to="/calculator" onClick={() => setMenuOpen(false)} className="block py-2">Calculator</Link>
          <Link to="/tools" onClick={() => setMenuOpen(false)} className="block py-2">Tools</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)} className="block py-2">About</Link>
          <Link to="/contact" onClick={() => setMenuOpen(false)} className="block py-2">Contact</Link>

          <Link to="/calculator" onClick={() => setMenuOpen(false)}>
            <button className="w-full mt-2 px-6 py-2 rounded-full text-white font-medium bg-gradient-to-r from-teal-400 to-purple-500">
              Calculate Brokerage
            </button>
          </Link>

        </div>
      )}
    </nav>
  );
}

export default Navbar;