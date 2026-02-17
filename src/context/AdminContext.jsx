import { createContext, useContext, useState } from "react";
import { PRODUCTS } from "../data/products";

export const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [products, setProducts] = useState(PRODUCTS);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const addProduct = (p) =>
    setProducts((prev) => [...prev, { ...p, id: Date.now(), rating: 4.5, reviews: 0 }]);

  const deleteProduct = (id) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));

  const updateProduct = (id, data) =>
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)));

  return (
    <AdminContext.Provider
      value={{ products, addProduct, deleteProduct, updateProduct, isLoggedIn, setIsLoggedIn }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => useContext(AdminContext);
