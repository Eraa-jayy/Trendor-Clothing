import { FaInstagram, FaFacebookF, FaTiktok, FaWhatsapp } from "react-icons/fa";

const Footer = ({ setPage }) => (
  <footer className="bg-[#0a1628] text-white pt-16 pb-8">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8">
              <svg viewBox="0 0 40 40" fill="white" xmlns="http://www.w3.org/2000/svg">
                <polygon points="4,12 36,12 32,18 22,18 22,32 18,32 18,18 8,18" />
              </svg>
            </div>
            <span
              className="font-black text-2xl tracking-widest"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              TRENDOR
            </span>
          </div>
          <p className="text-blue-400 text-sm italic mb-4">Branded Style. Better Value</p>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            Your destination for premium imported factory outlet shirts and t-shirts.
            International quality, local prices.
          </p>
          {/* Social Icons */}
          <div className="flex gap-3 mt-6">
            {[
              { name: "Instagram", icon: <FaInstagram /> },
              { name: "Facebook", icon: <FaFacebookF /> },
              { name: "TikTok", icon: <FaTiktok /> },
              { name: "WhatsApp", icon: <FaWhatsapp /> },
            ].map((s) => (
              <a
                key={s.name}
                href="#"
                title={s.name}
                className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors text-xs font-bold text-white"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Shop</h4>
          <ul className="space-y-2.5">
            {[
              { label: "All Products", page: "products" },
              { label: "Shirts", page: "products" },
              { label: "T-Shirts", page: "products" },
              { label: "New Arrivals", page: "new-arrivals" },
            ].map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => setPage(item.page)}
                  className="text-gray-400 hover:text-white text-sm transition-colors"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Contact</h4>
          <ul className="space-y-2.5 text-gray-400 text-sm">
            <li>📍 Warakapola, Sri Lanka</li>
            <li>📱 +62 812-3456-7890</li>
            <li>✉️ trendorclothing@gmail.com</li>
            <li>🕐 Mon–Sat: 9AM – 4PM</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-xs">
          © 2026 Trendor. All rights reserved.
        </p>
        <div className="flex gap-6">
          {["Privacy Policy", "Terms of Service", "Returns"].map((t) => (
            <a key={t} href="#" className="text-gray-500 hover:text-white text-xs transition-colors">
              {t}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
