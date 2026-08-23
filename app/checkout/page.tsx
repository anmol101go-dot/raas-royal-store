// app/checkout/page.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { CartItem } from "../types";

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [shippingDetails, setShippingDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "India",
  });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("raas_cart") || "[]");
    setCart(savedCart);
  }, []);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    localStorage.removeItem("raas_cart");
  };

  return (
    <div className="min-h-screen bg-[#120204] text-[#FBF9F5] py-16">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-3 block">
            Curated by Rekha & Sangeeta
          </span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-widest text-[#FBF9F5] mb-6">
            White-Glove <span className="luxury-shimmer italic font-normal">Checkout</span>
          </h1>
          <p className="font-light text-sm text-[#FBF9F5]/70 max-w-2xl mx-auto tracking-[0.1em] leading-relaxed">
            Finalize your shipping and master atelier fulfillment details for secure global delivery.
          </p>
        </div>

        {orderPlaced ? (
          <div className="bg-[#420D13]/40 border border-[#D4AF37] p-12 text-center shadow-2xl max-w-2xl mx-auto backdrop-blur-md">
            <div className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center bg-[#120204] mx-auto mb-6">
              <span className="text-[#D4AF37] font-serif text-2xl">रास</span>
            </div>
            <h2 className="font-serif text-3xl text-[#FBF9F5] mb-4">
              Trousseau Order Confirmed
            </h2>
            <p className="text-sm font-light text-[#FBF9F5]/80 leading-relaxed tracking-wider mb-8">
              Thank you, <strong className="text-[#D4AF37]">{shippingDetails.fullName}</strong>. Your order has been registered with our master atelier. Rekha & Sangeeta’s concierge desk will reach out shortly with tracking and bespoke fitting updates.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3.5 bg-[#D4AF37] text-[#120204] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#FBF9F5] transition-all"
            >
              Return to Master Sanctuary
            </Link>
          </div>
        ) : cart.length === 0 ? (
          <div className="bg-[#420D13]/20 border border-[#D4AF37]/30 p-16 text-center max-w-xl mx-auto backdrop-blur-md shadow-2xl">
            <h2 className="font-serif text-2xl text-[#FBF9F5] mb-4">Your Bag is Empty</h2>
            <p className="text-xs text-[#FBF9F5]/60 mb-8 tracking-wider">
              Please add couture selections to your bag before proceeding to checkout.
            </p>
            <Link
              href="/collection"
              className="px-8 py-3 bg-[#D4AF37] text-[#120204] text-xs uppercase tracking-[0.2em] font-medium"
            >
              Explore Catalog
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Shipping Form */}
            <div className="bg-[#420D13]/20 border border-[#D4AF37]/20 p-8 shadow-2xl">
              <h3 className="font-serif text-xl text-[#FBF9F5] mb-6 pb-4 border-b border-[#D4AF37]/25">
                Shipping Destination & Contact
              </h3>
              <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingDetails.fullName}
                    onChange={(e) =>
                      setShippingDetails({ ...shippingDetails, fullName: e.target.value })
                    }
                    placeholder="Princess Aanya Sharma"
                    className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-sm text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={shippingDetails.email}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, email: e.target.value })
                      }
                      placeholder="aanya@example.com"
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-sm text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={shippingDetails.phone}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, phone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-sm text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={shippingDetails.address}
                    onChange={(e) =>
                      setShippingDetails({ ...shippingDetails, address: e.target.value })
                    }
                    placeholder="Atelier Palace, 12 Royal Enclave"
                    className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-sm text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.city}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, city: e.target.value })
                      }
                      placeholder="New Delhi"
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-3 py-3 text-sm text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.state}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, state: e.target.value })
                      }
                      placeholder="Delhi"
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-3 py-3 text-sm text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      value={shippingDetails.pincode}
                      onChange={(e) =>
                        setShippingDetails({ ...shippingDetails, pincode: e.target.value })
                      }
                      placeholder="110001"
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-3 py-3 text-sm text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#D4AF37] text-[#120204] text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#FBF9F5] transition-all duration-300 shadow-2xl mt-4"
                >
                  Place Secure Order (Complimentary Shipping)
                </button>
              </form>
            </div>

            {/* Order Review Panel */}
            <div className="bg-[#420D13]/30 border border-[#D4AF37]/30 p-8 shadow-2xl backdrop-blur-md">
              <h3 className="font-serif text-xl text-[#FBF9F5] mb-6 pb-4 border-b border-[#D4AF37]/25">
                Order Manifest ({cart.reduce((sum, i) => sum + i.quantity, 0)} items)
              </h3>

              <div className="flex flex-col gap-4 max-h-[350px] overflow-y-auto pr-2 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4 border-b border-[#D4AF37]/10 pb-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-14 h-16 bg-[#120204] border border-[#D4AF37]/30 flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div>
                        <h4 className="font-serif text-sm text-[#FBF9F5]">{item.name}</h4>
                        <p className="text-[11px] text-[#FBF9F5]/60">Qty: {item.quantity} | {item.size}</p>
                      </div>
                    </div>
                    <span className="text-xs text-[#D4AF37] font-light">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 text-xs tracking-wider mb-6 pb-6 border-b border-[#D4AF37]/25 text-[#FBF9F5]/80">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span>Global White-Glove Shipping</span>
                  <span className="text-[#D4AF37]">Complimentary</span>
                </div>
              </div>

              <div className="flex justify-between text-sm font-serif text-[#FBF9F5]">
                <span>Total Investment</span>
                <span className="text-[#D4AF37] font-sans font-medium text-lg">
                  ₹{subtotal.toLocaleString("en-IN")}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}