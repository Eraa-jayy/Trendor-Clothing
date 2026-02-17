import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import newT from "../images/newT.png";
const Navbar = ({ page, setPage }) => {
  const { count } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", key: "home" },
    { label: "Products", key: "products" },
    { label: "New Arrivals", key: "new-arrivals" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#0f1e3c] shadow-2xl" : "bg-[#0f1e3c]"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#0f1e3c]">
        <div className="flex items-center justify-between h-16 md:h-20 bg-[#0f1e3c]">
          {/* Logo */}
          <button onClick={() => setPage("home")} className="flex items-center gap-3">
            <div className="w-10 h-10 relative bg-[#0f1e3c] flex items-center justify-center rounded">
              <img
                src={newT} // imported PNG from your assets
                alt="Trendor Logo"
                className="w-full h-full object-contain filter invert brightness-200"
              />
            </div>

            <div>
              <span
                className="text-white font-black text-xl tracking-widest"
                style={{ fontFamily: "Playfair Display, Georgia, serif", letterSpacing: "0.15em" }}
              >
                TRENDOR
              </span>
              <p className="text-blue-300 text-[9px] tracking-[0.2em] uppercase -mt-0.5">
                Branded Style. Better Value
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <button
                key={l.key}
                onClick={() => setPage(l.key)}
                className={`text-sm font-semibold tracking-wide transition-colors duration-200 ${page === l.key
                    ? "text-white border-b-2 border-blue-400 pb-0.5"
                    : "text-blue-200 hover:text-white"
                  }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            <button
              onClick={() => setPage("cart")}
              className="relative text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              {count > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {count}
                </span>
              )}
            </button>

            <button
              onClick={() => setPage("admin-login")}
              className="hidden md:block text-blue-300 hover:text-white text-xs font-semibold tracking-wider transition-colors"
            >
              Admin
            </button>

            {/* Hamburger Menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-white p-1 flex flex-col gap-1.5"
            >
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
              ></span>
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""
                  }`}
              ></span>
              <span
                className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
              ></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a1628] border-t border-white/10">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((l) => (
              <button
                key={l.key}
                onClick={() => { setPage(l.key); setMenuOpen(false); }}
                className={`block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold ${page === l.key
                    ? "bg-blue-600 text-white"
                    : "text-blue-200 hover:bg-white/10 hover:text-white"
                  }`}
              >
                {l.label}
              </button>
            ))}
            <button
              onClick={() => { setPage("admin-login"); setMenuOpen(false); }}
              className="block w-full text-left px-4 py-3 rounded-xl text-sm font-semibold text-blue-300 hover:bg-white/10"
            >
              Admin Dashboard
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
