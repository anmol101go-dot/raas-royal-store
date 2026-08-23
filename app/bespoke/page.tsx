// app/bespoke/page.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function BespokePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    category: "Bridal Lehenga Trousseau",
    preferredDate: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#120204] text-[#FBF9F5] py-16">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-3 block">
            Curated by Rekha & Sangeeta
          </span>
          <h1 className="font-serif text-4xl md:text-6xl tracking-widest text-[#FBF9F5] mb-6">
            The Bespoke <span className="luxury-shimmer italic font-normal">Atelier</span> Portal
          </h1>
          <p className="font-light text-sm text-[#FBF9F5]/70 max-w-2xl mx-auto tracking-[0.1em] leading-relaxed">
            Reserve a private consultation with our master designers to craft your custom heirlooms and bridal trousseau.
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#420D13]/40 border border-[#D4AF37] p-12 text-center shadow-2xl max-w-2xl mx-auto backdrop-blur-md">
            <div className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center bg-[#120204] mx-auto mb-6">
              <span className="text-[#D4AF37] font-serif text-2xl">रास</span>
            </div>
            <h2 className="font-serif text-3xl text-[#FBF9F5] mb-4">
              Consultation Reserved
            </h2>
            <p className="text-sm font-light text-[#FBF9F5]/80 leading-relaxed tracking-wider mb-8">
              Thank you, <strong className="text-[#D4AF37]">{formData.fullName}</strong>. Rekha & Sangeeta’s master concierge desk has received your request for a <strong className="text-[#D4AF37]">{formData.category}</strong> session and will connect with you via email ({formData.email}) shortly.
            </p>
            <Link
              href="/"
              className="inline-block px-8 py-3.5 bg-[#D4AF37] text-[#120204] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#FBF9F5] transition-all"
            >
              Return Home Sanctuary
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Atelier Info / Image side */}
            <div className="bg-[#420D13]/20 border border-[#D4AF37]/30 p-8 shadow-2xl backdrop-blur-md flex flex-col gap-6">
              <div className="relative h-64 w-full bg-[#120204] border border-[#D4AF37]/30">
                <Image
                  src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop"
                  alt="Atelier Craftsmanship"
                  fill
                  className="object-cover filter brightness-[0.85]"
                />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#FBF9F5] mb-3">The Master Experience</h3>
                <p className="text-xs font-light text-[#FBF9F5]/70 leading-relaxed tracking-wider mb-4">
                  Every bespoke creation is personally overseen by Rekha & Sangeeta, ensuring heritage zardozi work, immaculate color calibration, and royal tailoring standards.
                </p>
                <div className="text-[11px] text-[#D4AF37] tracking-wider font-light">
                  ✓ Private Virtual or New Delhi Palace Suite Sessions<br />
                  ✓ Custom Hand-Embroidered Swatch Delivery<br />
                  ✓ Dedicated Trousseau Concierge
                </div>
              </div>
            </div>

            {/* Form side */}
            <div className="lg:col-span-2 bg-[#420D13]/30 border border-[#D4AF37]/30 p-8 md:p-10 shadow-2xl backdrop-blur-md">
              <h3 className="font-serif text-2xl text-[#FBF9F5] mb-6 pb-4 border-b border-[#D4AF37]/20">
                Request Private Appointment
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Princess Aanya Sharma"
                    className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-xs text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="aanya@example.com"
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-xs text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-xs text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Couture Category *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-xs text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                    >
                      <option value="Bridal Lehenga Trousseau">Bridal Lehenga Trousseau</option>
                      <option value="Royal Velvet Anarkali">Royal Velvet Anarkali</option>
                      <option value="Heritage Tissue & Kanjeevaram Saree">Heritage Tissue & Kanjeevaram Saree</option>
                      <option value="Complete Multi-Event Wedding Package">Complete Multi-Event Wedding Package</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-xs text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Custom Notes / Vision Brief
                  </label>
                  <textarea
                    rows={4}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Mention preferred color palettes (e.g., Royal Burgundy, Antique Gold), wedding dates, or custom embroidery inspirations..."
                    className="w-full bg-[#120204] border border-[#D4AF37]/30 px-4 py-3 text-xs text-[#FBF9F5] focus:outline-none focus:border-[#D4AF37] tracking-wider"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#D4AF37] text-[#120204] text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#FBF9F5] transition-all duration-300 shadow-2xl"
                >
                  Submit Atelier Request
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}