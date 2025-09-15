"use client";

import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-8">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">
          Your cart is empty.{" "}
          <Link href="/" className="text-[var(--color-secondary)] font-semibold hover:underline">
            Go shopping
          </Link>
        </p>
      ) : (
        <>
          <ul className="space-y-4">
            {cart.map((item, idx) => (
              <li
                key={idx}
                className="flex justify-between items-center bg-white p-4 shadow rounded-xl"
              >
                <span className="font-medium">{item.name}</span>
                <span className="text-[var(--color-secondary)] font-bold">₦{item.price}</span>
                <Button
                  variant="destructive"
                  size="sm"
                  className="ml-4 rounded-full"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </Button>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex justify-between items-center">
            <p className="text-xl font-semibold">
              Total:{" "}
              <span className="text-[var(--color-secondary)]">₦{total}</span>
            </p>
            <div className="space-x-3">
              <Button
                variant="outline"
                className="rounded-full border-gray-400"
                onClick={clearCart}
              >
                Clear Cart
              </Button>
              <Link href="/checkout">
                <Button className="bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white rounded-full font-semibold">
                  Checkout
                </Button>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
