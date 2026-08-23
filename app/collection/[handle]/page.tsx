// app/collection/[handle]/page.tsx
import Image from "next/image";
import { getProduct } from "@/lib/shopify";
import { notFound } from "next/navigation";
import AddToCart from "../../components/AddToCart";

interface PageProps {
  params: Promise<{ handle: string }>;
}

export default async function ProductPage({ params }: PageProps) {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) {
    notFound();
  }

  const primaryImage = product.images?.edges?.[0]?.node?.url;
  const price = product.priceRange?.minVariantPrice;
  const variantId = product.variants?.edges?.[0]?.node?.id;

  return (
    <div className="min-h-screen bg-[#0E0203] text-[#FBF9F5] pb-32 pt-28 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Left: Image Showcase */}
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm border border-[#D4AF37]/30 bg-[#3A0A11]/20 shadow-2xl">
          {primaryImage && (
            <Image
              src={primaryImage}
              alt={product.title}
              fill
              priority
              className="object-cover"
            />
          )}
        </div>

        {/* Right: Details & Purchase Actions */}
        <div className="flex flex-col justify-start lg:sticky lg:top-32">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#D4AF37] mb-3 block">
            Raas Royal Trousseau
          </span>
          <h1 className="font-serif text-3xl md:text-5xl tracking-widest text-[#FBF9F5] mb-6">
            {product.title}
          </h1>

          {price && (
            <p className="text-xl text-[#D4AF37] tracking-[0.2em] font-serif mb-6">
              {price.currencyCode} {Number(price.amount).toLocaleString()}
            </p>
          )}

          <div className="border-t border-b border-[#D4AF37]/20 py-6 mb-8">
            <p className="text-xs font-light text-[#FBF9F5]/80 leading-relaxed tracking-wider">
              {product.description || "Handcrafted with precision and timeless luxury heritage for momentous celebrations."}
            </p>
          </div>

          {/* Interactive Add To Bag Button */}
          <AddToCart variantId={variantId} />
        </div>

      </div>
    </div>
  );
}