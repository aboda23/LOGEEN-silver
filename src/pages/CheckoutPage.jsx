import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ShieldCheck, Truck, CreditCard, Banknote, Smartphone, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { EGYPT_GOVERNORATES, formatEGP } from '../data/products';

const FREE_SHIPPING_THRESHOLD = 2000;

export default function CheckoutPage() {
  const { cart, cartSubtotal, placeOrder } = useStore();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    governorate: EGYPT_GOVERNORATES[0].name,
    area: '',
    street: '',
    building: '',
    notes: '',
    paymentMethod: 'cod',
  });

  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const govInfo =
    EGYPT_GOVERNORATES.find((g) => g.name === form.governorate) || EGYPT_GOVERNORATES[0];
  const shipping = cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : govInfo.shipping;
  const total = cartSubtotal + shipping;

  const validate = () => {
    const next = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      next.fullName = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^(\+?20|0)?1[0125][0-9]{8}$/.test(form.phone.replace(/\s|-/g, ''))) {
      next.phone = 'Enter a valid Egyptian mobile number (e.g. 010XXXXXXXX).';
    }
    if (!form.area.trim()) next.area = 'Please enter your district or area (e.g. Maadi, Zamalek).';
    if (!form.street.trim()) next.street = 'Please enter your street address.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const order = placeOrder({
      customer: { ...form },
      items: cart,
      subtotal: cartSubtotal,
      shipping,
      total,
      eta: govInfo.eta,
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] pt-32 pb-24">
        <div className="max-w-2xl mx-auto px-6">
          <div className="bg-[#111113] border border-white/15 p-8 sm:p-12 text-center space-y-6">
            <div className="w-14 h-14 rounded-full bg-[#F5F2EE] text-[#0B0B0C] mx-auto flex items-center justify-center">
              <Check size={24} />
            </div>
            <div>
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#9A948C]">
                Order Confirmed · Demo Receipt
              </p>
              <h1 className="font-serif-luxury text-4xl sm:text-5xl text-[#F5F2EE] font-light mt-2">
                Thank You, {confirmedOrder.customer.fullName.split(' ')[0]}
              </h1>
              <p className="text-xs text-[#A6A098] mt-3 leading-relaxed">
                Your LOGEEN SILVER order{' '}
                <strong className="text-white">{confirmedOrder.orderNumber}</strong> has been
                recorded. Our Cairo atelier will begin preparing your piece with care.
              </p>
            </div>

            <div className="text-left bg-[#0B0B0C] border border-white/[0.08] p-6 space-y-3 text-xs">
              <div className="flex justify-between text-[#9A948C]">
                <span>Delivering To</span>
                <span className="text-[#F5F2EE] text-right">
                  {confirmedOrder.customer.area}, {confirmedOrder.customer.governorate}
                </span>
              </div>
              <div className="flex justify-between text-[#9A948C]">
                <span>Estimated Delivery</span>
                <span className="text-[#F5F2EE]">{confirmedOrder.eta}</span>
              </div>
              <div className="flex justify-between text-[#9A948C]">
                <span>Payment Method</span>
                <span className="text-[#F5F2EE] uppercase">
                  {confirmedOrder.customer.paymentMethod === 'cod'
                    ? 'Cash on Delivery'
                    : confirmedOrder.customer.paymentMethod === 'instapay'
                    ? 'InstaPay Egypt'
                    : 'Credit / Debit Card (Demo)'}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/[0.08] text-sm">
                <span className="text-[#9A948C]">Total Paid / Due</span>
                <span className="text-white font-medium">{formatEGP(confirmedOrder.total)}</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap justify-center gap-4">
              <Link
                to="/shop"
                className="bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium"
              >
                Continue Shopping
              </Link>
              <Link
                to="/"
                className="border border-white/25 hover:border-white text-[#F5F2EE] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#0B0B0C] pt-32 pb-24">
        <div className="max-w-xl mx-auto px-6 text-center space-y-5">
          <h1 className="font-serif-luxury text-4xl text-[#F5F2EE] font-light">
            Your Bag Is Empty
          </h1>
          <p className="text-xs text-[#9A948C]">
            Add a piece to your shopping bag before proceeding to checkout.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-[#F5F2EE] text-[#0B0B0C] px-7 py-3.5 text-[11px] tracking-[0.2em] uppercase font-medium"
          >
            <span>Explore Collection</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="border-b border-white/[0.08] pb-8">
          <p className="text-[10px] tracking-[0.32em] uppercase text-[#9A948C]">
            Egypt Delivery & Concierge Checkout
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl font-light text-[#F5F2EE] mt-2">
            Checkout
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Customer & Egyptian Shipping Fields */}
          <div className="lg:col-span-7 space-y-8">
            {/* 1. Contact Info */}
            <section className="bg-[#111113] border border-white/[0.08] p-6 sm:p-8 space-y-5">
              <h2 className="font-serif-luxury text-2xl text-[#F5F2EE] font-light">
                1. Customer Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="e.g. Sara Mansour"
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                  />
                  {errors.fullName && (
                    <p className="text-[11px] text-rose-400 mt-1.5">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="sara@example.com"
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-400 mt-1.5">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    Egyptian Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="010 1234 5678"
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                  />
                  {errors.phone && (
                    <p className="text-[11px] text-rose-400 mt-1.5">{errors.phone}</p>
                  )}
                </div>
              </div>
            </section>

            {/* 2. Egyptian Address & Delivery */}
            <section className="bg-[#111113] border border-white/[0.08] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-luxury text-2xl text-[#F5F2EE] font-light">
                  2. Egypt Delivery Address
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#B6AFA6]">
                  <Truck size={14} />
                  {govInfo.eta}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    Governorate *
                  </label>
                  <select
                    value={form.governorate}
                    onChange={(e) => setForm({ ...form, governorate: e.target.value })}
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                  >
                    {EGYPT_GOVERNORATES.map((g) => (
                      <option key={g.name} value={g.name}>
                        {g.name} ({formatEGP(g.shipping)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    District / Compound / Area *
                  </label>
                  <input
                    type="text"
                    value={form.area}
                    onChange={(e) => setForm({ ...form, area: e.target.value })}
                    placeholder="e.g. Zamalek, Maadi, Sheikh Zayed"
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                  />
                  {errors.area && (
                    <p className="text-[11px] text-rose-400 mt-1.5">{errors.area}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={form.street}
                    onChange={(e) => setForm({ ...form, street: e.target.value })}
                    placeholder="Street name and landmark"
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                  />
                  {errors.street && (
                    <p className="text-[11px] text-rose-400 mt-1.5">{errors.street}</p>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    Building / Floor / Apt
                  </label>
                  <input
                    type="text"
                    value={form.building}
                    onChange={(e) => setForm({ ...form, building: e.target.value })}
                    placeholder="Bldg 14, Floor 3, Apt 6"
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                  />
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    Delivery / Gift Notes
                  </label>
                  <input
                    type="text"
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Optional courier instructions"
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                  />
                </div>
              </div>
            </section>

            {/* 3. Payment Method Selection (UI Demonstration) */}
            <section className="bg-[#111113] border border-white/[0.08] p-6 sm:p-8 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-serif-luxury text-2xl text-[#F5F2EE] font-light">
                  3. Payment Method
                </h2>
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#7E7972]">
                  UI Demonstration
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'cod', label: 'Cash on Delivery', desc: 'Pay upon receiving', icon: Banknote },
                  { id: 'instapay', label: 'InstaPay Egypt', desc: 'Instant bank transfer', icon: Smartphone },
                  { id: 'card', label: 'Credit / Debit Card', desc: 'Visa & Mastercard', icon: CreditCard },
                ].map((method) => {
                  const Icon = method.icon;
                  const active = form.paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setForm({ ...form, paymentMethod: method.id })}
                      className={`p-4 border text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-[#F5F2EE] bg-[#1A1A1E]'
                          : 'border-white/[0.08] bg-[#0B0B0C] hover:border-white/25'
                      }`}
                    >
                      <Icon size={17} strokeWidth={1.5} className="text-[#E8E2D9] mb-2.5" />
                      <p className="text-xs text-[#F5F2EE] font-medium">{method.label}</p>
                      <p className="text-[10px] text-[#8A857E] mt-0.5">{method.desc}</p>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Order Summary */}
          <aside className="lg:col-span-5 bg-[#111113] border border-white/[0.1] p-7 space-y-6 lg:sticky lg:top-28">
            <h2 className="font-serif-luxury text-2xl text-[#F5F2EE] font-light border-b border-white/[0.08] pb-4">
              Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h2>

            <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.cartItemId} className="flex items-center gap-3.5 text-xs">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover border border-white/10 bg-[#0B0B0C] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-[#F5F2EE] truncate">{item.name}</p>
                    <p className="text-[11px] text-[#8E8880] truncate">
                      {item.finish} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="text-[#E8E2D9] shrink-0">
                    {formatEGP(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 pt-4 border-t border-white/[0.08] text-xs">
              <div className="flex justify-between text-[#B6AFA6]">
                <span>Subtotal</span>
                <span className="text-[#F5F2EE]">{formatEGP(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#B6AFA6]">
                <span>Shipping ({form.governorate})</span>
                <span className="text-[#F5F2EE]">
                  {shipping === 0 ? 'Complimentary' : formatEGP(shipping)}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-baseline justify-between">
              <span className="text-xs tracking-[0.2em] uppercase text-[#9A948C]">Total</span>
              <span className="font-serif-luxury text-3xl text-[#F5F2EE]">
                {formatEGP(total)}
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] py-4 px-6 text-[11px] tracking-[0.24em] uppercase font-medium transition-colors cursor-pointer"
            >
              Place Order · {formatEGP(total)}
            </button>

            <p className="text-[11px] text-[#8A857E] flex items-center justify-center gap-2 text-center">
              <ShieldCheck size={14} className="text-[#D9D2C8] shrink-0" />
              <span>Frontend demonstration checkout — no real card charge occurs.</span>
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}
