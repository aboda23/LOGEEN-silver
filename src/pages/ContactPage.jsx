import React, { useState } from 'react';
import { MessageCircle, Instagram, Mail, MapPin, Clock, Check, ArrowRight } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: 'Custom Order Inquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0C] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="border-b border-white/[0.08] pb-10">
          <p className="text-[10px] tracking-[0.34em] uppercase text-[#9A948C]">
            Client Concierge
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-5xl md:text-6xl font-light text-[#F5F2EE] mt-2">
            Contact LOGEEN SILVER
          </h1>
          <p className="text-xs sm:text-sm text-[#9A948C] mt-3 max-w-xl font-light leading-relaxed">
            Questions about custom Arabic or English calligraphy, brand logo necklaces, sizing, or
            Egypt-wide delivery? Our Cairo concierge responds promptly.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Concierge Channels */}
          <div className="lg:col-span-5 space-y-6">
            <a
              href="https://wa.me/201000000000"
              target="_blank"
              rel="noreferrer"
              className="group block p-6 bg-[#111113] border border-white/[0.1] hover:border-white/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#E8E2D9]">
                    <MessageCircle size={17} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.24em] uppercase text-[#9A948C]">
                      Fastest Response
                    </p>
                    <p className="text-sm text-[#F5F2EE] font-medium mt-0.5">
                      WhatsApp Concierge
                    </p>
                  </div>
                </div>
                <ArrowRight
                  size={15}
                  className="text-[#8E8880] group-hover:text-white group-hover:translate-x-1 transition-all"
                />
              </div>
              <p className="text-xs text-[#9A948C] mt-3 font-light">
                +20 100 000 0000 · Send your logo or calligraphy reference directly.
              </p>
            </a>

            <div className="p-6 bg-[#111113] border border-white/[0.08] space-y-5 text-xs">
              <div className="flex items-start gap-3.5">
                <Mail size={16} className="text-[#D9D2C8] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#8A857E]">Email</p>
                  <p className="text-[#F5F2EE] mt-0.5">concierge@logeensilver.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <MapPin size={16} className="text-[#D9D2C8] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#8A857E]">Atelier</p>
                  <p className="text-[#F5F2EE] mt-0.5">Zamalek & New Cairo, Egypt</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock size={16} className="text-[#D9D2C8] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#8A857E]">
                    Concierge Hours
                  </p>
                  <p className="text-[#F5F2EE] mt-0.5">Daily, 10:00 AM – 10:00 PM EET</p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <p className="text-[10px] tracking-[0.26em] uppercase text-[#8A857E] mb-3">
                Follow the Maison
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/12 hover:border-white text-xs text-[#DCD6CE] hover:text-white transition-colors"
                >
                  <Instagram size={14} />
                  <span>@logeensilver</span>
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/12 hover:border-white text-xs text-[#DCD6CE] hover:text-white transition-colors"
                >
                  <span>TikTok</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7 bg-[#111113] border border-white/[0.08] p-7 sm:p-10">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#F5F2EE] text-[#0B0B0C] mx-auto flex items-center justify-center">
                  <Check size={22} />
                </div>
                <h2 className="font-serif-luxury text-3xl text-[#F5F2EE]">Message Received</h2>
                <p className="text-xs sm:text-sm text-[#A6A098] max-w-md mx-auto font-light">
                  Thank you, {form.name}. Our concierge team has received your inquiry and will
                  reply to {form.email} shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: '', email: '', phone: '', subject: 'Custom Order Inquiry', message: '' });
                  }}
                  className="mt-4 border border-white/25 hover:border-white px-6 py-2.5 text-[11px] tracking-[0.2em] uppercase text-[#F5F2EE] cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-serif-luxury text-3xl text-[#F5F2EE] font-light mb-2">
                  Send Us a Note
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white placeholder-[#6B6660] focus:outline-none focus:border-white/45"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white placeholder-[#6B6660] focus:outline-none focus:border-white/45"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+20 1X XXXX XXXX"
                      className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white placeholder-[#6B6660] focus:outline-none focus:border-white/45"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                      Topic
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white focus:outline-none focus:border-white/45"
                    >
                      <option>Custom Order Inquiry</option>
                      <option>Custom Brand / Corporate Gifting</option>
                      <option>Order Status & Egypt Delivery</option>
                      <option>Silver Care & Sizing</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.22em] uppercase text-[#9A948C] mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about the piece you envision..."
                    className="w-full bg-[#0B0B0C] border border-white/12 px-4 py-3 text-xs text-white placeholder-[#6B6660] focus:outline-none focus:border-white/45 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#F5F2EE] hover:bg-white text-[#0B0B0C] px-9 py-3.5 text-[11px] tracking-[0.22em] uppercase font-medium transition-colors cursor-pointer"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
