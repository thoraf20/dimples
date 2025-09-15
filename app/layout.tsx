/* eslint-disable @next/next/no-html-link-for-pages */
import Navbar from "@/components/Navbar";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { OrderProvider } from "@/context/OrderContext";
import { ProductProvider } from "@/context/ProductContext";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[var(--color-bg)] text-[var(--color-text)] antialiased">
        <ProductProvider>
          <CartProvider>
            <OrderProvider>
              <div className="min-h-screen flex flex-col">
                 <Navbar />
                {children}
              </div>
            </OrderProvider>
          </CartProvider>
        </ProductProvider>
      </body>
    </html>
  );
}
