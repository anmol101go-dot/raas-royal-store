// app/order-confirmation/page.tsx
"use client";

import Link from "next/link";

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-[#120204] text-[#FBF9F5] py-20 flex items-center justify-center">
      <div className="max-w-2xl mx-auto px-6 text-center bg-[#420D13]/30 border border-[#D4AF37]/40 p-12 md:p-16 shadow-2xl backdrop-blur-md">
        <div className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center bg-[#120204] mx-auto mb-6 shadow-xl">
          <span className="text-[#D4AF37] font-serif text-2xl">रास</span>
        </div>
        
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-3 block">
          Master Atelier Curated by Rekha & Sangeeta
        </span>

        <h1 className="font-serif text-3xl md:text-5xl text-[#FBF9F5] mb-6 leading-tight">
          Your Trousseau is <span className="luxury-shimmer italic font-normal">Confirmed</span>
        </h1>

        <p className="text-sm font-light text-[#FBF9F5]/80 leading-relaxed tracking-wider mb-10 max-w-lg mx-auto">
          We have received your royal order manifest. Our master artisans have begun preliminary threading sessions, and our concierge desk will contact you shortly with bespoke fitting schedules and global white-glove tracking details.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/collection"
            className="px-8 py-4 bg-[#420D13] border border-[#D4AF37]/60 text-[#FBF9F5] text-xs uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#120204] transition-all duration-300 shadow-xl"
          >
            Explore More Couture
          </Link>
          <Link
            href="/"
            className="px-8 py-4 bg-[#D4AF37] text-[#120204] text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#FBF9F5] transition-all duration-300 shadow-xl"
          >
            Return Home
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-[#D4AF37]/20 text-[11px] text-[#FBF9F5]/40 tracking-[0.2em] uppercase">
          राजकीय परंपरा • HEIRLOOM COUTURE
        </div>
      </div>
    </div>
  );
}