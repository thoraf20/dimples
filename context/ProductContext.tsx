"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Product = {
  id: number;
  name: string;
  price: number;
};

type ProductContextType = {
  products: Product[];
  addProduct: (p: Omit<Product, "id">) => void;
  updateProduct: (id: number, p: Omit<Product, "id">) => void;
  deleteProduct: (id: number) => void;
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("products");
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      // default products
      setProducts([
        { id: 1, name: "Chocolate Cake", price: 5000 },
        { id: 2, name: "Chicken Soup", price: 3000 },
        { id: 3, name: "Meat Pie", price: 800 },
      ]);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem("products", JSON.stringify(products));
    }
  }, [products]);

  const addProduct = (p: Omit<Product, "id">) => {
    const newProduct = { ...p, id: Date.now() };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (id: number, p: Omit<Product, "id">) => {
    setProducts((prev) =>
      prev.map((prod) => (prod.id === id ? { ...prod, ...p, id } : prod))
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((prod) => prod.id !== id));
  };

  return (
    <ProductContext.Provider
      value={{ products, addProduct, updateProduct, deleteProduct }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used inside ProductProvider");
  return ctx;
}
