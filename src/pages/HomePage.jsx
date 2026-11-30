import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  CreditCard,
  Headphones,
  Sparkles,
  Check,
} from 'lucide-react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import {
  COLLECTIONS,
  PRODUCTS,
  CUSTOMIZER_OPTIONS,
  formatEGP,
} from '../data/products';
import ProductCard from '../components/ProductCard';
import NecklacePreview from '../components/NecklacePreview';
import { useStore } from '../context/StoreContext';

const HERO_SLIDES = [
  {
    id: '01',
    eyebrow: 'MORE THAN JUST A NAME',
    titleTop: 'Your Name,',
    titleBottom: 'Your Story',
    subtitle:
      'Custom silver necklaces, made just for you. Turn your name into a timeless piece.',
    image: '/images/hero-editorial.jpg',
  },
  {
    id: '02',
    eyebrow: 'ATELIER 925 STERLING SILVER',
    titleTop: 'Quiet Luxury,',
    titleBottom: 'Worn Daily',
    subtitle:
      'Hand-finished calligraphy and precision-engraved bars sculpted by our Cairo silversmiths.',
    image: '/images/customize-box.jpg',
  },
  {
    id: '03',
    eyebrow: 'BESPOKE GIFTING',
    titleTop: 'Crafted To',
    titleBottom: 'Be Kept Forever',
    subtitle:
      'Every piece arrives in our signature matte-black velvet box, hallmarked and ready to gift.',
    image: '/images/hero-editorial.jpg',
  },
];

