import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const POPULAR_TERMS = ['Sara', 'Initial', 'Good Things', 'Brand', 'Ring', 'Bracelet', 'Laila'];

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleChange = (val) => {
    setQuery(val);
    if (val.trim()) {
      setSearchParams({ q: val }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[10px] tracking-[0.34em] uppercase text-[#9A948C]">
            Catalog Search
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#F5F2EE] mt-2">
            Find Your Piece
          </h1>

          <div className="mt-8 relative flex items-center border-b border-white/25 focus-within:border-white transition-colors">
            <SearchIcon size={18} strokeWidth={1.5} className="text-[#8E8880]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => handleChange(e.target.value)}
              placeholder="Search by name, initial, quote, ring, or bracelet..."
              className="w-full bg-transparent py-4 px-4 text-sm sm:text-base text-white placeholder-[#6B6660] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => handleChange('')}
                className="text-[#8E8880] hover:text-white p-1 cursor-pointer"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-[10px] tracking-[0.22em] uppercase text-[#7A756E] mr-1">
              Popular:
            </span>
            {POPULAR_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleChange(term)}
                className="px-3 py-1 text-[11px] border border-white/10 text-[#B6AFA6] hover:border-white/35 hover:text-white transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/[0.08]">
          <p className="text-xs text-[#9A948C] mb-8">
            {query.trim() ? (
              <>
                Showing <strong className="text-white font-normal">{results.length}</strong>{' '}
                {results.length === 1 ? 'result' : 'results'} for “{query.trim()}”
              </>
            ) : (
              <>Exploring all {results.length} sterling silver pieces</>
            )}
          </p>

          {results.length === 0 ? (
            <div className="py-20 text-center border border-white/[0.08] bg-[#101012] px-6">
              <p className="font-serif-luxury text-3xl text-[#F5F2EE] font-light">
                No pieces found for “{query}”
              </p>
              <p className="text-xs text-[#9A948C] mt-2 max-w-md mx-auto">
                Looking for a specific name or custom phrase? Create it live in our Custom Necklace
                Studio.
              </p>
              <Link
                to={`/customize?name=${encodeURIComponent(query.slice(0, 12))}`}
                className="mt-6 inline-block bg-[#F5F2EE] text-[#0B0B0C] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium"
              >
                Customize “{query.slice(0, 12)}” →
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {results.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
