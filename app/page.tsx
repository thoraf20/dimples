"use client";
// import Link from "next/link";
// import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

import { sampleMenu } from "@/data/product";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function HomePage() {
  const { cart, addToCart } = useCart();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Hero */}
      <section className="bg-[var(--color-primary)] text-white py-20 text-center">
        <h1 className="text-5xl font-extrabold">Delicious Cakes, Soups & Snacks</h1>
        <p className="mt-4 text-lg opacity-90">Freshly made & delivered with love</p>
        <a
          href="#products"
          className="mt-8 inline-block bg-[var(--color-secondary)] text-white px-6 py-3 rounded-full font-semibold shadow-md hover:opacity-90 transition"
        >
          Shop Now
        </a>
      </section>

      {/* Products */}
      <section className="px-6 py-10">
        <h3 className="text-2xl font-semibold mb-6">Our Menu</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {sampleMenu.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.05 }}
              className="rounded-2xl shadow bg-white overflow-hidden"
            >
              {/* <Image src={item.image} alt={item.name} className="h-40 w-full object-cover" width={100} height={100}/> */}
              <Image
                src={item.image}
                alt={item.name}
                width={400}   // better than 100 (too small)
                height={160}
                className="object-cover w-full h-40 rounded-md"
              />
              <div className="p-4">
                <h4 className="font-bold text-lg">{item.name}</h4>
                <p className="text-sm text-gray-500">{item.category}</p>
                <p className="text-pink-600 font-semibold mt-2">₦{item.price}</p>
                <Button className="mt-3 w-full" onClick={() => addToCart(item)}>
                  Add to Cart
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
