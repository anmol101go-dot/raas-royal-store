'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

interface Product {
  id: string;
  title: string;
  handle: string;
  description: string;
  priceRange: {
    minVariantPrice: {
      amount: string;
      currencyCode: string;
    };
  };
  images: {
    edges: Array<{
      node: {
        url: string;
        altText?: string;
      };
    }>;
  };
}

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images.edges[0]?.node;
  const price = product.priceRange.minVariantPrice;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="group relative bg-black/40 border border-amber-500/20 rounded-xl overflow-hidden backdrop-blur-md hover:border-amber-500/60 transition-all duration-500 shadow-2xl"
    >
      {/* Product Image Container */}
      <div className="relative aspect-square w-full overflow-hidden bg-neutral-900">
        {image ? (
          <Image
            src={image.url}
            alt={image.altText || product.title}
            fill
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-amber-500/40">
            No Image Available
          </div>
        )}
        {/* Crimson/Gold subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
      </div>

      {/* Product Info */}
      <div className="p-6 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-serif tracking-wider text-amber-100 group-hover:text-amber-400 transition-colors">
            {product.title}
          </h3>
          <p className="mt-2 text-sm text-neutral-400 line-clamp-2">
            {product.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-amber-500/10 pt-4">
          <span className="text-lg font-medium text-amber-300">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: price.currencyCode,
            }).format(Number(price.amount))}
          </span>

          <button className="px-4 py-2 text-xs uppercase tracking-widest text-black bg-gradient-to-r from-amber-400 to-amber-600 rounded-lg font-semibold hover:from-amber-300 hover:to-amber-500 transition-all shadow-lg shadow-amber-500/20">
            Explore
          </button>
        </div>
      </div>
    </motion.div>
  );
}