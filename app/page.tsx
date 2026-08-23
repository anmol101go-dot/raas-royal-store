// app/page.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { getProducts } from "@/lib/shopify";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [doorOpen, setDoorOpen] = useState(false);
  const [doorGone, setDoorGone] = useState(false);
  const [motes, setMotes] = useState<
    { left: number; top: number; size: number; opacity: number; duration: number; delay: number }[]
  >([]);

  // State for live Shopify products
  const [categories, setCategories] = useState([
    {
      num: "I",
      title: "Bridal Lehengas",
      desc: "Opulent crimson and gold bridal wear, hand-embroidered with antique zardozi thread.",
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
    },
    {
      num: "II",
      title: "Royal Anarkalis",
      desc: "Flowing velvet and silk silhouettes fit for palace banquets and receptions.",
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1000&auto=format&fit=crop",
    },
    {
      num: "III",
      title: "Heritage Sarees",
      desc: "Banarasi tissue and Kanjeevaram gold weaves passed down as heirlooms.",
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop",
    },
  ]);

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=2000&auto=format&fit=crop",
      tagline: "The Royal Bridal Trousseau",
      title: "Majestic Crimson & Gold",
      subtitle: "Handcrafted zardozi lehengas designed for generational weddings.",
    },
    {
      image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=2000&auto=format&fit=crop",
      tagline: "Heritage Banarasi Weaves",
      title: "Timeless Tissue & Silk",
      subtitle: "Passed down through families as sacred royal heirlooms.",
    },
    {
      image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=2000&auto=format&fit=crop",
      tagline: "Regal Evening Anarkalis",
      title: "Velvet Royalty & Grace",
      subtitle: "Flowing silhouettes fit for palace banquets and grand receptions.",
    },
  ];

  // Fetch live products from Shopify on component mount
  useEffect(() => {
    async function fetchShopifyCatalog() {
      try {
        const products = await getProducts(3);
        if (products && products.length > 0) {
          const romanNumerals = ["I", "II", "III", "IV", "V", "VI"];
          const mappedProducts = products.map((product: any, idx: number) => ({
            num: romanNumerals[idx] || "I",
            title: product.title,
            desc: product.description || "Handcrafted luxury piece designed for royal occasions.",
            image: product.images?.edges?.[0]?.node?.url || "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
          }));
          setCategories(mappedProducts);
        }
      } catch (err) {
        console.error("Failed to load Shopify products, using fallback mock data:", err);
      }
    }
    fetchShopifyCatalog();
  }, []);

  // Hero slideshow with automatic crossfade timing
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Opening gold door intro sequence
  useEffect(() => {
    const open = setTimeout(() => setDoorOpen(true), 600);
    const gone = setTimeout(() => setDoorGone(true), 2400);
    return () => {
      clearTimeout(open);
      clearTimeout(gone);
    };
  }, []);

  // Ambient gold dust particles client-side initialization
  useEffect(() => {
    const count = window.innerWidth < 700 ? 15 : 30;
    setMotes(
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1.5 + Math.random() * 2.5,
        opacity: 0.2 + Math.random() * 0.5,
        duration: 12 + Math.random() * 16,
        delay: Math.random() * 8,
      }))
    );
  }, []);

  return (
    <div className="min-h-screen bg-[#0E0203] text-[#FBF9F5] selection:bg-[#D4AF37] selection:text-[#0E0203] overflow-x-hidden">
      {/* ---------- Cinematic Opening Gold Door Intro ---------- */}
      {!doorGone && (
        <div className="fixed inset-0 z-[999] flex pointer-events-none">
          <div
            className={`w-1/2 h-full relative overflow-hidden bg-gradient-to-br from-[#3A0A11] via-[#1A0306] to-[#0E0203] border-r border-[#D4AF37]/50 transition-transform duration-[1800ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
              doorOpen ? "-translate-x-full" : "translate-x-0"
            }`}
          >
            <div className="absolute top-[18%] -right-full w-[200%] h-[64%] border-[1.5px] border-[#D4AF37]/60 border-r-0 rounded-t-[100%]" />
          </div>
          <div
            className={`w-1/2 h-full relative overflow-hidden bg-gradient-to-bl from-[#3A0A11] via-[#1A0306] to-[#0E0203] border-l border-[#D4AF37]/50 transition-transform duration-[1800ms] ease-[cubic-bezier(0.77,0,0.175,1)] ${
              doorOpen ? "translate-x-full" : "translate-x-0"
            }`}
          >
            <div className="absolute top-[18%] -left-full w-[200%] h-[64%] border-[1.5px] border-[#D4AF37]/60 border-l-0 rounded-t-[100%]" />
          </div>
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif text-[14vw] text-[#D4AF37] z-10 transition-all duration-1000 ${
              doorOpen ? "opacity-0 scale-110 filter blur-sm" : "opacity-95 scale-100"
            }`}
            style={{ textShadow: "0 0 50px rgba(212,175,55,0.6)" }}
          >
            रास
          </div>
        </div>
      )}

      {/* ---------- Ambient Floating Gold Dust ---------- */}
      <div className="fixed inset-0 z-[5] pointer-events-none overflow-hidden">
        {motes.map((m, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#D4AF37] blur-[0.4px] motelet"
            style={{
              left: `${m.left}vw`,
              top: `${m.top}vh`,
              width: `${m.size}px`,
              height: `${m.size}px`,
              opacity: m.opacity,
              animationDuration: `${m.duration}s`,
              animationDelay: `${m.delay}s`,
            }}
          />
        ))}
      </div>

      {/* ---------- Hero Section with Ultra-Smooth Parallax & Crossfade ---------- */}
      <section className="relative h-[100vh] min-h-[680px] w-full flex items-center justify-center overflow-hidden border-b border-[#D4AF37]/30">
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0E0203] via-[#0E0203]/40 to-[#0E0203]/30" />
            <div className="absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0E0203]/20 to-[#0E0203]" />
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              className={`object-cover object-center filter brightness-[0.72] transform transition-transform duration-[12000ms] ease-out ${
                idx === currentSlide ? "scale-110" : "scale-100"
              }`}
            />
          </div>
        ))}

        {/* Sophisticated Royal Arch Overlays */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(900px,94vw)] h-[82%] border border-[#D4AF37]/30 border-b-0 rounded-t-[50%_32%] pointer-events-none z-20" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[min(860px,90vw)] h-[78%] border border-[#D4AF37]/15 border-b-0 rounded-t-[50%_30%] pointer-events-none z-20" />

        {/* Hero Content with Smooth Keyframe Staggers */}
        <div className="relative z-30 text-center max-w-5xl mx-auto px-6 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border border-[#D4AF37] flex items-center justify-center bg-[#0E0203]/90 mb-6 shadow-2xl backdrop-blur-md mark-glow">
            <span className="text-[#D4AF37] font-serif text-3xl">रास</span>
          </div>

          <div className="overflow-hidden mb-3">
            <span className="text-[11px] uppercase tracking-[0.5em] text-[#D4AF37] block fade-up" style={{ animationDelay: "0.2s" }}>
              {heroSlides[currentSlide].tagline} • Curated by Rekha & Sangeeta
            </span>
          </div>

          <h1
            key={`title-${currentSlide}`}
            className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-widest text-[#FBF9F5] mb-6 leading-tight drop-shadow-2xl fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            RAAS <span className="luxury-shimmer italic font-normal">ROYAL</span>
          </h1>

          <p
            key={`sub-${currentSlide}`}
            className="font-light text-sm md:text-base text-[#FBF9F5]/90 max-w-2xl mx-auto tracking-[0.15em] leading-relaxed mb-10 drop-shadow-lg fade-up"
            style={{ animationDelay: "0.6s" }}
          >
            {heroSlides[currentSlide].subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center fade-up" style={{ animationDelay: "0.8s" }}>
            <Link
              href="/collection"
              className="px-9 py-4 bg-[#D4AF37] text-[#0E0203] text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#FBF9F5] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-[0_0_35px_rgba(212,175,55,0.35)]"
            >
              Explore Trousseau Catalog
            </Link>
            <Link
              href="/bespoke"
              className="px-9 py-4 bg-[#3A0A11]/85 border border-[#D4AF37]/70 text-[#FBF9F5] text-xs uppercase tracking-[0.25em] hover:bg-[#D4AF37] hover:text-[#0E0203] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-2xl backdrop-blur-md"
            >
              Request Bespoke Atelier
            </Link>
          </div>

          {/* Seamless Carousel Indicators */}
          <div className="flex gap-3 mt-12 z-30">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1 transition-all duration-500 rounded-full ${
                  idx === currentSlide ? "w-12 bg-[#D4AF37]" : "w-3 bg-[#D4AF37]/30 hover:bg-[#D4AF37]/60"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Elegant Scroll Cue */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 text-[9px] tracking-[0.3em] text-[#D4AF37] uppercase opacity-80">
          <span>Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#D4AF37] to-transparent scroll-cue" />
        </div>
      </section>

      {/* ---------- Infinite Immersive Marquee Banner ---------- */}
      <section className="bg-[#3A0A11] border-b border-t border-[#D4AF37]/30 py-4 overflow-hidden relative shadow-inner">
        <div className="flex w-max marquee-track">
          {[0, 1].map((rep) => (
            <div key={rep} className="flex items-center">
              {[
                "100% Pure Zardozi & Dabka Embroidery",
                "New Delhi Master Atelier Sessions",
                "Complimentary White-Glove Global Shipping",
              ].map((t, i) => (
                <span
                  key={i}
                  className="flex items-center gap-4 px-10 text-[11px] uppercase tracking-[0.28em] text-[#D4AF37]/90 whitespace-nowrap"
                >
                  <span className="text-[#D4AF37] text-sm animate-pulse">✦</span>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Brand Heritage Section with Depth ---------- */}
      <section className="py-32 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-6 relative">
          <div className="absolute -top-10 -left-10 w-48 h-48 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] flex items-center gap-3">
            <span className="w-8 h-[1px] bg-[#D4AF37]" /> The Master Heritage
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#FBF9F5] leading-tight">
            Crafted for Royalty, <span className="luxury-shimmer italic font-normal">Curated</span> for Generations
          </h2>
          <p className="text-xs font-light text-[#FBF9F5]/75 leading-relaxed tracking-wider">
            Founded under the visionary curation of Rekha & Sangeeta, Raas Royal Creation bridges ancient Indian textile traditions with contemporary architectural silhouettes. Every lehenga, saree, and anarkali undergoes hundreds of hours of manual embroidery by master artisans.
          </p>
          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-[#D4AF37]/30">
            <div className="bg-[#3A0A11]/30 border border-[#D4AF37]/25 p-6 backdrop-blur-md rounded-sm transition-all duration-300 hover:border-[#D4AF37]/60">
              <h3 className="font-serif text-3xl text-[#D4AF37] mb-1">500+</h3>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#FBF9F5]/70">Hours of Hand Embroidery</p>
            </div>
            <div className="bg-[#3A0A11]/30 border border-[#D4AF37]/25 p-6 backdrop-blur-md rounded-sm transition-all duration-300 hover:border-[#D4AF37]/60">
              <h3 className="font-serif text-3xl text-[#D4AF37] mb-1">100%</h3>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#FBF9F5]/70">Pure Heirloom Silk & Tissue</p>
            </div>
          </div>
        </div>

        <div className="relative group">
          <div className="absolute inset-0 border border-[#D4AF37]/40 translate-x-5 translate-y-5 pointer-events-none transition-transform duration-500 group-hover:translate-x-3 group-hover:translate-y-3" />
          <div className="relative h-[560px] w-full bg-[#3A0A11]/20 border border-[#D4AF37]/40 shadow-2xl overflow-hidden rounded-sm">
            <Image
              src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1000&auto=format&fit=crop"
              alt="Atelier Craftsmanship"
              fill
              className="object-cover filter brightness-[0.85] group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div className="absolute inset-0 sheen pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ---------- Featured Categories (Dynamic Shopify Trousseau Home) ---------- */}
      <section className="py-32 bg-gradient-to-b from-[#3A0A11]/40 via-[#0E0203] to-[#3A0A11]/40 border-t border-b border-[#D4AF37]/30 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-3 block">
              Curated Masterpieces
            </span>
            <h2 className="font-serif text-3xl md:text-5xl tracking-wide text-[#FBF9F5]">
              The Trousseau <span className="luxury-shimmer italic font-normal">Home</span>
            </h2>
            <div className="w-24 h-[1px] bg-[#D4AF37]/50 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-[#3A0A11]/30 border border-[#D4AF37]/30 flex flex-col group shadow-2xl backdrop-blur-md overflow-hidden hover:border-[#D4AF37] transition-all duration-500 rounded-sm"
              >
                <div className="relative h-[440px] w-full overflow-hidden bg-[#0E0203]">
                  <span className="absolute top-4 left-4 z-20 font-serif text-sm text-[#D4AF37] tracking-[0.2em] bg-[#0E0203]/70 px-3 py-1 border border-[#D4AF37]/30 backdrop-blur-sm">
                    {cat.num}
                  </span>
                  <Image
                    src={cat.image}
                    alt={cat.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out filter brightness-[0.85]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0203] via-transparent to-transparent opacity-80" />
                </div>
                <div className="p-8 flex flex-col flex-grow justify-between -mt-16 relative z-10 bg-[#0E0203]/95 border-t border-[#D4AF37]/25 mx-4 mb-4 shadow-xl rounded-sm">
                  <div>
                    <h3 className="font-serif text-2xl text-[#FBF9F5] mb-2 group-hover:text-[#D4AF37] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs font-light text-[#FBF9F5]/70 leading-relaxed tracking-wider mb-6">
                      {cat.desc}
                    </p>
                  </div>
                  <Link
                    href="/collection"
                    className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] hover:text-[#FBF9F5] transition-colors font-medium flex items-center gap-2 pt-4 border-t border-[#D4AF37]/20"
                  >
                    Explore {cat.title} <span className="inline-block group-hover:translate-x-1.5 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Bespoke Concierge Callout Section ---------- */}
      <section className="py-28 max-w-5xl mx-auto px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.15),transparent_70%)] pulse-glow pointer-events-none" />
        <div className="bg-gradient-to-r from-[#3A0A11]/80 via-[#3A0A11]/50 to-[#3A0A11]/80 border border-[#D4AF37]/40 p-12 md:p-16 shadow-2xl backdrop-blur-md relative overflow-hidden rounded-sm">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-[#D4AF37]/10 via-transparent to-transparent pointer-events-none" />
          <div className="w-12 h-12 rounded-full border border-[#D4AF37] flex items-center justify-center bg-[#0E0203] mx-auto mb-6 shadow-lg">
            <span className="text-[#D4AF37] font-serif text-xl">रास</span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-3 block">
            Exclusive Master Consultation
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#FBF9F5] mb-6">
            Begin Your <span className="luxury-shimmer italic font-normal">Bespoke</span> Journey
          </h2>
          <p className="text-xs font-light text-[#FBF9F5]/80 max-w-xl mx-auto tracking-[0.1em] leading-relaxed mb-8">
            Schedule a private video session or an in-person appointment at our New Delhi palace suite with Rekha & Sangeeta.
          </p>
          <Link
            href="/bespoke"
            className="inline-block px-10 py-4 bg-[#D4AF37] text-[#0E0203] text-xs uppercase tracking-[0.25em] font-medium hover:bg-[#FBF9F5] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 shadow-[0_0_35px_rgba(212,175,55,0.35)]"
          >
            Reserve Private Consultation
          </Link>
        </div>
      </section>

      {/* ---------- Elegant Footer ---------- */}
      <footer className="py-14 px-6 text-center border-t border-[#D4AF37]/25 bg-[#0A0102]">
        <div
          className="h-3 mb-8 opacity-40 max-w-xs mx-auto"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(212,175,55,0.4) 0 1px, transparent 1px 14px), repeating-linear-gradient(-45deg, rgba(212,175,55,0.4) 0 1px, transparent 1px 14px)",
          }}
        />
        <p className="text-[10px] uppercase tracking-[0.25em] text-[#FBF9F5]/75">
          Raas Royal Creations · by Rekha &amp; Sangeeta · Designer Studio
        </p>
        <p className="mt-3 text-[11px] text-[#D4AF37] tracking-wider font-light">
          1425 Outram Lines, Opposite BBM Depot, New Delhi 110009 · +91 98111 27725
        </p>
      </footer>

      {/* ---------- Advanced Global Transitions & Keyframes ---------- */}
      <style jsx global>{`
        .luxury-shimmer {
          background: linear-gradient(100deg, #b8952f, #f3d98a 40%, #b8952f);
          background-size: 220% auto;
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          animation: shimmer 6s linear infinite;
        }
        @keyframes shimmer {
          to {
            background-position: 220% center;
          }
        }
        .mark-glow {
          animation: markGlow 5s ease-in-out infinite;
        }
        @keyframes markGlow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.2);
          }
          50% {
            box-shadow: 0 0 45px rgba(212, 175, 55, 0.45);
          }
        }
        .fade-up {
          opacity: 0;
          animation: fadeUp 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .scroll-cue {
          animation: cue 2.2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes cue {
          0% {
            opacity: 0.2;
            transform: scaleY(0.3);
          }
          50% {
            opacity: 1;
            transform: scaleY(1);
          }
          100% {
            opacity: 0.2;
            transform: scaleY(0.3);
          }
        }
        .marquee-track {
          animation: scroll 35s linear infinite;
        }
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
        .sheen {
          background: linear-gradient(115deg, transparent 30%, rgba(212, 175, 55, 0.18) 48%, transparent 66%);
          background-size: 220% 220%;
          animation: sheenMove 8s linear infinite;
        }
        @keyframes sheenMove {
          0% {
            background-position: -40% -40%;
          }
          100% {
            background-position: 140% 140%;
          }
        }
        .pulse-glow {
          animation: pulseGlow 6s ease-in-out infinite;
        }
        @keyframes pulseGlow {
          0%, 100% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(0.95);
          }
          50% {
            opacity: 0.9;
            transform: translate(-50%, -50%) scale(1.08);
          }
        }
        .motelet {
          animation-name: floatMote;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }
        @keyframes floatMote {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          50% {
            transform: translateY(-45px) translateX(20px);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .luxury-shimmer,
          .mark-glow,
          .fade-up,
          .scroll-cue,
          .marquee-track,
          .sheen,
          .pulse-glow,
          .motelet {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </div>
  );
}