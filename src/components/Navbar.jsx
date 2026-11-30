import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Search, User, ShoppingBag, Heart, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Customize', to: '/customize' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { cartCount, wishlist, orders } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickQuery, setQuickQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setAccountOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const trimmed = quickQuery.trim();
    setSearchOpen(false);
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
  };

  const solidHeader = scrolled || !isHome || mobileOpen || searchOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          solidHeader
            ? 'bg-[#0B0B0C]/92 backdrop-blur-md border-b border-white/[0.08] py-3.5'
            : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
          {/* Mobile menu trigger */}
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden text-[#F5F2EE] hover:text-white transition-colors p-1"
          >
            {mobileOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>

          {/* Brand Logo */}
          <Link to="/" className="flex flex-col items-center leading-none group">
            <span className="font-serif-luxury text-[24px] md:text-[28px] tracking-[0.22em] text-[#F5F2EE] font-light group-hover:text-white transition-colors">
              LOGEEN
            </span>
            <span className="text-[8px] md:text-[9px] tracking-[0.46em] text-[#B6AFA6] uppercase mt-1 pl-[0.46em]">
              SILVER
            </span>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-9" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative text-[12px] tracking-[0.14em] uppercase transition-colors py-1 ${
                    isActive ? 'text-white font-medium' : 'text-[#BDB7AF] hover:text-white font-light'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-1 h-[1px] bg-[#E8E2D9]"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-4 md:gap-5">
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen((v) => !v)}
              className="text-[#DCD6CE] hover:text-white transition-colors p-1 cursor-pointer"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>

            <Link
              to="/wishlist"
              aria-label="Wishlist"
              className="relative hidden sm:inline-flex text-[#DCD6CE] hover:text-white transition-colors p-1"
            >
              <Heart size={18} strokeWidth={1.5} />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#E8E2D9] text-[#0B0B0C] text-[9px] font-semibold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Account overview"
              onClick={() => setAccountOpen(true)}
              className="text-[#DCD6CE] hover:text-white transition-colors p-1 cursor-pointer"
            >
              <User size={18} strokeWidth={1.5} />
            </button>

            <Link
              to="/cart"
              aria-label="Shopping bag"
              className="relative text-[#DCD6CE] hover:text-white transition-colors p-1"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              <span className="absolute -top-0.5 -right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#F5F2EE] text-[#0B0B0C] text-[9px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Inline Slide-Down Quick Search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/[0.08] mt-3.5"
            >
              <form
                onSubmit={handleQuickSearch}
                className="max-w-3xl mx-auto px-6 py-5 flex items-center gap-4"
              >
                <Search size={16} strokeWidth={1.5} className="text-[#8E8880]" />
                <input
                  type="text"
                  autoFocus
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Search Sara necklace, initial pendant, quote bar, rings..."
                  className="w-full bg-transparent text-sm text-white placeholder-[#76716B] focus:outline-none tracking-wide"
                />
                <button
                  type="submit"
                  className="text-[11px] tracking-[0.2em] uppercase text-[#E8E2D9] hover:text-white border-b border-white/30 pb-0.5 cursor-pointer"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="text-[#8E8880] hover:text-white cursor-pointer"
                >
                  <X size={16} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0B0B0C] pt-24 px-8 pb-10 flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-serif-luxury text-3xl text-[#F5F2EE] hover:text-white tracking-wide border-b border-white/[0.06] pb-4"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/wishlist"
                className="text-xs tracking-[0.22em] uppercase text-[#B6AFA6] pt-2 flex items-center justify-between"
              >
                <span>Wishlist</span>
                <span>({wishlist.length})</span>
              </Link>
              <Link
                to="/search"
                className="text-xs tracking-[0.22em] uppercase text-[#B6AFA6] flex items-center justify-between"
              >
                <span>Search Catalog</span>
                <Search size={14} />
              </Link>
            </div>
            <div className="text-[11px] tracking-[0.2em] uppercase text-[#6E6A64]">
              Handcrafted 925 Silver · Cairo, Egypt
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Account Side Drawer (Frontend-only Guest Concierge & Order History) */}
      <AnimatePresence>
        {accountOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAccountOpen(false)}
              className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm z-50 bg-[#111113] border-l border-white/[0.08] p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                  <div>
                    <p className="text-[10px] tracking-[0.28em] uppercase text-[#9A948C]">
                      Client Concierge
                    </p>
                    <h3 className="font-serif-luxury text-2xl text-[#F5F2EE] mt-1">
                      My LOGEEN Space
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAccountOpen(false)}
                    className="text-[#9A948C] hover:text-white p-1 cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="mt-8 space-y-3">
                  <Link
                    to="/wishlist"
                    className="flex items-center justify-between p-4 border border-white/[0.08] hover:border-white/25 transition-colors"
                  >
                    <span className="text-xs tracking-[0.18em] uppercase text-[#E8E2D9]">
                      Saved Wishlist
                    </span>
                    <span className="text-xs text-[#9A948C]">{wishlist.length} items</span>
                  </Link>
                  <Link
                    to="/cart"
                    className="flex items-center justify-between p-4 border border-white/[0.08] hover:border-white/25 transition-colors"
                  >
                    <span className="text-xs tracking-[0.18em] uppercase text-[#E8E2D9]">
                      Shopping Bag
                    </span>
                    <span className="text-xs text-[#9A948C]">{cartCount} items</span>
                  </Link>
                  <Link
                    to="/customize"
                    className="flex items-center justify-between p-4 border border-white/[0.08] hover:border-white/25 transition-colors"
                  >
                    <span className="text-xs tracking-[0.18em] uppercase text-[#E8E2D9]">
                      Design Custom Piece
                    </span>
                    <span className="text-xs text-[#9A948C]">→</span>
                  </Link>
                </div>

                <div className="mt-8">
                  <p className="text-[10px] tracking-[0.26em] uppercase text-[#8A857E] mb-3">
                    Recent Local Orders ({orders.length})
                  </p>
                  {orders.length === 0 ? (
                    <p className="text-xs text-[#7C7770] leading-relaxed">
                      Orders placed during this session are saved locally in your browser for quick reference.
                    </p>
                  ) : (
                    <div className="space-y-3 max-h-52 overflow-y-auto pr-1">
                      {orders.slice(0, 4).map((ord) => (
                        <div
                          key={ord.orderNumber}
                          className="p-3.5 bg-[#17171A] border border-white/[0.06] text-xs"
                        >
                          <div className="flex justify-between text-[#F5F2EE] font-medium">
                            <span>{ord.orderNumber}</span>
                            <span>EGP {ord.total.toLocaleString('en-US')}</span>
                          </div>
                          <p className="text-[11px] text-[#8E8880] mt-1">
                            {ord.items.length} piece(s) · {ord.customer?.governorate}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-white/[0.08] text-[11px] text-[#7E7972] leading-relaxed">
                Need bespoke assistance? Reach our Cairo atelier directly via WhatsApp on the{' '}
                <Link to="/contact" className="text-[#E8E2D9] underline underline-offset-4">
                  Contact page
                </Link>
                .
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
