import { useState, useEffect, useRef } from "react";
import { useCart } from "../context/CartContext";
import ProductCard, { SkeletonCard } from "../components/ProductCard";
import { PRODUCTS } from "../data/products";
import { formatPrice } from "../utils/helpers";

const HomePage = ({ setPage, setDetailProduct }) => {
  const { dispatch } = useCart();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const featured = PRODUCTS.slice(0, 4);

  const handleAddToCart = (p) => dispatch({ type: "ADD_TO_CART", payload: p });
  const handleViewDetails = (p) => { setDetailProduct(p); setPage("product-detail"); };

  return (
    <div>
      {/* ── HERO SECTION ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0f1e3c 0%, #1a3a6e 50%, #0d2a5c 100%)" }}
      >
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-5 border-2 border-white pointer-events-none"></div>
        <div className="absolute top-40 right-40 w-64 h-64 rounded-full opacity-5 border-2 border-white pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full pointer-events-none" style={{ background: "rgba(59,130,246,0.08)" }}></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Hero Text */}
          <div style={{ animation: "fadeInUp 0.8s ease forwards" }}>
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></span>
              <span className="text-blue-300 text-xs font-semibold tracking-widest uppercase">
                Factory Outlet Import Quality
              </span>
            </div>
            <h1
              className="text-5xl md:text-7xl font-black text-white leading-none mb-6"
              style={{ fontFamily: "Playfair Display, Georgia, serif", letterSpacing: "-0.02em" }}
            >
              Branded<br />
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: "linear-gradient(90deg, #60a5fa, #93c5fd)" }}
              >
                Style.
              </span><br />
              Better Value.
            </h1>
            <p className="text-blue-200 text-lg leading-relaxed mb-8 max-w-md">
              Premium imported shirts and t-shirts from top international brands —
              at factory outlet prices. Dress sharp without breaking the bank.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => setPage("products")}
                className="bg-white text-[#0f1e3c] px-8 py-4 rounded-2xl font-black text-sm tracking-wide hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Shop Collection →
              </button>
              <button
                onClick={() => setPage("new-arrivals")}
                className="border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-bold text-sm tracking-wide hover:bg-white/10 transition-all duration-200"
              >
                New Arrivals
              </button>
            </div>
            {/* Stats */}
            <div className="flex items-center gap-8 mt-12">
              {[["500+", "Products"], ["50K+", "Happy Customers"], ["30+", "Top Brands"]].map(([n, l]) => (
                <div key={l}>
                  <div className="text-2xl font-black text-white">{n}</div>
                  <div className="text-blue-300 text-xs">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image Grid */}
          <div
            className="hidden lg:grid grid-cols-2 gap-4"
            style={{ animation: "fadeInRight 0.8s ease 0.2s forwards", opacity: 0 }}
          >
            {PRODUCTS.slice(0, 4).map((p, i) => (
              <div
                key={p.id}
                onClick={() => handleViewDetails(p)}
                className={`relative rounded-2xl overflow-hidden cursor-pointer group ${i % 2 === 1 ? "mt-8" : ""}`}
                style={{ height: i % 2 === 0 ? "240px" : "200px" }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                  <p className="text-white text-xs font-bold">{p.name}</p>
                </div>
                {p.isNew && (
                  <span className="absolute top-2 left-2 bg-blue-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    NEW
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES SECTION ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-semibold tracking-widest uppercase mb-2">
              Browse By Category
            </p>
            <h2
              className="text-3xl md:text-4xl font-black text-gray-900"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              What Are You Looking For?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                id: "shirts",
                name: "Shirts",
                desc: "Formal & casual imported shirts",
                count: PRODUCTS.filter((p) => p.category === "shirts").length,
                image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80",
              },
              {
                id: "tshirts",
                name: "T-Shirts",
                desc: "Premium everyday tees",
                count: PRODUCTS.filter((p) => p.category === "tshirts").length,
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
              },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setPage("products")}
                className="relative rounded-3xl overflow-hidden group h-64 text-left"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f1e3c]/80 to-transparent"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <p className="text-blue-300 text-xs font-semibold tracking-widest uppercase mb-1">
                    {c.count} items
                  </p>
                  <h3
                    className="text-white text-3xl font-black mb-1"
                    style={{ fontFamily: "Playfair Display, Georgia, serif" }}
                  >
                    {c.name}
                  </h3>
                  <p className="text-blue-200 text-sm">{c.desc}</p>
                  <span className="mt-3 inline-flex items-center text-white text-sm font-bold group-hover:gap-2 transition-all">
                    Shop Now <span className="ml-1 group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-blue-600 text-sm font-semibold tracking-widest uppercase mb-2">
                Hand-Picked For You
              </p>
              <h2
                className="text-3xl md:text-4xl font-black text-gray-900"
                style={{ fontFamily: "Playfair Display, Georgia, serif" }}
              >
                Featured Products
              </h2>
            </div>
            <button
              onClick={() => setPage("products")}
              className="hidden sm:block text-blue-600 font-bold text-sm hover:underline"
            >
              View All →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
              : featured.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onViewDetails={handleViewDetails}
                    onAddToCart={handleAddToCart}
                  />
                ))}
          </div>
        </div>
      </section>

      {/* ── PROMO BANNER ── */}
      <section
        className="py-20"
        style={{ background: "linear-gradient(135deg, #0f1e3c 0%, #1a3a6e 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-6">
            <span className="text-yellow-300 text-sm">🔥</span>
            <span className="text-white text-xs font-semibold tracking-widest uppercase">
              Limited Time Offer
            </span>
          </div>
          <h2
            className="text-4xl md:text-6xl font-black text-white mb-4"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            Up To <span className="text-yellow-300">60% OFF</span>
          </h2>
          <p className="text-blue-200 text-lg mb-8 max-w-lg mx-auto">
            On all factory outlet imported shirts and t-shirts. Quality brands at unbeatable prices.
          </p>
          <button
            onClick={() => setPage("products")}
            className="bg-white text-[#0f1e3c] px-10 py-4 rounded-2xl font-black text-sm tracking-wide hover:bg-yellow-300 transition-all duration-200 shadow-xl"
          >
            Shop The Sale
          </button>
        </div>
      </section>

      {/* ── NEW ARRIVALS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-blue-600 text-sm font-semibold tracking-widest uppercase mb-2">
                Just Landed
              </p>
              <h2
                className="text-3xl md:text-4xl font-black text-gray-900"
                style={{ fontFamily: "Playfair Display, Georgia, serif" }}
              >
                New Arrivals
              </h2>
            </div>
            <button
              onClick={() => setPage("new-arrivals")}
              className="hidden sm:block text-blue-600 font-bold text-sm hover:underline"
            >
              See All New →
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? [...Array(4)].map((_, i) => <SkeletonCard key={i} />)
              : newArrivals.map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onViewDetails={handleViewDetails}
                    onAddToCart={handleAddToCart}
                  />
                ))}
          </div>
        </div>
      </section>

      {/* ── TRUST BADGES ── */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🚚", title: "Free Shipping", desc: "On orders over Rp 300K" },
              { icon: "✅", title: "Import Quality", desc: "100% authentic products" },
              { icon: "🔄", title: "Easy Returns", desc: "14-day return policy" },
              { icon: "🔒", title: "Secure Payment", desc: "Your data is protected" },
            ].map((b) => (
              <div key={b.title} className="text-center">
                <div className="text-3xl mb-3">{b.icon}</div>
                <h4 className="font-black text-gray-900 text-sm mb-1">{b.title}</h4>
                <p className="text-gray-500 text-xs">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
