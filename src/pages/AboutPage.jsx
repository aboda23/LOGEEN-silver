import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Gem } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Editorial Intro */}
        <div className="max-w-3xl">
          <p className="text-[10px] tracking-[0.34em] uppercase text-[#9A948C]">
            The Maison · Cairo, Egypt
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl font-light text-[#F5F2EE] leading-[1.06] mt-3">
            More Than Silver —
            <br />
            <span className="italic text-[#E5DFD6]">An Intimate Signature</span>
          </h1>
          <p className="text-sm sm:text-base text-[#B6AFA6] leading-relaxed mt-6 font-light">
            LOGEEN SILVER was born from a simple belief: fine jewelry should feel deeply personal.
            Every name, single initial, quiet mantra, and founder emblem we craft is cut from solid
            925 sterling silver and hand-polished to hold its luster for years to come.
          </p>
        </div>

        {/* Editorial Split 1 */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 aspect-[4/3] overflow-hidden border border-white/[0.08] bg-[#111113]">
            <img
              src="/images/about-craft.jpg"
              alt="LOGEEN SILVER artisan craftsmanship"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#9A948C]">
              01 · Craftsmanship
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-light text-[#F5F2EE]">
              Sculpted by Hand, Finished Like Mirror
            </h2>
            <p className="text-xs sm:text-sm text-[#A6A098] leading-relaxed font-light">
              We refuse hollow, feather-light plating. Every LOGEEN piece begins with genuine 1.2 mm
              to 1.4 mm hallmarked 925 sterling silver sheet, laser-shaped to preserve delicate
              calligraphy ligatures, then hand-filed and bathed in anti-tarnish rhodium for a
              lasting, luminous glow.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.08]">
              <div>
                <p className="font-serif-luxury text-3xl text-[#F5F2EE]">925</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#8A857E] mt-1">
                  Pure Silver
                </p>
              </div>
              <div>
                <p className="font-serif-luxury text-3xl text-[#F5F2EE]">4,800+</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#8A857E] mt-1">
                  Pieces Crafted
                </p>
              </div>
              <div>
                <p className="font-serif-luxury text-3xl text-[#F5F2EE]">27</p>
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#8A857E] mt-1">
                  Governorates
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Three Pillars */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Gem,
              title: 'Certified 925 Sterling Silver',
              body: 'Every pendant and chain is authentically hallmarked, hypoallergenic, nickel-free, and built for everyday wear.',
            },
            {
              icon: Sparkles,
              title: 'Bespoke Typography Studio',
              body: 'From classic calligraphy to architectural serifs and custom founder wordmarks, each piece is drawn specifically for you.',
            },
            {
              icon: ShieldCheck,
              title: 'Luxury Presentation',
              body: 'Each order arrives nestled inside our matte-black velvet box with a silver polishing cloth and optional handwritten note.',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-[#111113] border border-white/[0.08] p-8 space-y-4"
              >
                <Icon size={20} strokeWidth={1.3} className="text-[#D9D2C8]" />
                <h3 className="font-serif-luxury text-2xl text-[#F5F2EE] font-normal">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#9A948C] leading-relaxed font-light">{pillar.body}</p>
              </div>
            );
          })}
        </div>

        {/* Editorial Split 2 — Packaging & CTA */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#EFECE7] text-[#141416] p-8 sm:p-12 md:p-14">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#6D6861]">
              The Unboxing Ritual
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#111113] leading-tight">
              Designed to Be Gifted, Meant to Stay
            </h2>
            <p className="text-xs sm:text-sm text-[#54504A] leading-relaxed">
              Whether marking a birthday, an anniversary, or a milestone for your own brand, every
              LOGEEN SILVER box opens like an heirloom moment.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/customize"
                className="inline-flex items-center gap-2.5 bg-[#111113] hover:bg-black text-white px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium"
              >
                <span>Design Your Piece</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border border-black/25 hover:border-black px-6 py-3.5 text-[11px] tracking-[0.2em] uppercase text-[#111113]"
              >
                <span>Explore Catalog</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden">
            <img
              src="/images/packaging-editorial.jpg"
              alt="LOGEEN SILVER black velvet presentation box"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
