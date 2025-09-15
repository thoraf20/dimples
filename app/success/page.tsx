"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="max-w-2xl mx-auto py-16 px-6 text-center">
      <CheckCircle2 className="h-16 w-16 text-[var(--color-secondary)] mx-auto mb-6" />
      <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-4">
        🎉 Order Placed Successfully!
      </h1>
      <p className="text-gray-600 mb-8">
        Thank you for your order. We’ll contact you soon with delivery details.
      </p>

      <div className="flex justify-center gap-4">
        <Link
          href="/"
          className="px-6 py-3 bg-[var(--color-primary)] hover:bg-[var(--color-secondary)] text-white rounded-full font-medium"
        >
          Back to Home
        </Link>
        <Link
          href="/orders"
          className="px-6 py-3 border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-pink-50 rounded-full font-medium"
        >
          View My Orders
        </Link>
      </div>
    </div>
  );
}
