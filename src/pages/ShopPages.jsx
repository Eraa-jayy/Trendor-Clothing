import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import ProductCard, { SkeletonCard } from "../components/ProductCard";
import { PRODUCTS, CATEGORIES } from "../data/products";
import { formatPrice, calcDiscount } from "../utils/helpers";

// ============================================================
// PRODUCTS PAGE
// ============================================================
export const ProductsPage = ({ setPage, setDetailProduct }) => {
  const { dispatch } = useCart();
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const handleAddToCart = (p) => dispatch({ type: "ADD_TO_CART", payload: p });
  const handleViewDetails = (p) => { setDetailProduct(p); setPage("product-detail"); };

  const filtered = PRODUCTS
    .filter((p) => category === "all" || p.category === category)
    .filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Header */}
      <div className="bg-[#0f1e3c] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1
            className="text-3xl md:text-5xl font-black text-white mb-2"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            {category === "all" ? "All Products" : category === "shirts" ? "Shirts" : "T-Shirts"}
          </h1>
          <p className="text-blue-300">Showing {filtered.length} products</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters & Search */}
        <div className="flex flex-wrap gap-4 items-center justify-between mb-8">
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  category === c.id
                    ? "bg-[#0f1e3c] text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                {c.icon} {c.name}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        ) : filtered.length === 0 ? (
          /* Empty State */
          <div className="text-center py-24">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search or filters</p>
            <button
              onClick={() => { setSearch(""); setCategory("all"); }}
              className="bg-[#0f1e3c] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-blue-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onViewDetails={handleViewDetails}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================
