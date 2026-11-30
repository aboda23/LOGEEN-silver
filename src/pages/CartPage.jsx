import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatEGP } from '../data/products';

const FREE_SHIPPING_THRESHOLD = 2000;

export default function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart } = useStore();
  const shipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD || cartSubtotal === 0 ? 0 : 65;
  const total = cartSubtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="border-b border-white/[0.08] pb-10">
          <p className="text-[10px] tracking-[0.32em] uppercase text-[#9A948C]">
            LOGEEN SILVER
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#F5F2EE] mt-2">
            Shopping Bag
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="mt-14 py-24 text-center border border-white/[0.08] bg-[#101012] px-6">
            <ShoppingBag size={28} strokeWidth={1.2} className="mx-auto text-[#7E7972]" />
            <h2 className="font-serif-luxury text-3xl text-[#F5F2EE] mt-4 font-light">
              Your Shopping Bag Is Empty
            </h2>
            <p className="text-xs text-[#9A948C] mt-2 max-w-md mx-auto font-light">
              Discover our bestselling 925 silver pieces or craft a personalized necklace in our
              bespoke studio.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium"
              >
                <span>Shop Collection</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                to="/customize"
                className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-[#F5F2EE] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase"
              >
                <span>Design Custom Necklace</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-5">
              {/* Free Shipping Progress */}
              <div className="p-4 bg-[#111113] border border-white/[0.08] text-xs text-[#C8C2BA]">
                {remainingForFree === 0 ? (
                  <span>You have unlocked complimentary luxury delivery across Egypt.</span>
                ) : (
                  <span>
                    Add <strong className="text-white">{formatEGP(remainingForFree)}</strong> more
                    for complimentary delivery across Egypt.
                  </span>
                )}
              </div>

              {cart.map((item) => (
                <div
                  key={item.cartItemId}
                  className="p-5 sm:p-6 bg-[#111113] border border-white/[0.08] flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    to={item.isCustom ? '/customize' : `/product/${item.slug}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 bg-[#0B0B0C] border border-white/[0.08] shrink-0 overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={item.isCustom ? '/customize' : `/product/${item.slug}`}
                          className="font-serif-luxury text-2xl text-[#F5F2EE] hover:text-white leading-tight"
                        >
                          {item.name}
                        </Link>
                        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#9A948C]">
                          {item.finish && <span>Finish: {item.finish}</span>}
                          {item.chainLength && <span>Length: {item.chainLength}</span>}
                          {item.chainStyle && <span>Chain: {item.chainStyle}</span>}
                          {item.customText && (
                            <span className="text-[#E8E2D9]">
                              Inscription: “{item.customText}”
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-[#F5F2EE] shrink-0">
                        {formatEGP(item.price * item.quantity)}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/[0.06]">
                      <div className="flex items-center border border-white/15">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.cartItemId, -1)}
                          className="px-3 py-1.5 text-[#C8C2BA] hover:text-white cursor-pointer"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-xs text-white">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.cartItemId, 1)}
                          className="px-3 py-1.5 text-[#C8C2BA] hover:text-white cursor-pointer"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#8E8880] hover:text-white transition-colors cursor-pointer"
                      >
                        <Trash2 size={13} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4 bg-[#111113] border border-white/[0.1] p-7 space-y-6 lg:sticky lg:top-28">
              <h2 className="font-serif-luxury text-2xl text-[#F5F2EE] font-light border-b border-white/[0.08] pb-4">
                Order Summary
              </h2>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between text-[#B6AFA6]">
                  <span>Subtotal</span>
                  <span className="text-[#F5F2EE]">{formatEGP(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-[#B6AFA6]">
                  <span>Estimated Egypt Delivery</span>
                  <span className="text-[#F5F2EE]">
                    {shipping === 0 ? 'Complimentary' : formatEGP(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-[#B6AFA6]">
                  <span>Luxury Velvet Box</span>
                  <span className="text-[#F5F2EE]">Included</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-baseline justify-between">
                <span className="text-xs tracking-[0.2em] uppercase text-[#9A948C]">Total</span>
                <span className="font-serif-luxury text-3xl text-[#F5F2EE]">
                  {formatEGP(total)}
                </span>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] py-4 px-6 text-[11px] tracking-[0.22em] uppercase font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={14} />
              </Link>

              <p className="text-[11px] text-[#8A857E] flex items-center justify-center gap-2">
                <ShieldCheck size={14} className="text-[#D9D2C8]" />
                <span>Hallmarked 925 Silver · Cash on Delivery Available</span>
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
