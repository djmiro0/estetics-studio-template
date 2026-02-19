"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Plus, Instagram, Facebook, Mail, MapPin, Sparkle, Waves } from 'lucide-react';

const dicts = {
  de: {
    nav: ["Home", "About", "Services", "Kontakt"],
    hero: { h1: "Ästhetik trifft Präzision.", p: "Wir gestalten nicht nur Zähne. Wir kreieren Selbstbewusstsein durch modernste Architektur des Lächelns.", cta: "Termin buchen" },
    services: {
      title: "Unsere Expertise",
      list: [
        { t: "Smile Design", d: "Digitale Transformation Ihres Lächelns.", tag: "Aesthetics" },
        { t: "Implantologie", d: "Festsitzende Perfektion aus Titan & Keramik.", tag: "Surgery" },
        { t: "Prophylaxe", d: "Wellness-Behandlung für Ihre Zahngesundheit.", tag: "Care" }
      ]
    }
  },
  en: {
    nav: ["Home", "About", "Services", "Kontakt"],
    hero: { h1: "Artistry in Precision.", p: "We don't just fix teeth. We create confidence through the modern architecture of the smile.", cta: "Book Session" },
    services: {
      title: "Our Expertise",
      list: [
        { t: "Smile Design", d: "Digital transformation of your smile.", tag: "Aesthetics" },
        { t: "Implantology", d: "Fixed perfection in titanium & ceramic.", tag: "Surgery" },
        { t: "Prophylaxis", d: "Wellness treatment for your dental health.", tag: "Care" }
      ]
    }
  }
};

