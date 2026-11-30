import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { COLLECTIONS, PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function CollectionPage() {
  const { slug } = useParams();
  const collection = COLLECTIONS.find((c) => c.slug === slug) || COLLECTIONS[0];
  const items = PRODUCTS.filter((p) => p.collection === collection.id);
  const otherCollections = COLLECTIONS.filter((c) => c.id !== collection.id);

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-24 pb-24">
      {/* Editorial Collection Hero Banner */}
      <section className="relative h-[46vh] min-h-[340px] flex items-end overflow-hidden border-b border-white/[0.08]">
        <img
          src={collection.editorialImage || collection.image}
          alt={collection.title}
          className="absolute inset-0 w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/65 to-black/40" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pb-12">
          <nav className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-[#9A948C] mb-4">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight size={11} />
            <Link to="/shop" className="hover:text-white">
              Collections
            </Link>
            <ChevronRight size={11} />
            <span className="text-[#F5F2EE]">{collection.shortTitle}</span>
          </nav>
          <p className="text-[10px] tracking-[0.32em] uppercase text-[#C8C2BA]">
            {collection.eyebrow}
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light text-[#F5F2EE] mt-2">
            {collection.title}
          </h1>
          <p className="text-xs sm:text-sm text-[#BDB7AF] max-w-xl mt-3 font-light leading-relaxed">
            {collection.description}
          </p>
        </div>
      </section>

      {/* Collection Pieces */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/[0.08]">
          <p className="text-xs text-[#9A948C]">
            {items.length} curated {items.length === 1 ? 'piece' : 'pieces'} in{' '}
            <span className="text-[#F5F2EE]">{collection.title}</span>
          </p>
          <Link
            to="/customize"
            className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#F5F2EE] border-b border-white/30 pb-1 hover:border-white self-start sm:self-auto"
          >
            <span>Customize Your Own</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((product, idx) => (
            <ProductCard key={product.id} product={product} index={idx} />
          ))}
        </div>

        {/* Explore Other Collections */}
        <section className="mt-24 pt-14 border-t border-white/[0.08]">
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#9A948C]">
            Continue Exploring
          </p>
          <h2 className="font-serif-luxury text-3xl font-light text-[#F5F2EE] mt-2 mb-8">
            Other Collections
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {otherCollections.map((c) => (
              <Link
                key={c.id}
                to={`/collections/${c.slug}`}
                className="group relative aspect-[16/10] overflow-hidden border border-white/[0.08] hover:border-white/25 transition-colors"
              >
                <img
                  src={c.image}
                  alt={c.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                  <div>
                    <p className="text-[9px] tracking-[0.24em] uppercase text-[#B6AFA6]">
                      {c.eyebrow}
                    </p>
                    <p className="font-serif-luxury text-2xl text-[#F5F2EE] mt-0.5">{c.title}</p>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-[#DCD6CE] group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
