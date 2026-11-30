import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { COLLECTIONS, PRODUCTS, formatEGP } from '../data/products';
import ProductCard from '../components/ProductCard';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-1200', label: 'Under EGP 1,200', min: 0, max: 1199 },
  { id: '1200-1400', label: 'EGP 1,200 – 1,400', min: 1200, max: 1400 },
  { id: 'above-1400', label: 'Above EGP 1,400', min: 1401, max: Infinity },
];

export default function ShopPage() {
  const [selectedCollection, setSelectedCollection] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const filteredProducts = useMemo(() => {
    const range = PRICE_RANGES.find((r) => r.id === priceRange) || PRICE_RANGES[0];
    let list = PRODUCTS.filter((p) => {
      const matchCat = selectedCollection === 'all' || p.collection === selectedCollection;
      const matchPrice = p.price >= range.min && p.price <= range.max;
      return matchCat && matchPrice;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else {
      list = [...list].sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }, [selectedCollection, priceRange, sortBy]);

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Editorial Header */}
        <div className="border-b border-white/[0.08] pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.32em] uppercase text-[#9A948C]">
              LOGEEN SILVER Catalog
            </p>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light text-[#F5F2EE] mt-2">
              The Silver Collection
            </h1>
            <p className="text-xs sm:text-sm text-[#9A948C] mt-3 max-w-lg font-light leading-relaxed">
              Every piece is handcrafted from solid 925 sterling silver and finished with an
              anti-tarnish rhodium polish.
            </p>
          </div>
          <Link
            to="/customize"
            className="inline-flex items-center justify-center border border-white/25 hover:border-white px-6 py-3 text-[11px] tracking-[0.2em] uppercase text-[#F5F2EE] transition-colors self-start md:self-auto"
          >
            Design a Custom Piece →
          </Link>
        </div>

        {/* Filter & Sort Controls */}
        <div className="py-7 border-b border-white/[0.08] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Collection Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.24em] uppercase text-[#7E7972] mr-2">
              <SlidersHorizontal size={12} />
              Filter
            </span>
            <button
              type="button"
              onClick={() => setSelectedCollection('all')}
              className={`px-4 py-2 text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                selectedCollection === 'all'
                  ? 'bg-[#F5F2EE] text-[#0B0B0C] border-[#F5F2EE] font-medium'
                  : 'border-white/12 text-[#B6AFA6] hover:border-white/35 hover:text-white'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.id}
                type="button"
                onClick={() => setSelectedCollection(col.id)}
                className={`px-4 py-2 text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  selectedCollection === col.id
                    ? 'bg-[#F5F2EE] text-[#0B0B0C] border-[#F5F2EE] font-medium'
                    : 'border-white/12 text-[#B6AFA6] hover:border-white/35 hover:text-white'
                }`}
              >
                {col.shortTitle}
              </button>
            ))}
          </div>

          {/* Price + Sort Dropdowns */}
          <div className="flex flex-wrap items-center gap-3">
            <select
              aria-label="Filter by price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="bg-[#121214] border border-white/12 px-3.5 py-2 text-xs text-[#E8E2D9] focus:outline-none focus:border-white/40 cursor-pointer"
            >
              {PRICE_RANGES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>

            <div className="relative inline-flex items-center">
              <ArrowUpDown size={13} className="absolute left-3 text-[#8E8880] pointer-events-none" />
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#121214] border border-white/12 pl-8 pr-4 py-2 text-xs text-[#E8E2D9] focus:outline-none focus:border-white/40 cursor-pointer"
              >
                <option value="popular">Sort: Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Meta */}
        <div className="pt-6 pb-8 flex items-center justify-between text-xs text-[#8E8880]">
          <span>
            Showing <strong className="text-[#E8E2D9] font-normal">{filteredProducts.length}</strong>{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </span>
          {(selectedCollection !== 'all' || priceRange !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSelectedCollection('all');
                setPriceRange('all');
              }}
              className="text-[11px] tracking-[0.16em] uppercase text-[#DCD6CE] underline underline-offset-4 hover:text-white cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center border border-white/[0.08] bg-[#101012]">
            <p className="font-serif-luxury text-3xl text-[#F5F2EE]">No pieces match your filter</p>
            <p className="text-xs text-[#8E8880] mt-2">
              Try broadening your price range or explore our custom necklace atelier.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCollection('all');
                setPriceRange('all');
              }}
              className="mt-6 bg-[#F5F2EE] text-[#0B0B0C] px-6 py-3 text-[11px] tracking-[0.2em] uppercase font-medium cursor-pointer"
            >
              Show All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
