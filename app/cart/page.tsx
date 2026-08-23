// app/cart/page.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CartItem } from "../types";

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("raas_cart") || "[]");
    setCart(savedCart);
  }, []);

  const updateQuantity = (id: number, delta: number) => {
    const updated = cart
      .map((item) => {
        if (item.id === id) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : null;
        }
        return item;
      })
      .filter(Boolean) as CartItem[];

    setCart(updated);
    localStorage.setItem("raas_cart", JSON.stringify(updated));
  };

  const removeItem = (id: number) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("raas_cart", JSON.stringify(updated));
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "RAASROYAL") {
      setDiscount(0.1); // 10% discount
      setAppliedPromo("RAASROYAL (10% Royal Privilege Applied)");
    } else {
      alert("Invalid Atelier Privilege Code.");
    }
  };

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discountAmount = subtotal * discount;
  const total = subtotal - discountAmount;

  return (
    <div className="min-h-screen bg-[#120204] text-[#FBF9F5] py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-3 block">
            Curated by Rekha & Sangeeta
          </span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-widest text-[#FBF9F5] mb-6">
            Your <span className="luxury-shimmer italic font-normal">Shopping</span> Bag
          </h1>
          <p className="font-light text-sm text-[#FBF9F5]/70 max-w-2xl mx-auto tracking-[0.1em] leading-relaxed">
            Review your selected couture masterpieces and prepare for white-glove atelier fulfillment.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="bg-[#420D13]/20 border border-[#D4AF37]/30 p-16 text-center max-w-2xl mx-auto backdrop-blur-md shadow-2xl">
            <div className="w-16 h-16 rounded-full border border-[#D4AF37]/40 flex items-center justify-center bg-[#120204] mx-auto mb-6">
              <span className="text-[#D4AF37] font-serif text-2xl">रास</span>
            </div>
            <h2 className="font-serif text-2xl text-[#FBF9F5] mb-4">Your Bag is Empty</h2>
            <p className="text-xs font-light text-[#FBF9F5]/60 tracking-wider mb-8">
              Explore our master catalog of handcrafted Lehengas, Sarees, and Anarkalis to begin your curation.
            </p>
            <Link
              href="/collection"
              className="inline-block px-8 py-3.5 bg-[#D4AF37] text-[#120204] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#FBF9F5] transition-all"
            >
              Explore Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {cart.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="bg-[#420D13]/20 border border-[#D4AF37]/20 p-6 flex flex-col sm:flex-row items-center gap-6 shadow-2xl"
                >
                  <div className="relative w-full sm:w-32 h-40 bg-[#120204] border border-[#D4AF37]/30 flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover object-center filter brightness-[0.85]"
                    />
                  </div>

                  <div className="flex flex-col flex-grow text-center sm:text-left">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                      {item.category}
                    </span>
                    <h3 className="font-serif text-lg text-[#FBF9F5] mb-2">{item.name}</h3>
                    <p className="text-xs text-[#D4AF37] tracking-wider mb-4 font-light">
                      {item.formattedPrice}
                    </p>
                    <div className="text-[11px] text-[#FBF9F5]/60 tracking-wider mb-4">
                      Tailoring: <span className="text-[#FBF9F5]">{item.size}</span>
                    </div>

                    <div className="flex items-center justify-center sm:justify-start gap-4">
                      <div className="flex items-center border border-[#D4AF37]/30 bg-[#120204]">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-3 py-1 text-xs text-[#D4AF37] hover:bg-[#420D13]"
                        >
                          -
                        </button>
                        <span className="px-4 py-1 text-xs text-[#FBF9F5]">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="px-3 py-1 text-xs text-[#D4AF37] hover:bg-[#420D13]"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[10px] uppercase tracking-[0.2em] text-[#FBF9F5]/50 hover:text-red-400 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary & Checkout */}
            <div className="bg-[#420D13]/30 border border-[#D4AF37]/30 p-8 shadow-2xl backdrop-blur-md">
              <h3 className="font-serif text-xl text-[#FBF9F5] mb-6 pb-4 border-b border-[#D4AF37]/20">
                Trousseau Summary
              </h3>

              <div className="flex flex-col gap-4 text-xs tracking-wider mb-6 text-[#FBF9F5]/80">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#D4AF37]">
                    <span>Privilege Discount (10%)</span>
                    <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Global White-Glove Shipping</span>
                  <span className="text-[#D4AF37]">Complimentary</span>
                </div>
              </div>

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="mb-6 pb-6 border-b border-[#D4AF37]/20">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                  Atelier Privilege Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="e.g. RAASROYAL"
                    className="flex-grow bg-[#120204] border border-[#D4AF37]/30 px-3 py-2 text-xs text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] uppercase tracking-wider"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#420D13] border border-[#D4AF37]/50 text-[#D4AF37] text-[10px] uppercase tracking-[0.2em] hover:bg-[#D4AF37] hover:text-[#120204] transition-all"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-[10px] text-[#D4AF37] mt-2 tracking-wider">✓ {appliedPromo}</p>
                )}
              </form>

              <div className="flex justify-between text-sm font-serif text-[#FBF9F5] mb-8 pb-4 border-b border-[#D4AF37]/20">
                <span>Total Investment</span>
                <span className="text-[#D4AF37] font-sans font-medium text-lg">
                  ₹{total.toLocaleString("en-IN")}
                </span>
              </div>

              <Link
                href="/checkout"
                className="block text-center w-full py-4 bg-[#D4AF37] text-[#120204] text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#FBF9F5] transition-all duration-300 shadow-2xl mb-4"
              >
                Proceed to White-Glove Checkout
              </Link>
              <p className="text-[10px] text-center text-[#FBF9F5]/50 tracking-wider">
                Secured by Rekha & Sangeeta Master Concierge Desk
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}