// NEW ARRIVALS PAGE
// ============================================================
export const NewArrivalsPage = ({ setPage, setDetailProduct }) => {
  const { dispatch } = useCart();
  const newProducts = PRODUCTS.filter((p) => p.isNew);
  const handleAddToCart = (p) => dispatch({ type: "ADD_TO_CART", payload: p });
  const handleViewDetails = (p) => { setDetailProduct(p); setPage("product-detail"); };

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="bg-gradient-to-r from-[#0f1e3c] to-[#1a3a6e] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-blue-500/30 rounded-full px-3 py-1 mb-3">
            <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
            <span className="text-blue-300 text-xs font-bold tracking-widest">JUST LANDED</span>
          </div>
          <h1
            className="text-3xl md:text-5xl font-black text-white"
            style={{ fontFamily: "Playfair Display, Georgia, serif" }}
          >
            New Arrivals
          </h1>
          <p className="text-blue-300 mt-2">
            Fresh drops — {newProducts.length} new products added
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onViewDetails={handleViewDetails}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// ============================================================
// PRODUCT DETAIL PAGE
// ============================================================
export const ProductDetailPage = ({ product, setPage, setDetailProduct }) => {
  const { dispatch } = useCart();
  const [selectedSize, setSelectedSize] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[1] || product.sizes[0] || "M");
      setMainImage(product.image);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-24 text-center text-gray-500 min-h-screen">
        Product not found.
      </div>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const extraImages = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  )
    .slice(0, 3)
    .map((p) => p.image);

  const allImages = [product.image, ...extraImages];

  const handleAdd = () => {
    dispatch({ type: "ADD_TO_CART", payload: { ...product, size: selectedSize } });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <button onClick={() => setPage("home")} className="hover:text-blue-600 transition-colors">Home</button>
          <span>/</span>
          <button onClick={() => setPage("products")} className="hover:text-blue-600 transition-colors">Products</button>
          <span>/</span>
          <span className="text-gray-900 font-semibold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="rounded-2xl overflow-hidden bg-gray-50 mb-4 h-96 lg:h-[500px]">
              <img
                src={mainImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {allImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`rounded-xl overflow-hidden h-20 border-2 transition-all ${
                    mainImage === img ? "border-blue-600" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-blue-600 font-bold text-sm tracking-widest uppercase mb-1">
                  {product.brand}
                </p>
                <h1
                  className="text-3xl md:text-4xl font-black text-gray-900 leading-tight"
                  style={{ fontFamily: "Playfair Display, Georgia, serif" }}
                >
                  {product.name}
                </h1>
              </div>
              {product.isNew && (
                <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full ml-3">
                  NEW
                </span>
              )}
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className={`text-lg ${s <= Math.floor(product.rating) ? "text-amber-400" : "text-gray-300"}`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-gray-700 font-semibold">{product.rating}</span>
              <span className="text-gray-400 text-sm">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-6 p-4 bg-gray-50 rounded-2xl">
              <span className="text-3xl font-black text-gray-900">
                {formatPrice(product.price)}
              </span>
              <span className="text-gray-400 line-through text-lg">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="bg-red-100 text-red-600 font-black text-sm px-2.5 py-1 rounded-lg">
                -{calcDiscount(product.originalPrice, product.price)}% OFF
              </span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">{product.description}</p>

            {/* Colors */}
            <div className="mb-6">
              <h4 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider">
                Available Colors
              </h4>
              <div className="flex gap-2 flex-wrap">
                {product.colors.map((c) => (
                  <span
                    key={c}
                    className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm text-gray-700 font-medium"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="mb-8">
              <h4 className="font-bold text-gray-900 mb-3 text-sm uppercase tracking-wider">
                Select Size
              </h4>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`w-12 h-12 rounded-xl font-bold text-sm transition-all border-2 ${
                      selectedSize === s
                        ? "bg-[#0f1e3c] text-white border-[#0f1e3c]"
                        : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAdd}
                className={`flex-1 py-4 rounded-2xl font-black text-sm tracking-wide transition-all duration-300 shadow-lg ${
                  addedToCart
                    ? "bg-green-500 text-white"
                    : "bg-[#0f1e3c] text-white hover:bg-blue-700 hover:shadow-xl"
                }`}
              >
                {addedToCart ? "✓ Added to Cart!" : "Add to Cart"}
              </button>
              <button
                onClick={() => setPage("cart")}
                className="px-6 py-4 rounded-2xl font-bold text-sm border-2 border-[#0f1e3c] text-[#0f1e3c] hover:bg-[#0f1e3c] hover:text-white transition-all"
              >
                View Cart
              </button>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 flex flex-wrap gap-3">
              {["🚚 Free Delivery", "✅ Authentic Import", "🔄 14-Day Returns"].map((b) => (
                <span
                  key={b}
                  className="text-xs text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full font-medium"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2
              className="text-2xl font-black text-gray-900 mb-8"
              style={{ fontFamily: "Playfair Display, Georgia, serif" }}
            >
              You Might Also Like
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onViewDetails={(rp) => {
                    setDetailProduct(rp);
                    window.scrollTo(0, 0);
                  }}
                  onAddToCart={(rp) =>
                    dispatch({ type: "ADD_TO_CART", payload: rp })
                  }
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================
// CART PAGE
// ============================================================
export const CartPage = ({ setPage }) => {
  const { items, dispatch, total, count } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6">🛒</div>
          <h2 className="text-2xl font-black text-gray-900 mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8">
            Looks like you haven't added anything yet.
          </p>
          <button
            onClick={() => setPage("products")}
            className="bg-[#0f1e3c] text-white px-8 py-4 rounded-2xl font-bold text-sm hover:bg-blue-700 transition-colors"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  const shipping = total > 300000 ? 0 : 25000;

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1
          className="text-3xl font-black text-gray-900 mb-2"
          style={{ fontFamily: "Playfair Display, Georgia, serif" }}
        >
          Shopping Cart
        </h1>
        <p className="text-gray-500 mb-8">
          {count} item{count !== 1 ? "s" : ""} in your cart
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}-${idx}`}
                className="bg-white rounded-2xl p-5 flex gap-4 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-blue-600 font-semibold mb-0.5">{item.brand}</p>
                  <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
                  <p className="text-gray-500 text-sm">
                    Size: {item.size || item.sizes?.[0] || "M"}
                  </p>
                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          item.qty > 1
                            ? dispatch({
                                type: "UPDATE_QTY",
                                payload: { id: item.id, size: item.size, qty: item.qty - 1 },
                              })
                            : dispatch({
                                type: "REMOVE_FROM_CART",
                                payload: { id: item.id, size: item.size },
                              })
                        }
                        className="w-8 h-8 bg-gray-100 rounded-lg font-bold text-gray-700 hover:bg-gray-200 transition-colors"
                      >
                        −
                      </button>
                      <span className="font-black text-gray-900 w-6 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() =>
                          dispatch({
                            type: "UPDATE_QTY",
                            payload: { id: item.id, size: item.size, qty: item.qty + 1 },
                          })
                        }
                        className="w-8 h-8 bg-gray-100 rounded-lg font-bold text-gray-700 hover:bg-gray-200 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    {/* Item Total */}
                    <div className="text-right">
                      <p className="font-black text-gray-900">
                        {formatPrice(item.price * item.qty)}
                      </p>
                      <p className="text-xs text-gray-400">{formatPrice(item.price)} each</p>
                    </div>
                  </div>
                </div>
                {/* Remove Button */}
                <button
                  onClick={() =>
                    dispatch({
                      type: "REMOVE_FROM_CART",
                      payload: { id: item.id, size: item.size },
                    })
                  }
                  className="text-gray-300 hover:text-red-500 transition-colors self-start flex-shrink-0"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <h3 className="font-black text-gray-900 text-lg mb-6">Order Summary</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal ({count} items)</span>
                  <span className="font-semibold">{formatPrice(total)}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className={`font-semibold ${shipping === 0 ? "text-green-600" : ""}`}>
                    {shipping === 0 ? "Free" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="border-t border-gray-100 pt-3 flex justify-between font-black text-gray-900">
                  <span>Total</span>
                  <span>{formatPrice(total + shipping)}</span>
                </div>
              </div>
              {shipping === 0 && (
                <div className="bg-green-50 text-green-700 text-xs font-semibold text-center py-2 rounded-xl mb-4">
                  🎉 You've got free shipping!
                </div>
              )}
              {shipping > 0 && (
                <div className="bg-blue-50 text-blue-700 text-xs font-medium text-center py-2 rounded-xl mb-4">
                  Add {formatPrice(300000 - total)} more for free shipping!
                </div>
              )}
              <button className="w-full bg-[#0f1e3c] text-white py-4 rounded-2xl font-black text-sm tracking-wide hover:bg-blue-700 transition-colors mb-3 shadow-lg">
                Proceed to Checkout
              </button>
              <button
                onClick={() => setPage("products")}
                className="w-full border-2 border-gray-200 text-gray-700 py-3.5 rounded-2xl font-bold text-sm hover:border-gray-400 transition-colors"
              >
                Continue Shopping
              </button>
              <div className="flex items-center justify-center gap-2 mt-4">
                <span className="text-gray-400 text-xs">🔒 Secure checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
