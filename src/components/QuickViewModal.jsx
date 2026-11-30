import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatEGP } from '../data/products';

export default function QuickViewModal() {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  const [finish, setFinish] = useState('');
  const [chainLength, setChainLength] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setFinish(product.finishes?.[0] || 'Polished 925 Silver');
      setChainLength(product.chainLengths?.[1] || product.chainLengths?.[0] || '45 cm (Classic)');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setQuickViewProduct]);

  const handleAdd = () => {
    if (!product) return;
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      finish,
      chainLength,
      chainStyle: product.chainStyles?.[0] || 'Fine Cable',
      quantity,
    });
    setQuickViewProduct(null);
  };

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl bg-[#111113] border border-white/12 overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute top-4 right-4 z-20 w-8 h-8 bg-black/60 hover:bg-black text-[#E8E2D9] flex items-center justify-center border border-white/10 cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="aspect-square md:aspect-auto bg-[#0B0B0C]">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#9A948C]">
                  {product.category}
                </p>
                <h3 className="font-serif-luxury text-3xl text-[#F5F2EE] mt-1.5 font-normal">
                  {product.name}
                </h3>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-base text-[#E8E2D9] tracking-wide">
                    {formatEGP(product.price)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-xs text-[#6E6A64] line-through">
                      {formatEGP(product.compareAtPrice)}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#A6A098] leading-relaxed mt-4 font-light">
                  {product.shortDescription}
                </p>

                {/* Finish */}
                {product.finishes?.length > 0 && (
                  <div className="mt-5">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                      Finish
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.finishes.map((f) => (
                        <button
                          key={f}
                          type="button"
                          onClick={() => setFinish(f)}
                          className={`px-3 py-1.5 text-[11px] border transition-colors cursor-pointer ${
                            finish === f
                              ? 'border-[#F5F2EE] bg-[#F5F2EE] text-[#0B0B0C] font-medium'
                              : 'border-white/12 text-[#C8C2BA] hover:border-white/35'
                          }`}
                        >
                          {f}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Length */}
                {product.chainLengths?.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                      Length / Size
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.chainLengths.map((len) => (
                        <button
                          key={len}
                          type="button"
                          onClick={() => setChainLength(len)}
                          className={`px-3 py-1.5 text-[11px] border transition-colors cursor-pointer ${
                            chainLength === len
                              ? 'border-[#F5F2EE] bg-[#F5F2EE] text-[#0B0B0C] font-medium'
                              : 'border-white/12 text-[#C8C2BA] hover:border-white/35'
                          }`}
                        >
                          {len}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] py-3 px-5 text-[11px] tracking-[0.2em] uppercase font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingBag size={14} />
                    <span>Add to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product)}
                    aria-label="Toggle wishlist"
                    className={`w-11 h-11 border flex items-center justify-center transition-colors cursor-pointer ${
                      isInWishlist(product.id)
                        ? 'border-[#F5F2EE] bg-[#F5F2EE] text-[#0B0B0C]'
                        : 'border-white/15 text-[#DCD6CE] hover:border-white'
                    }`}
                  >
                    <Heart
                      size={15}
                      fill={isInWishlist(product.id) ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                <Link
                  to={`/product/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#B6AFA6] hover:text-white transition-colors"
                >
                  <span>View Full Details</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
