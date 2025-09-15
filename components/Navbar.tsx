"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cart } = useCart();

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-[var(--color-primary)]">
          🍲 Dimples Kitchen
        </Link>

        {/* Links */}
        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-[var(--color-secondary)] font-medium">
            Home
          </Link>
          <Link href="/checkout" className="hover:text-[var(--color-secondary)] font-medium">
            Checkout
          </Link>

          {/* Cart Icon */}
          <Link href="/cart" className="relative">
            <ShoppingCart className="h-6 w-6 text-[var(--color-primary)]" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[var(--color-secondary)] text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cart.length}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