export default function DentalLuxe({ params }: { params: { lang: string } }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const d = dicts[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
      <div className="bg-[#0D1117] text-[#E2E8F0] font-sans selection:bg-[#C5A358]/30 overflow-x-hidden">

        {/* --- FLOATING ACCENTS (Interesantni elementi) --- */}
        <div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#C5A358]/10 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="fixed bottom-[10%] left-[-5%] w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none z-0" />

        {/* --- DYNAMIC NAV --- */}
        <nav className="fixed w-full z-[100] px-6 py-8">
          <div className="max-w-7xl mx-auto flex items-center justify-between bg-white/5 backdrop-blur-xl border border-white/10 p-4 md:px-10 rounded-full">
            <div className="text-xl font-black tracking-tighter text-white flex items-center gap-2">
              <div className="w-8 h-8 bg-[#C5A358] rounded-lg flex items-center justify-center">
                <Sparkle size={18} className="text-[#0D1117]" />
              </div>
              DENTAL STUDIO
            </div>

            <div className="hidden md:flex gap-10 items-center">
              {d.nav.map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="text-[11px] font-bold uppercase tracking-[0.2em] hover:text-[#C5A358] transition-colors">
                    {item}
                  </a>
              ))}
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 hover:bg-white/10 rounded-full transition-all">
              <Plus size={24} className={`${isMenuOpen ? 'rotate-45' : 'rotate-0'} transition-transform duration-500`} />
            </button>
          </div>
        </nav>

        {/* --- HERO: NOT MONOTONE --- */}
        <section id="home" className="relative min-h-screen flex items-center px-6 pt-20">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C5A358]/10 border border-[#C5A358]/20 text-[#C5A358] text-[10px] font-bold uppercase tracking-widest mb-8">
                <Waves size={14} /> New Standards in Dentistry
              </div>
              <h1 className="text-6xl md:text-[6rem] font-medium leading-[0.9] text-white tracking-tighter mb-8">
                {d.hero.h1}
              </h1>
              <p className="text-slate-400 text-lg md:text-xl max-w-lg mb-12 font-light leading-relaxed">
                {d.hero.p}
              </p>
              <div className="flex flex-wrap gap-6">
                <button className="px-10 py-5 bg-[#C5A358] text-[#0D1117] font-black uppercase text-[10px] tracking-widest rounded-full hover:shadow-[0_0_30px_rgba(197,163,88,0.4)] transition-all">
                  {d.hero.cta}
                </button>
                <button className="px-10 py-5 border border-white/10 rounded-full font-bold uppercase text-[10px] tracking-widest hover:bg-white/5">
                  Portfolio
                </button>
              </div>
            </motion.div>

            <div className="relative">
              {/* Dynamic Image Mask */}
              <div className="relative aspect-[4/5] rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl skew-y-3">
                <img
                    src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80"
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                    alt="Dental Art"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-transparent" />
              </div>
              {/* Floating UI Elements */}

            </div>
          </div>
        </section>

        {/* --- SERVICES: GLASS CARDS --- */}
        <section id="services" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20">
              <h2 className="text-5xl font-medium text-white">{d.services.title}</h2>
              <div className="text-[#C5A358] font-mono text-sm tracking-widest uppercase">/ Selected Treatments</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {d.services.list.map((s, i) => (
                  <div key={i} className="group relative p-10 bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden hover:bg-white/[0.08] transition-all">
                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-100 group-hover:text-[#C5A358] transition-all">
                      <Plus size={40} strokeWidth={1} />
                    </div>
                    <span className="text-[9px] font-bold text-[#C5A358] border border-[#C5A358]/30 px-3 py-1 rounded-full uppercase mb-10 inline-block tracking-widest">
                            {s.tag}
                        </span>
                    <h3 className="text-3xl font-light text-white mb-6 leading-tight">{s.t}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-10 font-light">
                      {s.d}
                    </p>
                    <div className="flex items-center gap-4 text-white text-[10px] font-bold uppercase tracking-tighter">
                      Details <ArrowUpRight size={16} />
                    </div>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- ABOUT: ASYMMETRIC --- */}
        <section id="about" className="py-32 bg-[#12171F]">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="w-full h-[500px] bg-stone-900 rounded-[5rem] overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80"
                    className="w-full h-full object-cover opacity-50"
                    alt="About Us"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-[#C5A358] rounded-full flex items-center justify-center text-[#0D1117] font-black text-xs uppercase tracking-widest text-center p-4 -rotate-12">
                15+ Years Mastery
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-4xl md:text-6xl font-medium text-white mb-10 leading-tight">Expertise trifft auf Ästhetik.</h2>
              <div className="space-y-6 mb-12">
                {["Zertifizierte Spezialisten", "High-Tech Dental Labor", "Minimalinvasive Methoden"].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group cursor-default">
                      <div className="w-2 h-2 rounded-full bg-[#C5A358] group-hover:scale-150 transition-transform" />
                      <p className="text-xl font-light text-slate-300">{item}</p>
                    </div>
                ))}
              </div>
              <p className="text-slate-400 font-light leading-relaxed mb-12 italic">
                "Unser Ziel ist es, dass Sie die Praxis mit einem Lächeln verlassen, das Ihre Persönlichkeit unterstreicht."
              </p>
            </div>
          </div>
        </section>

        {/* --- KONTAKT: BOLD & CLEAN --- */}
        <section id="kontakt" className="py-40 px-6">
          <div className="max-w-5xl mx-auto bg-[#C5A358] rounded-[4rem] p-10 md:p-24 text-[#0D1117] relative overflow-hidden">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
              <div>
                <h2 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tighter mb-10 italic">
                  Start Your <br/> Journey
                </h2>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <MapPin size={20} /> <span className="text-xs font-bold uppercase tracking-widest">Berlin, Kurfürstendamm 21</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail size={20} /> <span className="text-xs font-bold uppercase tracking-widest">hello@dentalstudio.de</span>
                  </div>
                </div>
              </div>
              <form className="space-y-6">
                <input type="text" placeholder="FULL NAME" className="w-full bg-white/10 border-b-2 border-[#0D1117]/20 focus:border-[#0D1117] outline-none py-4 text-sm font-bold placeholder:text-[#0D1117]/40 uppercase tracking-widest transition-all" />
                <input type="email" placeholder="EMAIL ADDRESS" className="w-full bg-white/10 border-b-2 border-[#0D1117]/20 focus:border-[#0D1117] outline-none py-4 text-sm font-bold placeholder:text-[#0D1117]/40 uppercase tracking-widest transition-all" />
                <button className="w-full py-6 bg-[#0D1117] text-white rounded-2xl font-black uppercase text-xs tracking-[0.3em] hover:scale-[1.02] transition-all">
                  Anfrage senden
                </button>
              </form>
            </div>
            {/* Abstract Background Decoration */}
            <Plus size={300} strokeWidth={1} className="absolute -bottom-20 -right-20 opacity-10 rotate-12" />
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="py-20 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-xl font-black tracking-tighter text-white">DENTAL STUDIO</div>
            <div className="flex gap-8">
              <Instagram size={20} className="hover:text-[#C5A358] transition-colors cursor-pointer" />
              <Facebook size={20} className="hover:text-[#C5A358] transition-colors cursor-pointer" />
            </div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500">© 2026 Crafted for Excellence</p>
          </div>
        </footer>

      </div>
  );
}