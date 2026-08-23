// app/components/LuxuryHeader.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function LuxuryHeader() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCartCount = () => {
      const savedCart = JSON.parse(localStorage.getItem("raas_cart") || "[]");
      const totalCount = savedCart.reduce((sum: number, item: { quantity: number }) => sum + item.quantity, 0);
      setCartCount(totalCount);
    };

    updateCartCount();
    window.addEventListener("storage", updateCartCount);
    
    // Custom interval or event listener for local storage updates within same window
    const interval = setInterval(updateCartCount, 1000);
    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#120204]/90 border-b border-[#D4AF37]/30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex flex-col items-start">
          <span className="font-serif text-xl tracking-[0.25em] text-[#FBF9F5] hover:text-[#D4AF37] transition-colors">
            RAAS ROYAL
          </span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">
            Rekha & Sangeeta
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.25em] text-[#FBF9F5]/80">
          <Link href="/" className="hover:text-[#D4AF37] transition-colors">
            Sanctuary
          </Link>
          <Link href="/collection" className="hover:text-[#D4AF37] transition-colors">
            Couture Catalog
          </Link>
          <Link href="/bespoke" className="hover:text-[#D4AF37] transition-colors">
            Bespoke Atelier
          </Link>
        </nav>

        {/* Cart & Quick Actions */}
        <div className="flex items-center gap-6">
          <Link
            href="/cart"
            className="relative flex items-center gap-2 px-4 py-2 bg-[#420D13]/50 border border-[#D4AF37]/40 text-[#FBF9F5] text-xs uppercase tracking-[0.2em] hover:bg-[#D4AF37] hover:text-[#120204] transition-all"
          >
            <span>Bag</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#120204] text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}