export default function HomePage() {
  const heroRef = useRef(null);
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const [activeSlide, setActiveSlide] = useState(0);

  // Embedded Homepage Customizer State
  const [step, setStep] = useState(1);
  const [customName, setCustomName] = useState('Sara');
  const [styleId, setStyleId] = useState('classic-script');
  const [chainId, setChainId] = useState('fine-cable');
  const [finishId, setFinishId] = useState('polished-silver');

  const styleObj = CUSTOMIZER_OPTIONS.styles.find((s) => s.id === styleId);
  const chainObj = CUSTOMIZER_OPTIONS.chains.find((c) => c.id === chainId);
  const finishObj = CUSTOMIZER_OPTIONS.finishes.find((f) => f.id === finishId);
  const livePrice =
    CUSTOMIZER_OPTIONS.basePrice +
    (styleObj?.priceAdd || 0) +
    (chainObj?.priceAdd || 0) +
    (finishObj?.priceAdd || 0);

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [activeSlide]);

  const handleContinueToReview = () => {
    const params = new URLSearchParams({
      name: customName.trim() || 'Sara',
      style: styleId,
      chain: chainId,
      finish: finishId,
      step: '4',
    });
    navigate(`/customize?${params.toString()}`);
  };

  const handleAddCustomDirectly = () => {
    const label = customName.trim() || 'Sara';
    addToCart({
      id: `custom-${styleId}-${label.toLowerCase()}`,
      slug: 'sara-necklace',
      name: `Custom "${label}" Necklace`,
      price: livePrice,
      image: '/images/prod-sara.jpg',
      finish: finishObj?.name || 'Polished 925 Silver',
      chainLength: '45 cm (Classic)',
      chainStyle: chainObj?.name || 'Fine Cable Chain',
      customText: label,
      customStyle: styleObj?.name,
      isCustom: true,
      quantity: 1,
    });
  };

  const slide = HERO_SLIDES[activeSlide];

  return (
    <div className="bg-[#0B0B0C] text-[#F5F2EE]">
      {/* ================= A. HERO SECTION ================= */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] md:min-h-screen w-full flex items-center overflow-hidden bg-[#09090A]"
      >
        {/* Full-bleed Editorial Background */}
        <motion.div
          key={slide.id}
          initial={{ opacity: 0.45, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={slide.image}
            alt="Woman wearing a bespoke LOGEEN SILVER personalized sterling silver necklace"
            className="w-full h-full object-cover object-center md:object-[70%_center]"
          />
          {/* Cinematic Directional Chiaroscuro Vignettes */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090A] via-[#09090A]/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0C] via-transparent to-black/35" />
        </motion.div>

        {/* Hero Editorial Copy */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 pt-28 pb-20">
          <div className="max-w-xl">
            <p className="hero-stagger text-[10px] md:text-[11px] tracking-[0.34em] uppercase text-[#C8C2BA] mb-5">
              {slide.eyebrow}
            </p>
            <h1 className="hero-stagger font-serif-luxury text-5xl sm:text-6xl md:text-[74px] leading-[1.02] font-light tracking-[-0.01em] text-[#F8F5F0]">
              {slide.titleTop}
              <br />
              <span className="italic font-light text-[#EFECE7]">{slide.titleBottom}</span>
            </h1>
            <p className="hero-stagger mt-6 text-sm md:text-[15px] leading-relaxed text-[#C2BCB4] max-w-md font-light">
              {slide.subtitle}
            </p>

            <div className="hero-stagger mt-9 flex flex-wrap items-center gap-5">
              <Link
                to="/customize"
                className="inline-flex items-center gap-3 bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium transition-all duration-300"
              >
                <span>Design Yours</span>
                <ArrowRight size={14} strokeWidth={1.8} />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.22em] uppercase text-[#DCD6CE] hover:text-white border-b border-white/25 hover:border-white pb-1 transition-colors"
              >
                <span>Explore Catalog</span>
              </Link>
            </div>
          </div>

          {/* Bottom Editorial Bar: Slide Selector + Silver Hallmark */}
          <div className="mt-20 md:mt-28 flex items-end justify-between">
            <div className="flex items-center gap-5">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`text-[11px] tracking-[0.22em] pb-1.5 transition-all cursor-pointer ${
                    idx === activeSlide
                      ? 'text-white border-b border-white'
                      : 'text-[#6E6A64] hover:text-[#B6AFA6]'
                  }`}
                >
                  {s.id}
                </button>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-3 text-right">
              <div>
                <p className="text-[11px] tracking-[0.18em] text-[#E8E2D9] font-light">
                  Real Silver
                </p>
                <p className="text-[10px] tracking-[0.2em] text-[#9E9890] uppercase mt-0.5">
                  Lasting Shine
                </p>
              </div>
              <Sparkles size={15} strokeWidth={1.3} className="text-[#D9D2C8]" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= B. COLLECTIONS ================= */}
      <section className="py-20 md:py-28 border-t border-white/[0.06] bg-[#0D0D0F]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Editorial Left Header (Matches reference layout) */}
            <div className="lg:col-span-3 space-y-4">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#9A948C]">
                Explore Our
              </p>
              <h2 className="font-serif-luxury text-4xl md:text-[42px] font-light text-[#F5F2EE] leading-none">
                Collections
              </h2>
              <p className="text-xs text-[#8E8880] leading-relaxed font-light pt-1">
                Four signature expressions of solid 925 sterling silver — each sculpted to carry
                meaning.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#E8E2D9] hover:text-white border-b border-white/25 hover:border-white pb-1 pt-2 transition-colors"
              >
                <span>View All</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* 4 Collection Cards */}
            <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {COLLECTIONS.map((col, idx) => (
                <motion.div
                  key={col.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <Link
                    to={`/collections/${col.slug}`}
                    className="group relative block aspect-[4/4.6] overflow-hidden bg-[#080809] border border-white/[0.08] hover:border-white/25 transition-all duration-500"
                  >
                    <img
                      src={col.image}
                      alt={col.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4 flex items-center justify-center gap-1.5 text-center">
                      <span className="text-xs tracking-[0.14em] text-[#EFECE7] group-hover:text-white font-light">
                        {col.shortTitle}
                      </span>
                      <ArrowRight
                        size={12}
                        className="text-[#B6AFA6] group-hover:text-white group-hover:translate-x-1 transition-all"
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= C. CUSTOM NECKLACE EXPERIENCE (ALABASTER CONTRAST BAND) ================= */}
      <section className="bg-[#EFECE7] text-[#141416] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-4 px-6 md:px-10 py-14 lg:py-20 flex flex-col justify-center">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#6D6861]">
                Customize Your Necklace
              </p>
              <h2 className="font-serif-luxury text-4xl md:text-5xl leading-[1.05] text-[#121214] font-normal mt-3">
                Design It
                <br />
                Your Way
              </h2>
              <p className="text-xs md:text-[13px] text-[#5B5650] leading-relaxed mt-5 max-w-xs">
                Choose your name, calligraphy style, chain, and sterling silver finish. See your
                bespoke piece come to life before we handcraft it.
              </p>
              <div className="mt-7 flex items-center gap-4">
                <Link
                  to="/customize"
                  className="inline-flex items-center gap-2.5 bg-[#111113] hover:bg-black text-[#F5F2EE] px-6 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium transition-colors"
                >
                  <span>Start Designing</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Center Interactive Configurator Card */}
            <div className="lg:col-span-5 px-6 lg:px-0 py-8 lg:py-14 flex items-center">
              <div className="w-full bg-[#FAF8F5] border border-black/10 shadow-xl p-6 sm:p-7">
                {/* Step Pills */}
                <div className="flex items-center justify-between border-b border-black/10 pb-4 mb-5">
                  {[
                    { num: 1, label: 'Name' },
                    { num: 2, label: 'Style' },
                    { num: 3, label: 'Finish' },
                    { num: 4, label: 'Review' },
                  ].map((s) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => setStep(s.num)}
                      className={`flex items-center gap-1.5 text-[11px] transition-colors cursor-pointer ${
                        step === s.num
                          ? 'text-[#111113] font-medium'
                          : 'text-[#8A857E] hover:text-[#111113]'
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center transition-colors ${
                          step === s.num
                            ? 'bg-[#111113] text-white'
                            : 'bg-black/[0.07] text-[#6D6861]'
                        }`}
                      >
                        {s.num}
                      </span>
                      <span className="hidden sm:inline">{s.label}</span>
                    </button>
                  ))}
                </div>

                {/* Live Visual Preview */}
                <div className="mb-5 border border-black/[0.08] overflow-hidden">
                  <NecklacePreview
                    text={customName}
                    styleId={styleId}
                    chainId={chainId}
                    finishId={finishId}
                    theme="light"
                    compact
                  />
                </div>

                {/* Dynamic Step Controls */}
                {step === 1 && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-[#5B5650]">
                      <label htmlFor="home-custom-name" className="tracking-wide font-medium">
                        Enter your name or word
                      </label>
                      <span>{customName.length}/12</span>
                    </div>
                    <input
                      id="home-custom-name"
                      type="text"
                      maxLength={12}
                      value={customName}
                      onChange={(e) => setCustomName(e.target.value)}
                      placeholder="e.g. Sara"
                      className="w-full bg-white border border-black/15 px-4 py-2.5 text-sm text-[#111113] focus:outline-none focus:border-[#111113]"
                    />
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-3">
                    <p className="text-[11px] text-[#5B5650] font-medium">
                      Select calligraphy & chain style
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {CUSTOMIZER_OPTIONS.styles.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => setStyleId(st.id)}
                          className={`p-2.5 text-left border transition-colors cursor-pointer ${
                            styleId === st.id
                              ? 'border-[#111113] bg-[#111113] text-white'
                              : 'border-black/12 bg-white text-[#141416] hover:border-black/35'
                          }`}
                        >
                          <span className="block text-[11px] font-medium">{st.name}</span>
                          <span
                            className={`text-[10px] ${
                              styleId === st.id ? 'text-white/70' : 'text-[#7A756E]'
                            }`}
                          >
                            {st.priceAdd === 0 ? 'Included' : `+${formatEGP(st.priceAdd)}`}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {CUSTOMIZER_OPTIONS.chains.map((ch) => (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setChainId(ch.id)}
                          className={`px-2.5 py-1 text-[10px] border transition-colors cursor-pointer ${
                            chainId === ch.id
                              ? 'border-[#111113] bg-[#111113] text-white'
                              : 'border-black/12 bg-white text-[#5B5650]'
                          }`}
                        >
                          {ch.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-3">
                    <p className="text-[11px] text-[#5B5650] font-medium">
                      Choose silver finish
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {CUSTOMIZER_OPTIONS.finishes.map((fn) => (
                        <button
                          key={fn.id}
                          type="button"
                          onClick={() => setFinishId(fn.id)}
                          className={`p-2.5 flex items-center gap-2.5 border text-left transition-colors cursor-pointer ${
                            finishId === fn.id
                              ? 'border-[#111113] bg-white shadow-xs'
                              : 'border-black/10 bg-white/60 hover:border-black/30'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-full shrink-0 border border-black/15"
                            style={{ background: fn.swatch }}
                          />
                          <div className="min-w-0">
                            <span className="block text-[11px] font-medium text-[#111113] truncate">
                              {fn.name}
                            </span>
                            <span className="text-[10px] text-[#7A756E]">
                              {fn.priceAdd === 0 ? 'Included' : `+${formatEGP(fn.priceAdd)}`}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="bg-white border border-black/10 p-3.5 text-xs space-y-1.5 text-[#3F3B36]">
                    <div className="flex justify-between">
                      <span className="text-[#7A756E]">Inscription</span>
                      <span className="font-medium text-[#111113]">“{customName || 'Sara'}”</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#7A756E]">Style</span>
                      <span>{styleObj?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#7A756E]">Chain</span>
                      <span>{chainObj?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#7A756E]">Finish</span>
                      <span>{finishObj?.name}</span>
                    </div>
                  </div>
                )}

                {/* Bottom Live Price & Action */}
                <div className="mt-5 pt-4 border-t border-black/10 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[9px] tracking-[0.22em] uppercase text-[#7A756E]">
                      Estimated Total
                    </p>
                    <p className="text-base font-medium text-[#111113] tracking-wide">
                      {formatEGP(livePrice)}
                    </p>
                  </div>

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.min(4, s + 1))}
                      className="inline-flex items-center gap-2 bg-[#111113] hover:bg-black text-white px-5 py-2.5 text-[10px] tracking-[0.2em] uppercase font-medium transition-colors cursor-pointer"
                    >
                      <span>{step === 3 ? 'Continue to Review' : 'Next Step'}</span>
                      <ArrowRight size={12} />
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleContinueToReview}
                        className="px-3.5 py-2.5 border border-[#111113] text-[#111113] text-[10px] tracking-[0.16em] uppercase hover:bg-black/5 cursor-pointer"
                      >
                        Full Studio
                      </button>
                      <button
                        type="button"
                        onClick={handleAddCustomDirectly}
                        className="inline-flex items-center gap-1.5 bg-[#111113] hover:bg-black text-white px-4 py-2.5 text-[10px] tracking-[0.18em] uppercase font-medium cursor-pointer"
                      >
                        <Check size={12} />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Editorial Box Photography */}
            <div className="lg:col-span-3 relative min-h-[280px] lg:min-h-full">
              <img
                src="/images/customize-box.jpg"
                alt="Custom silver necklace draped on matte black LOGEEN box"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= D. BEST SELLERS ================= */}
      <section className="py-20 md:py-28 bg-[#0E0E10] border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
            {/* Left Header Column */}
            <div className="lg:col-span-3 space-y-4 lg:pt-4">
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#9A948C]">
                Best Sellers
              </p>
              <h2 className="font-serif-luxury text-4xl md:text-[42px] font-light text-[#F5F2EE] leading-[1.08]">
                Our Top Picks
              </h2>
              <p className="text-xs text-[#8E8880] leading-relaxed font-light pt-1">
                Most-coveted 925 sterling silver pieces worn and gifted across Egypt.
              </p>
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#E8E2D9] hover:text-white border-b border-white/25 hover:border-white pb-1 pt-2 transition-colors"
              >
                <span>View All</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {/* 4 Best Seller Product Cards */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              {bestSellers.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= E. BRAND BENEFITS ================= */}
      <section className="bg-[#09090A] border-t border-white/[0.08] py-12">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/[0.08]">
            {[
              {
                icon: ShieldCheck,
                title: 'Premium Silver',
                desc: 'Hallmarked 925 Italian sterling silver',
              },
              {
                icon: Truck,
                title: 'Fast Delivery Across Egypt',
                desc: 'Cairo, Giza, Alex & all governorates',
              },
              {
                icon: CreditCard,
                title: 'Secure Payment',
                desc: 'Cash on delivery, InstaPay & cards',
              },
              {
                icon: Headphones,
                title: 'Customer Support',
                desc: 'Dedicated concierge 7 days a week',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-center gap-4 lg:px-7 first:lg:pl-0 last:lg:pr-0"
                >
                  <div className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-[#D9D2C8] shrink-0">
                    <Icon size={17} strokeWidth={1.4} />
                  </div>
                  <div>
                    <h3 className="text-xs tracking-[0.12em] text-[#F5F2EE] font-medium">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#8A857E] font-light mt-0.5">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
