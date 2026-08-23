'use client';

import { useState } from 'react';

export default function AddToCart({ variantId }: { variantId: string }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleAddToCart = async () => {
    setIsLoading(true);
    // You can later connect this to your Shopify Cart API mutation.
    // For now, it provides visual feedback for your luxury experience.
    setTimeout(() => {
      alert('Piece added to your royal bag.');
      setIsLoading(false);
    }, 600);
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={isLoading}
      className="w-full py-4 text-xs uppercase tracking-[0.3em] bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#0E0203] font-semibold rounded-sm hover:opacity-90 transition-opacity shadow-lg shadow-[#D4AF37]/20 disabled:opacity-50"
    >
      {isLoading ? "Securing Piece..." : "Acquire Piece / Add to Bag"}
    </button>
  );
}