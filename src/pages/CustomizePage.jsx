import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, ShoppingBag, Sparkles, ShieldCheck } from 'lucide-react';
import { CUSTOMIZER_OPTIONS, formatEGP } from '../data/products';
import NecklacePreview from '../components/NecklacePreview';
import { useStore } from '../context/StoreContext';

export default function CustomizePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { addToCart } = useStore();

  const [text, setText] = useState(searchParams.get('name') || 'Sara');
  const [styleId, setStyleId] = useState(searchParams.get('style') || 'classic-script');
  const [chainId, setChainId] = useState(searchParams.get('chain') || 'fine-cable');
  const [lengthId, setLengthId] = useState('45cm');
  const [finishId, setFinishId] = useState(searchParams.get('finish') || 'polished-silver');
  const [giftNote, setGiftNote] = useState('');
  const [previewTheme, setPreviewTheme] = useState('dark');
  const [reviewMode, setReviewMode] = useState(searchParams.get('step') === '4');

  const styleObj = CUSTOMIZER_OPTIONS.styles.find((s) => s.id === styleId) || CUSTOMIZER_OPTIONS.styles[0];
  const chainObj = CUSTOMIZER_OPTIONS.chains.find((c) => c.id === chainId) || CUSTOMIZER_OPTIONS.chains[0];
  const lengthObj = CUSTOMIZER_OPTIONS.lengths.find((l) => l.id === lengthId) || CUSTOMIZER_OPTIONS.lengths[1];
  const finishObj = CUSTOMIZER_OPTIONS.finishes.find((f) => f.id === finishId) || CUSTOMIZER_OPTIONS.finishes[0];

  const totalPrice =
    CUSTOMIZER_OPTIONS.basePrice +
    styleObj.priceAdd +
    chainObj.priceAdd +
    lengthObj.priceAdd +
    finishObj.priceAdd;

  const maxChars = styleObj.type === 'bar' ? 22 : 12;

  const handleAddCustomToBag = () => {
    const cleanText = text.trim() || 'Sara';
    addToCart({
      id: `custom-${styleId}-${finishId}-${cleanText.toLowerCase()}`,
      slug: 'sara-necklace',
      name: `Bespoke "${cleanText}" ${styleObj.type === 'bar' ? 'Bar Necklace' : 'Necklace'}`,
      price: totalPrice,
      image: styleObj.type === 'bar' ? '/images/col-quotes.jpg' : '/images/prod-sara.jpg',
      finish: finishObj.name,
      chainLength: `${lengthObj.label} (${lengthObj.note})`,
      chainStyle: chainObj.name,
      customText: cleanText,
      customStyle: styleObj.name,
      giftNote: giftNote.trim() || undefined,
      isCustom: true,
      quantity: 1,
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Studio Header */}
        <div className="border-b border-white/[0.08] pb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-[10px] tracking-[0.34em] uppercase text-[#9A948C]">
              LOGEEN Bespoke Atelier
            </p>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light text-[#F5F2EE] mt-2">
              Design Your Necklace
            </h1>
            <p className="text-xs sm:text-sm text-[#9A948C] mt-3 max-w-xl font-light leading-relaxed">
              Personalize every detail — from calligraphy script and chain silhouette to your
              preferred 925 silver finish. Watch your piece take shape live.
            </p>
          </div>
          <div className="text-left md:text-right">
            <p className="text-[10px] tracking-[0.26em] uppercase text-[#8A857E]">
              Live Estimate
            </p>
            <p className="font-serif-luxury text-3xl text-[#F5F2EE] mt-1">
              {formatEGP(totalPrice)}
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Live Studio Preview */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
            <div className="border border-white/[0.1] overflow-hidden relative">
              <NecklacePreview
                text={text}
                styleId={styleId}
                chainId={chainId}
                finishId={finishId}
                lengthId={lengthId}
                theme={previewTheme}
              />

              {/* Studio Backdrop Switcher */}
              <div className="absolute top-4 right-4 z-20 flex items-center bg-black/65 backdrop-blur-xs border border-white/15 p-1 text-[10px] tracking-[0.16em] uppercase">
                <button
                  type="button"
                  onClick={() => setPreviewTheme('dark')}
                  className={`px-3 py-1 transition-colors cursor-pointer ${
                    previewTheme === 'dark' ? 'bg-[#F5F2EE] text-[#0B0B0C]' : 'text-[#C8C2BA]'
                  }`}
                >
                  Obsidian
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTheme('light')}
                  className={`px-3 py-1 transition-colors cursor-pointer ${
                    previewTheme === 'light' ? 'bg-[#F5F2EE] text-[#0B0B0C]' : 'text-[#C8C2BA]'
                  }`}
                >
                  Alabaster
                </button>
              </div>
            </div>

            {/* Live Configuration Summary Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#111113] border border-white/[0.08] p-4 text-xs">
              <div>
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#7E7972]">Inscription</p>
                <p className="text-[#F5F2EE] mt-1 truncate">“{text.trim() || 'Sara'}”</p>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#7E7972]">Style</p>
                <p className="text-[#F5F2EE] mt-1 truncate">{styleObj.name}</p>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#7E7972]">Chain</p>
                <p className="text-[#F5F2EE] mt-1 truncate">{lengthObj.label}</p>
              </div>
              <div>
                <p className="text-[9px] tracking-[0.22em] uppercase text-[#7E7972]">Finish</p>
                <p className="text-[#F5F2EE] mt-1 truncate">{finishObj.name}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#8E8880] px-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-[#D9D2C8]" />
                Handcrafted in solid 925 Italian sterling silver
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles size={14} className="text-[#D9D2C8]" />
                Ships in 3–5 business days
              </span>
            </div>
          </div>

          {/* Right Configurator Controls */}
          <div className="lg:col-span-6 space-y-8">
            {!reviewMode ? (
              <>
                {/* Step 1: Name / Inscription */}
                <div className="bg-[#111113] border border-white/[0.08] p-6 sm:p-7 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] tracking-[0.28em] uppercase text-[#9A948C]">
                      01 · Your Inscription
                    </span>
                    <span className="text-[11px] text-[#8E8880]">
                      {text.length} / {maxChars} characters
                    </span>
                  </div>
                  <input
                    type="text"
                    maxLength={maxChars}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter name, initial, or quote..."
                    className="w-full bg-[#0B0B0C] border border-white/15 px-4 py-3.5 text-base text-white placeholder-[#6B6660] focus:outline-none focus:border-white/50"
                  />
                  <div className="flex flex-wrap gap-2">
                    {['Sara', 'Laila', 'Nour', 'M', 'GOOD THINGS'].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setText(preset.slice(0, maxChars))}
                        className="px-3 py-1 text-[10px] tracking-[0.16em] uppercase border border-white/10 text-[#B6AFA6] hover:border-white/35 hover:text-white transition-colors cursor-pointer"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Necklace Style */}
                <div className="bg-[#111113] border border-white/[0.08] p-6 sm:p-7 space-y-4">
                  <span className="block text-[10px] tracking-[0.28em] uppercase text-[#9A948C]">
                    02 · Necklace Style & Typography
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CUSTOMIZER_OPTIONS.styles.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          setStyleId(st.id);
                          if (st.type !== 'bar' && text.length > 12) {
                            setText(text.slice(0, 12));
                          }
                        }}
                        className={`p-4 text-left border transition-all cursor-pointer ${
                          styleId === st.id
                            ? 'border-[#F5F2EE] bg-[#1A1A1E]'
                            : 'border-white/[0.08] bg-[#0D0D0F] hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#F5F2EE]">{st.name}</span>
                          <span className="text-[11px] text-[#B6AFA6]">
                            {st.priceAdd === 0 ? 'Included' : `+${formatEGP(st.priceAdd)}`}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#8A857E] mt-1 font-light">{st.subtitle}</p>
                        <p className={`${st.fontClass} text-2xl text-[#E8E2D9] mt-3 leading-none`}>
                          {st.sample}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: Chain Style & Length */}
                <div className="bg-[#111113] border border-white/[0.08] p-6 sm:p-7 space-y-5">
                  <span className="block text-[10px] tracking-[0.28em] uppercase text-[#9A948C]">
                    03 · Chain Style & Length
                  </span>

                  <div className="space-y-2.5">
                    {CUSTOMIZER_OPTIONS.chains.map((ch) => (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setChainId(ch.id)}
                        className={`w-full p-3.5 border flex items-center justify-between text-left transition-colors cursor-pointer ${
                          chainId === ch.id
                            ? 'border-[#F5F2EE] bg-[#1A1A1E]'
                            : 'border-white/[0.08] bg-[#0D0D0F] hover:border-white/25'
                        }`}
                      >
                        <div>
                          <p className="text-xs text-[#F5F2EE] font-medium">{ch.name}</p>
                          <p className="text-[11px] text-[#8A857E] font-light mt-0.5">
                            {ch.description}
                          </p>
                        </div>
                        <span className="text-[11px] text-[#C8C2BA]">
                          {ch.priceAdd === 0 ? 'Included' : `+${formatEGP(ch.priceAdd)}`}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#8A857E] mb-2.5">
                      Chain Length
                    </p>
                    <div className="grid grid-cols-3 gap-2.5">
                      {CUSTOMIZER_OPTIONS.lengths.map((len) => (
                        <button
                          key={len.id}
                          type="button"
                          onClick={() => setLengthId(len.id)}
                          className={`p-3 border text-center transition-colors cursor-pointer ${
                            lengthId === len.id
                              ? 'border-[#F5F2EE] bg-[#F5F2EE] text-[#0B0B0C]'
                              : 'border-white/[0.08] bg-[#0D0D0F] text-[#DCD6CE] hover:border-white/25'
                          }`}
                        >
                          <span className="block text-xs font-medium">{len.label}</span>
                          <span
                            className={`text-[10px] ${
                              lengthId === len.id ? 'text-black/70' : 'text-[#8A857E]'
                            }`}
                          >
                            {len.note}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Step 4: Silver Finish */}
                <div className="bg-[#111113] border border-white/[0.08] p-6 sm:p-7 space-y-4">
                  <span className="block text-[10px] tracking-[0.28em] uppercase text-[#9A948C]">
                    04 · Precious Metal Finish
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {CUSTOMIZER_OPTIONS.finishes.map((fn) => (
                      <button
                        key={fn.id}
                        type="button"
                        onClick={() => setFinishId(fn.id)}
                        className={`p-4 border flex items-center gap-3.5 text-left transition-colors cursor-pointer ${
                          finishId === fn.id
                            ? 'border-[#F5F2EE] bg-[#1A1A1E]'
                            : 'border-white/[0.08] bg-[#0D0D0F] hover:border-white/25'
                        }`}
                      >
                        <span
                          className="w-8 h-8 rounded-full shrink-0 border border-white/25"
                          style={{ background: fn.swatch }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs text-[#F5F2EE] font-medium truncate">{fn.name}</p>
                          <p className="text-[10px] text-[#8A857E] mt-0.5">{fn.subtitle}</p>
                        </div>
                        <span className="text-[11px] text-[#C8C2BA] shrink-0">
                          {fn.priceAdd === 0 ? 'Incl.' : `+${fn.priceAdd}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Gift Note */}
                <div className="bg-[#111113] border border-white/[0.08] p-6 sm:p-7 space-y-3">
                  <label
                    htmlFor="custom-gift-note"
                    className="block text-[10px] tracking-[0.28em] uppercase text-[#9A948C]"
                  >
                    Optional Complimentary Gift Card Message
                  </label>
                  <textarea
                    id="custom-gift-note"
                    rows={2}
                    value={giftNote}
                    onChange={(e) => setGiftNote(e.target.value)}
                    placeholder="Write a handwritten note to include inside the velvet box..."
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white placeholder-[#6B6660] focus:outline-none focus:border-white/40 resize-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setReviewMode(true)}
                  className="w-full bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] py-4 px-8 text-[11px] tracking-[0.24em] uppercase font-medium flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
                >
                  <span>Continue to Review · {formatEGP(totalPrice)}</span>
                  <ArrowRight size={14} />
                </button>
              </>
            ) : (
              /* Review & Confirm Step */
              <div className="bg-[#111113] border border-white/15 p-7 sm:p-9 space-y-7">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <div>
                    <p className="text-[10px] tracking-[0.28em] uppercase text-[#9A948C]">
                      Final Review
                    </p>
                    <h2 className="font-serif-luxury text-3xl text-[#F5F2EE] mt-1">
                      Your Bespoke Creation
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReviewMode(false)}
                    className="text-[11px] tracking-[0.18em] uppercase text-[#B6AFA6] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Edit Design
                  </button>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between py-2 border-b border-white/[0.06]">
                    <span className="text-[#8E8880]">Custom Inscription</span>
                    <span className="text-[#F5F2EE] font-medium">“{text.trim() || 'Sara'}”</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-white/[0.06]">
                    <span className="text-[#8E8880]">Calligraphy / Style</span>
                    <span className="text-[#F5F2EE]">
                      {styleObj.name} ({styleObj.priceAdd === 0 ? 'Included' : `+${formatEGP(styleObj.priceAdd)}`})
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-white/[0.06]">
                    <span className="text-[#8E8880]">Chain Style</span>
                    <span className="text-[#F5F2EE]">
                      {chainObj.name} ({chainObj.priceAdd === 0 ? 'Included' : `+${formatEGP(chainObj.priceAdd)}`})
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-white/[0.06]">
                    <span className="text-[#8E8880]">Chain Length</span>
                    <span className="text-[#F5F2EE]">
                      {lengthObj.label} ({lengthObj.note})
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-white/[0.06]">
                    <span className="text-[#8E8880]">Silver Finish</span>
                    <span className="text-[#F5F2EE]">
                      {finishObj.name} ({finishObj.priceAdd === 0 ? 'Included' : `+${formatEGP(finishObj.priceAdd)}`})
                    </span>
                  </div>
                  {giftNote.trim() && (
                    <div className="flex justify-between py-2 border-b border-white/[0.06] gap-4">
                      <span className="text-[#8E8880] shrink-0">Gift Card</span>
                      <span className="text-[#F5F2EE] text-right italic">“{giftNote.trim()}”</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs tracking-[0.2em] uppercase text-[#9A948C]">
                    Total Price
                  </span>
                  <span className="font-serif-luxury text-3xl text-[#F5F2EE]">
                    {formatEGP(totalPrice)}
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    type="button"
                    onClick={handleAddCustomToBag}
                    className="w-full bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] py-4 px-6 text-[11px] tracking-[0.22em] uppercase font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingBag size={14} />
                    <span>Add Custom Piece to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleAddCustomToBag();
                      navigate('/checkout');
                    }}
                    className="w-full border border-white/25 hover:border-white text-[#F5F2EE] py-3.5 px-6 text-[11px] tracking-[0.22em] uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Check size={14} />
                    <span>Proceed Directly to Checkout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
