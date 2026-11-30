import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  Sparkles,
  Check,
  ChevronRight,
} from 'lucide-react';
import { PRODUCTS, formatEGP } from '../data/products';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];

  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [finish, setFinish] = useState(product.finishes?.[0] || 'Polished 925 Silver');
  const [chainLength, setChainLength] = useState(
    product.chainLengths?.[1] || product.chainLengths?.[0] || '45 cm (Classic)'
  );
  const [chainStyle, setChainStyle] = useState(product.chainStyles?.[0] || 'Fine Cable');
  const [engravingNote, setEngravingNote] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImage(0);
    setFinish(product.finishes?.[0] || 'Polished 925 Silver');
    setChainLength(product.chainLengths?.[1] || product.chainLengths?.[0] || '45 cm (Classic)');
    setChainStyle(product.chainStyles?.[0] || 'Fine Cable');
    setEngravingNote('');
    setQuantity(1);
  }, [product]);

  const wishlisted = isInWishlist(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.images[0],
      finish,
      chainLength,
      chainStyle,
      customText: engravingNote.trim() || undefined,
      quantity,
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#7E7972] mb-10">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-white transition-colors">
            Shop
          </Link>
          <ChevronRight size={12} />
          <span className="text-[#DCD6CE]">{product.name}</span>
        </nav>

        {/* Main Product Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-square bg-[#111113] border border-white/[0.08] overflow-hidden">
              <img
                src={product.images[activeImage] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {product.images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    className={`aspect-square overflow-hidden border transition-all cursor-pointer ${
                      activeImage === i
                        ? 'border-[#F5F2EE] opacity-100'
                        : 'border-white/[0.08] opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Product Info & Variants */}
          <div className="lg:col-span-5 space-y-7">
            <div className="border-b border-white/[0.08] pb-6">
              <div className="flex items-center justify-between">
                <Link
                  to={`/collections/${product.collection}`}
                  className="text-[10px] tracking-[0.28em] uppercase text-[#9A948C] hover:text-white"
                >
                  {product.category}
                </Link>
                {product.badge && (
                  <span className="text-[9px] tracking-[0.22em] uppercase px-2.5 py-1 border border-white/15 text-[#E8E2D9]">
                    {product.badge}
                  </span>
                )}
              </div>

              <h1 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#F5F2EE] mt-3">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-3.5 mt-4">
                <span className="text-2xl text-[#F5F2EE] font-light tracking-wide">
                  {formatEGP(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-sm text-[#6F6A64] line-through">
                    {formatEGP(product.compareAtPrice)}
                  </span>
                )}
                <span className="text-[11px] text-[#8E8880] ml-auto">
                  ★ {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <p className="text-xs sm:text-[13px] text-[#B6AFA6] leading-relaxed mt-5 font-light">
                {product.description}
              </p>
            </div>

            {/* Finish Selector */}
            <div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#9A948C] mb-3">
                Silver Finish — <span className="text-[#F5F2EE]">{finish}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.finishes.map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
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

            {/* Chain Length / Size Selector */}
            <div>
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#9A948C] mb-3">
                Length / Size — <span className="text-[#F5F2EE]">{chainLength}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.chainLengths.map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setChainLength(len)}
                    className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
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

            {/* Chain Style Selector */}
            {product.chainStyles?.length > 0 && (
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#9A948C] mb-3">
                  Style — <span className="text-[#F5F2EE]">{chainStyle}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.chainStyles.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setChainStyle(st)}
                      className={`px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                        chainStyle === st
                          ? 'border-[#F5F2EE] bg-[#F5F2EE] text-[#0B0B0C] font-medium'
                          : 'border-white/12 text-[#C8C2BA] hover:border-white/35'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Personalization Note */}
            <div>
              <label
                htmlFor="pdp-personalization"
                className="block text-[10px] tracking-[0.24em] uppercase text-[#9A948C] mb-2"
              >
                Optional Custom Name / Initial / Engraving
              </label>
              <input
                id="pdp-personalization"
                type="text"
                maxLength={24}
                value={engravingNote}
                onChange={(e) => setEngravingNote(e.target.value)}
                placeholder="Leave blank for piece as shown, or enter custom text"
                className="w-full bg-[#121214] border border-white/12 px-4 py-3 text-xs text-white placeholder-[#6F6A64] focus:outline-none focus:border-white/40"
              />
            </div>

            {/* Quantity + Add to Cart + Wishlist */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center border border-white/15 h-12">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 h-full text-[#C8C2BA] hover:text-white cursor-pointer"
                >
                  <Minus size={13} />
                </button>
                <span className="w-9 text-center text-xs text-white">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 h-full text-[#C8C2BA] hover:text-white cursor-pointer"
                >
                  <Plus size={13} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 h-12 bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] px-6 text-[11px] tracking-[0.22em] uppercase font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingBag size={14} />
                <span>Add to Bag · {formatEGP(product.price * quantity)}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Save to wishlist"
                className={`w-12 h-12 border flex items-center justify-center transition-colors cursor-pointer ${
                  wishlisted
                    ? 'border-[#F5F2EE] bg-[#F5F2EE] text-[#0B0B0C]'
                    : 'border-white/15 text-[#DCD6CE] hover:border-white'
                }`}
              >
                <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Craftsmanship Details */}
            <div className="pt-6 border-t border-white/[0.08] space-y-2.5">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#9A948C] mb-3">
                Atelier Specifications
              </p>
              {product.specs.map((sp) => (
                <div key={sp} className="flex items-start gap-2.5 text-xs text-[#B6AFA6] font-light">
                  <Check size={13} className="text-[#D9D2C8] mt-0.5 shrink-0" />
                  <span>{sp}</span>
                </div>
              ))}
            </div>

            {/* Trust Micro-Badges */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/[0.08] text-[10px] text-[#9A948C]">
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#D9D2C8]" />
                <span>925 Hallmarked</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck size={14} className="text-[#D9D2C8]" />
                <span>Egypt Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-[#D9D2C8]" />
                <span>Luxury Box</span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 pt-16 border-t border-white/[0.08]">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#9A948C]">
                You May Also Adore
              </p>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#F5F2EE] mt-2">
                Curated Pairings
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-[11px] tracking-[0.2em] uppercase text-[#DCD6CE] hover:text-white border-b border-white/25 pb-1"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item, idx) => (
              <ProductCard key={item.id} product={item} index={idx} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
