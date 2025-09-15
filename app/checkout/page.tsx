"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useOrders } from "@/context/OrderContext";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const router = useRouter();

  const { cart, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
  });

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  if (!form.name || !form.phone || !form.address) {
    alert("Please fill in all fields");
    return;
  }

  const newOrder = {
    id: Date.now().toString(),
    items: cart,
    total,
    customer: form,
    date: new Date().toISOString(),
    status: "Pending",
  };

  addOrder(newOrder);
  clearCart();
  router.push("/success"); // ✅ redirect instead of alert
};

  return (
    <div className="max-w-3xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-8">Checkout</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty. Add some items before checking out.</p>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-md space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              placeholder="Enter your full name"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              placeholder="e.g. 08012345678"
            />
          </div>

          {/* Address */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Delivery Address</label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              rows={3}
              placeholder="Enter delivery details"
            />
          </div>

          {/* Total */}
          <div className="flex justify-between items-center font-semibold text-lg">
            <span>Total:</span>
            <span className="text-[var(--color-secondary)]">₦{total}</span>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="outline"
              className="rounded-full border-gray-400"
              onClick={() => clearCart()}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white rounded-full font-semibold"
            >
              Place Order
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
