import { useState, useEffect } from "react";
import { CartProvider } from "./context/CartContext";
import { AdminProvider, useAdmin } from "./context/AdminContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import { ProductsPage, NewArrivalsPage, ProductDetailPage, CartPage } from "./pages/ShopPages";
import { AdminLoginPage, AdminLayout, AdminDashboard, AdminAddProduct, AdminManageProducts } from "./admin/AdminPages";

// ============================================================
// TRENDOR - Main Application Component
// ============================================================

const AppContent = () => {
  const [page, setPage] = useState("home");
  const [detailProduct, setDetailProduct] = useState(null);
  const { isLoggedIn } = useAdmin();

  // Scroll to top whenever the page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const isAdminPage = page.startsWith("admin");

  /**
   * Render the current page based on the page state
   */
  const renderPage = () => {
    switch (page) {
      case "home":
        return <HomePage setPage={setPage} setDetailProduct={setDetailProduct} />;

      case "products":
        return <ProductsPage setPage={setPage} setDetailProduct={setDetailProduct} />;

      case "new-arrivals":
        return <NewArrivalsPage setPage={setPage} setDetailProduct={setDetailProduct} />;

      case "product-detail":
        return (
          <ProductDetailPage
            product={detailProduct}
            setPage={setPage}
            setDetailProduct={setDetailProduct}
          />
        );

      case "cart":
        return <CartPage setPage={setPage} />;

      case "admin-login":
        return <AdminLoginPage setPage={setPage} />;

      case "admin-dashboard":
        return isLoggedIn ? (
          <AdminLayout activePage={page} setPage={setPage}>
            <AdminDashboard setPage={setPage} />
          </AdminLayout>
        ) : (
          <AdminLoginPage setPage={setPage} />
        );

      case "admin-add-product":
        return isLoggedIn ? (
          <AdminLayout activePage={page} setPage={setPage}>
            <AdminAddProduct />
          </AdminLayout>
        ) : (
          <AdminLoginPage setPage={setPage} />
        );

      case "admin-manage-products":
        return isLoggedIn ? (
          <AdminLayout activePage={page} setPage={setPage}>
            <AdminManageProducts />
          </AdminLayout>
        ) : (
          <AdminLoginPage setPage={setPage} />
        );

      default:
        return <HomePage setPage={setPage} setDetailProduct={setDetailProduct} />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Render Navbar only for non-admin pages */}
      {!isAdminPage && <Navbar page={page} setPage={setPage} />}

      {/* Main content area */}
      <main>{renderPage()}</main>

      {/* Render Footer only for non-admin pages */}
      {!isAdminPage && <Footer setPage={setPage} />}
    </div>
  );
};

// ============================================================
// Root App with Context Providers
// ============================================================
const App = () => {
  return (
    <AdminProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AdminProvider>
  );
};

export default App;
