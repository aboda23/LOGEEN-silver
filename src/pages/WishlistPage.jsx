import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="border-b border-white/[0.08] pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.32em] uppercase text-[#9A948C]">
              Personal Selection
            </p>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#F5F2EE] mt-2">
              Saved Wishlist
            </h1>
          </div>
          <p className="text-xs text-[#8E8880]">
            {wishlist.length} saved {wishlist.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>

        {wishlist.length === 0 ? (
          <div className="mt-14 py-24 text-center border border-white/[0.08] bg-[#101012] px-6">
            <Heart size={28} strokeWidth={1.2} className="mx-auto text-[#7E7972]" />
            <h2 className="font-serif-luxury text-3xl text-[#F5F2EE] mt-4 font-light">
              Your Wishlist Is Empty
            </h2>
            <p className="text-xs text-[#9A948C] mt-2 max-w-md mx-auto font-light">
              Tap the heart icon on any silver necklace, initial pendant, or ring to keep your
              favorite pieces right here.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium"
            >
              <span>Explore Collection</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlist.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
