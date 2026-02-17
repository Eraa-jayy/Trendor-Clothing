import { useState } from "react";
import { formatPrice, calcDiscount } from "../utils/helpers";

// ============================================================
// Loading Skeleton Card
// ============================================================
export const SkeletonCard = () => (
  <div className="animate-pulse bg-white rounded-2xl overflow-hidden shadow-sm">
    <div className="bg-gray-200 h-64 w-full"></div>
    <div className="p-4 space-y-3">
      <div className="h-3 bg-gray-200 rounded w-1/3"></div>
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      <div className="h-9 bg-gray-200 rounded-xl w-full mt-2"></div>
    </div>
  </div>
);

// ============================================================
// Product Card Component
// ============================================================
const ProductCard = ({ product, onViewDetails, onAddToCart }) => {
  const [hovered, setHovered] = useState(false);
  const [adding, setAdding] = useState(false);

  const handleAdd = (e) => {
    e.stopPropagation();
    setAdding(true);
    onAddToCart(product, product.sizes[0]);
    setTimeout(() => setAdding(false), 1200);
  };

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
      style={{ boxShadow: "0 2px 16px rgba(15,30,60,0.08)" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onViewDetails(product)}
    >
      {/* Product Image */}
      <div className="relative overflow-hidden h-64 bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-bold px-2.5 py-1 rounded-full tracking-wide">
            NEW
          </span>
        )}
        <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
          -{calcDiscount(product.originalPrice, product.price)}%
        </span>
        {/* Hover overlay */}
        <div
          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onViewDetails(product); }}
            className="w-full bg-white/20 backdrop-blur-sm text-white text-sm font-semibold py-2 rounded-xl border border-white/40 hover:bg-white/30 transition-colors"
          >
            View Details
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs text-blue-500 font-semibold tracking-wider uppercase mb-1">
          {product.brand}
        </p>
        <h3 className="text-gray-900 font-bold text-base mb-2 leading-tight">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <span
                key={s}
                className={`text-xs ${s <= Math.floor(product.rating) ? "text-amber-400" : "text-gray-300"}`}
              >
                ★
              </span>
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews})</span>
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-lg font-black text-gray-900">
            {formatPrice(product.price)}
          </span>
          <span className="text-sm text-gray-400 line-through">
            {formatPrice(product.originalPrice)}
          </span>
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAdd}
          className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
            adding
              ? "bg-green-500 text-white"
              : "bg-[#0f1e3c] text-white hover:bg-blue-700"
          }`}
        >
          {adding ? "✓ Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
