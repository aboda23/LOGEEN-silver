import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MessageCircle, ArrowRight, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#080809] border-t border-white/[0.08] text-[#B6AFA6]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex flex-col items-start leading-none">
              <span className="font-serif-luxury text-3xl tracking-[0.22em] text-[#F5F2EE] font-light">
                LOGEEN
              </span>
              <span className="text-[9px] tracking-[0.46em] text-[#A6A098] uppercase mt-1 pl-[0.15em]">
                SILVER
              </span>
            </Link>
            <p className="text-xs leading-relaxed text-[#8E8880] max-w-xs font-light">
              Bespoke 925 sterling silver jewelry handcrafted in Cairo. Turning names, initials,
              mantras, and emblems into timeless modern heirlooms.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#DCD6CE] hover:border-white hover:text-white transition-colors"
              >
                <Instagram size={15} strokeWidth={1.5} />
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#DCD6CE] hover:border-white hover:text-white transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
              <a
                href="https://wa.me/201000000000"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#DCD6CE] hover:border-white hover:text-white transition-colors"
              >
                <MessageCircle size={15} strokeWidth={1.5} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-[10px] tracking-[0.26em] uppercase text-[#F5F2EE] font-medium">
              Maison
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-white transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/customize" className="hover:text-white transition-colors">
                  Customize Necklace
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Collections & Client Care */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] tracking-[0.26em] uppercase text-[#F5F2EE] font-medium">
              Customer Service
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <Link to="/collections/names" className="hover:text-white transition-colors">
                  Name Necklaces
                </Link>
              </li>
              <li>
                <Link to="/collections/initials" className="hover:text-white transition-colors">
                  Initial Necklaces
                </Link>
              </li>
              <li>
                <Link to="/collections/quotes" className="hover:text-white transition-colors">
                  Quote Necklaces
                </Link>
              </li>
              <li>
                <Link to="/collections/brands" className="hover:text-white transition-colors">
                  Custom Brand Necklaces
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-white transition-colors">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-[10px] tracking-[0.26em] uppercase text-[#F5F2EE] font-medium">
              Private List
            </h4>
            <p className="text-xs text-[#8E8880] leading-relaxed font-light">
              Receive early access to limited silver editions, private trunk shows, and bespoke
              gifting releases.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2.5 text-xs text-[#E8E2D9] py-3 border-b border-white/25">
                <Check size={14} />
                <span>Welcome to the LOGEEN SILVER Private List.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center border-b border-white/20 focus-within:border-white transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-transparent py-3 pr-10 text-xs text-white placeholder-[#6F6A64] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="text-[#DCD6CE] hover:text-white transition-colors cursor-pointer p-1"
                >
                  <ArrowRight size={15} strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#6E6A64]">
          <p>© {new Date().getFullYear()} LOGEEN SILVER. All rights reserved.</p>
          <p className="tracking-[0.22em] uppercase text-[10px] text-[#8E8880]">
            Your Name. Our Craft.
          </p>
        </div>
      </div>
    </footer>
  );
}
