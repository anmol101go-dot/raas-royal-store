// app/collection/page.tsx
import Image from "next/image";
import Link from "next/link";
import AddToCart from "../components/AddToCart";
import { getProducts } from "@/lib/shopify";

export default async function CollectionPage() {
  // Fetch up to 20 live products from Shopify
  const products = await getProducts(20);

  return (
    <div className="min-h-screen bg-[#0E0203] text-[#FBF9F5] selection:bg-[#D4AF37] selection:text-[#0E0203] pb-32">
      {/* Header Banner */}
      <div className="pt-28 pb-16 px-6 text-center border-b border-[#D4AF37]/30 bg-gradient-to-b from-[#3A0A11]/50 to-[#0E0203]">
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-3 block">
          Raas Royal Archives
        </span>
        <h1 className="font-serif text-4xl md:text-6xl tracking-widest text-[#FBF9F5] mb-4">
          The Full <span className="luxury-shimmer italic font-normal">Trousseau</span>
        </h1>
        <p className="text-xs font-light text-[#FBF9F5]/70 max-w-xl mx-auto tracking-[0.15em] leading-relaxed">
          Explore our complete collection of hand-embroidered bridal lehengas, tissue sarees, and velvet anarkalis.
        </p>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto px-6 pt-16">
        {products.length === 0 ? (
          <div className="text-center py-20 text-[#D4AF37]/80 font-serif text-lg">
            No products found in your Shopify catalog. Please add products in your Shopify Admin.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {products.map((product: any, idx: number) => {
              const image = product.images?.edges?.[0]?.node?.url || "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop";
              const price = product.priceRange?.minVariantPrice;

              return (
                <div
                  key={product.id || idx}
                  className="bg-[#3A0A11]/30 border border-[#D4AF37]/30 flex flex-col group shadow-2xl backdrop-blur-md overflow-hidden hover:border-[#D4AF37] transition-all duration-500 rounded-sm"
                >
                  <div className="relative h-[440px] w-full overflow-hidden bg-[#0E0203]">
                    <Image
                      src={image}
                      alt={product.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out filter brightness-[0.85]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E0203] via-transparent to-transparent opacity-80" />
                  </div>
                  <div className="p-8 flex flex-col flex-grow justify-between -mt-16 relative z-10 bg-[#0E0203]/95 border-t border-[#D4AF37]/25 mx-4 mb-4 shadow-xl rounded-sm">
                    <div>
                      <h2 className="font-serif text-xl text-[#FBF9F5] mb-2 group-hover:text-[#D4AF37] transition-colors">
                        {product.title}
                      </h2>
                      <p className="text-xs font-light text-[#FBF9F5]/70 leading-relaxed tracking-wider mb-4 line-clamp-2">
                        {product.description || "Handcrafted luxury piece designed for royal occasions."}
                      </p>
                      {price && (
                        <p className="text-xs text-[#D4AF37] tracking-[0.2em] font-medium mb-4">
                          {price.currencyCode} {Number(price.amount).toLocaleString()}
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/collection/${product.handle}`}
                      className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] hover:text-[#FBF9F5] transition-colors font-medium flex items-center gap-2 pt-4 border-t border-[#D4AF37]/20"
                    >
                      View Piece Details <span className="inline-block group-hover:translate-x-1.5 transition-transform">→</span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}