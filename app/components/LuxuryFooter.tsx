// app/components/LuxuryFooter.tsx
"use client";

import Link from "next/link";

export default function LuxuryFooter() {
  return (
    <footer className="bg-[#120204] border-t border-[#D4AF37]/30 text-[#FBF9F5] py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand Story */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <div className="flex flex-col">
            <span className="font-serif text-lg tracking-[0.25em] text-[#FBF9F5]">
              RAAS ROYAL
            </span>
            <span className="text-[9px] uppercase tracking-[0.4em] text-[#D4AF37]">
              Rekha & Sangeeta
            </span>
          </div>
          <p className="text-xs font-light text-[#FBF9F5]/70 leading-relaxed tracking-wider">
            A sanctuary of high-end Indian bridal and traditional couture, preserving royal heritage through master craftsmanship.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            Sanctuary Navigation
          </h4>
          <Link href="/" className="text-xs text-[#FBF9F5]/80 hover:text-[#D4AF37] tracking-wider transition-colors">
            Home Sanctuary
          </Link>
          <Link href="/collection" className="text-xs text-[#FBF9F5]/80 hover:text-[#D4AF37] tracking-wider transition-colors">
            Couture Catalog
          </Link>
          <Link href="/bespoke" className="text-xs text-[#FBF9F5]/80 hover:text-[#D4AF37] tracking-wider transition-colors">
            Bespoke Atelier
          </Link>
          <Link href="/cart" className="text-xs text-[#FBF9F5]/80 hover:text-[#D4AF37] tracking-wider transition-colors">
            Shopping Bag
          </Link>
        </div>

        {/* Atelier Concierge */}
        <div className="flex flex-col gap-3">
          <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            Master Concierge
          </h4>
          <p className="text-xs text-[#FBF9F5]/70 tracking-wider">
            New Delhi Atelier Palace<br />
            Enclave Road, Royal District
          </p>
          <p className="text-xs text-[#FBF9F5]/70 tracking-wider">
            concierge@raasroyal.com<br />
            +91 11 2600 RAAS
          </p>
        </div>

        {/* Newsletter / Royal Privilege */}
        <div className="flex flex-col gap-3">
          <h4 className="font-serif text-sm uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
            Royal Privilege
          </h4>
          <p className="text-xs font-light text-[#FBF9F5]/70 tracking-wider">
            Subscribe to receive private invitations to seasonal trousseau releases curated by Rekha & Sangeeta.
          </p>
          <div className="flex mt-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-[#420D13]/40 border border-[#D4AF37]/30 px-3 py-2 text-xs text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] w-full tracking-wider"
            />
            <button
              onClick={() => alert("Subscribed to Royal Privilege successfully.")}
              className="px-4 bg-[#D4AF37] text-[#120204] text-[10px] uppercase tracking-[0.2em] font-medium hover:bg-[#FBF9F5] transition-all"
            >
              Join
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-[#D4AF37]/20 flex flex-col sm:flex-row items-center justify-between text-[10px] text-[#FBF9F5]/50 tracking-[0.2em] uppercase">
        <p>&copy; {new Date().getFullYear()} Raas Royal Creation. Curated by Rekha & Sangeeta.</p>
        <p className="mt-2 sm:mt-0">राजकीय परंपरा • All Rights Reserved</p>
      </div>
    </footer>
  );
}