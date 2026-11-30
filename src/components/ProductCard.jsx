import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';
import { formatEGP } from '../data/products';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const wishlisted = isInWishlist(product.id);
  const secondaryImage = product.images?.[1] || product.images?.[0];

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      finish: product.finishes?.[0] || 'Polished 925 Silver',
      chainLength: product.chainLengths?.[1] || product.chainLengths?.[0] || '45 cm (Classic)',
      chainStyle: product.chainStyles?.[0] || 'Fine Cable',
      quantity: 1,
    });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: Math.min(index * 0.06, 0.24), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      {/* Image Frame */}
      <div className="relative aspect-square overflow-hidden bg-[#0E0E10] border border-white/[0.07] group-hover:border-white/[0.18] transition-colors duration-500">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          />
          <img
            src={secondaryImage}
            alt={`${product.name} alternate view`}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover opacity-0 scale-105 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-100"
          />
        </Link>

        {/* Optional subtle badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 text-[9px] tracking-[0.22em] uppercase px-2.5 py-1 bg-black/70 backdrop-blur-xs text-[#E8E2D9] border border-white/10">
            {product.badge}
          </span>
        )}

        {/* Wishlist Toggle */}
        <button
          type="button"
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
            wishlisted
              ? 'bg-[#F5F2EE] text-[#0B0B0C]'
              : 'bg-black/55 text-[#DCD6CE] hover:bg-black/85 hover:text-white border border-white/10'
          }`}
        >
          <Heart size={14} strokeWidth={1.6} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Hover Action Bar */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex-1 bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] py-2.5 px-3 text-[10px] tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ShoppingBag size={12} strokeWidth={1.8} />
            <span>Add to Bag</span>
          </button>
          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setQuickViewProduct(product);
            }}
            className="w-9 h-9 bg-[#111113]/95 hover:bg-black text-[#F5F2EE] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Eye size={14} strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="pt-4 space-y-1">
        <Link
          to={`/product/${product.slug}`}
          className="block text-[13px] text-[#EFECE7] group-hover:text-white font-light tracking-wide transition-colors truncate"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-2.5">
          <span className="text-[12px] text-[#C8C2BA] tracking-wider font-normal">
            {formatEGP(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-[11px] text-[#6F6A64] line-through tracking-wider">
              {formatEGP(product.compareAtPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
