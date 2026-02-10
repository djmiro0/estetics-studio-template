"use client";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Check,
  Instagram,
  MapPin,
  Phone,
  Menu,
  X,
  Star
} from 'lucide-react';

// --- DICTIONARY ---
const dicts = {
  de: {
    nav: ["Home", "Leistungen", "Über Uns", "Kontakt"],
    hero: { h1: "Ihr Lächeln, Unsere Kunst", p: "Exklusive Zahnheilkunde und Ästhetik. Wir kombinieren modernste Technik mit höchstem Komfort.", cta: "Termin Anfragen" },
    services: {
      title: "Unsere Fachbereiche",
      list: [
        { t: "Ästhetik", d: "Veneers und Bleaching für ein perfektes Lächeln." },
        { t: "Implantologie", d: "High-End Zahnersatz mit lebenslanger Garantie." },
        { t: "Prophylaxe", d: "Sanfte Reinigung für Ihre langfristige Gesundheit." }
      ]
    },
    contact: { title: "Online Buchung", name: "Name", btn: "Jetzt Anfragen" }
  },
  en: {
    nav: ["Home", "Services", "About", "Contact"],
    hero: { h1: "Your Smile, Our Art", p: "Exclusive dentistry and aesthetics. We combine state-of-the-art technology with ultimate comfort.", cta: "Request Appointment" },
    services: {
      title: "Our Expertise",
      list: [
        { t: "Aesthetics", d: "Veneers and bleaching for a perfect, natural smile." },
        { t: "Implantology", d: "High-end dental implants with a lifetime guarantee." },
        { t: "Prophylaxis", d: "Gentle cleaning for your long-term dental health." }
      ]
    },
    contact: { title: "Online Booking", name: "Name", btn: "Request Now" }
  }
};

export default function MedicalOnePager({ params }: { params: { lang: string } }) {
  const lang = params.lang === 'en' ? 'en' : 'de';
  const d = dicts[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
      <div className="bg-white text-slate-900 selection:bg-slate-200 overflow-x-hidden font-serif">

        {/* --- RESPONSIVE NAVBAR --- */}
        <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-lg border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 md:h-24 flex items-center justify-between">
            <div className="text-lg md:text-2xl font-light tracking-[0.2em] uppercase text-slate-800 shrink-0">
              AESTHETICS<span className="font-bold">CLINIC</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex gap-8 font-medium uppercase text-[10px] tracking-[0.2em] text-slate-500">
              {d.nav.map((item) => (
                  <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-slate-900 transition">{item}</a>
              ))}
            </div>

            {/* Desktop CTA & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button className="hidden sm:block bg-slate-900 text-white px-5 py-3 text-[10px] uppercase tracking-widest hover:bg-slate-700 transition">
                {d.hero.cta}
              </button>
              <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
                >
                  <div className="flex flex-col p-6 gap-6 uppercase text-[12px] tracking-widest font-medium text-slate-600">
                    {d.nav.map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMenuOpen(false)}>{item}</a>
                    ))}
                    <button className="bg-slate-900 text-white w-full py-4 text-[10px] tracking-[0.3em] uppercase">
                      {d.hero.cta}
                    </button>
                  </div>
                </motion.div>
            )}
          </AnimatePresence>
        </nav>

        {/* --- LUXURY HERO --- */}
        <section className="relative min-h-screen flex items-center justify-center pt-20">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-5" />
          <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 text-center px-6 max-w-4xl"
          >
            <span className="uppercase tracking-[0.3em] md:tracking-[0.5em] text-[10px] md:text-sm text-slate-400 mb-6 block">Premium Medical Care</span>
            <h1 className="text-4xl md:text-7xl font-light leading-tight mb-8">
              {d.hero.h1}
            </h1>
            <p className="text-slate-500 text-base md:text-xl mb-12 max-w-xl mx-auto font-sans">
              {d.hero.p}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-slate-900 text-white px-8 py-4 rounded-full text-[11px] md:text-xs uppercase tracking-widest hover:shadow-xl transition-all">
                {d.hero.cta}
              </button>
              <button className="border border-slate-200 px-8 py-4 rounded-full text-[11px] md:text-xs uppercase tracking-widest hover:bg-slate-50">
                Portfolio
              </button>
            </div>
          </motion.div>
        </section>

        {/* --- SERVICES --- */}
        <section id="leistungen" className="py-20 md:py-32 px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl md:text-5xl font-light italic text-center mb-16 md:mb-24">{d.services.title}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 md:gap-16">
              {d.services.list.map((service: any, i: number) => (
                  <div key={i} className="text-center">
                    <div className="mb-6 flex justify-center text-slate-400">
                      {i === 0 ? <Sparkles size={40} strokeWidth={1}/> : i === 1 ? <ShieldCheck size={40} strokeWidth={1}/> : <Stethoscope size={40} strokeWidth={1}/>}
                    </div>
                    <h3 className="text-lg font-medium mb-3 uppercase tracking-wider">{service.t}</h3>
                    <p className="text-slate-500 font-sans text-sm md:text-base leading-relaxed">{service.d}</p>
                  </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- EXPERIENCE SECTION --- */}
        <section className="py-20 md:py-32 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="relative aspect-[4/5] bg-slate-100 rounded-2xl overflow-hidden shadow-xl order-2 md:order-1">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-200 to-transparent" />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-3xl md:text-4xl font-light mb-8 leading-tight">Expertise trifft auf Ästhetik.</h2>
              <div className="space-y-4 md:space-y-6 text-slate-500 font-sans text-sm md:text-base">
                <p className="flex items-start gap-4"><Check className="text-slate-900 shrink-0" size={18}/> 15+ Jahre Erfahrung.</p>
                <p className="flex items-start gap-4"><Check className="text-slate-900 shrink-0" size={18}/> Zertifizierte Spezialisten.</p>
                <p className="flex items-start gap-4"><Check className="text-slate-900 shrink-0" size={18}/> High-Tech Dental Labor.</p>
              </div>
              <div className="mt-10 p-6 md:p-8 bg-slate-50 rounded-2xl">
                <div className="flex gap-1 text-yellow-500 mb-4"><Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /></div>
                <p className="italic text-slate-600 text-sm md:text-base leading-relaxed">"Die beste Klinik in der Stadt. Das Ergebnis hat mein Leben verändert."</p>
                <div className="mt-4 font-bold text-[10px] uppercase tracking-widest text-slate-400">- Elena K.</div>
              </div>
            </div>
          </div>
        </section>

        {/* --- CONTACT --- */}
        <section id="kontakt" className="py-20 md:py-32 px-6 bg-slate-900 text-white text-center">
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl md:text-4xl font-light mb-12 uppercase tracking-[0.2em]">{d.contact.title}</h2>
            <form className="space-y-4">
              <input type="text" placeholder={d.contact.name} className="w-full p-5 bg-transparent border-b border-white/20 focus:border-white outline-none transition text-[10px] tracking-widest uppercase" />
              <input type="email" placeholder="EMAIL" className="w-full p-5 bg-transparent border-b border-white/20 focus:border-white outline-none transition text-[10px] tracking-widest uppercase" />
              <button className="w-full mt-8 py-5 bg-white text-slate-900 font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-slate-200 transition">
                {d.contact.btn}
              </button>
            </form>
          </div>
        </section>

        {/* --- FOOTER --- */}
        <footer className="py-16 px-6 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="text-lg font-light tracking-[0.2em] uppercase">AESTHETICS<span className="font-bold">CLINIC</span></div>
            <div className="text-slate-400 font-sans text-[11px] md:text-xs text-center space-y-2 uppercase tracking-wider">
              <p>Kurfürstendamm 21, Berlin</p>
              <p>+49 30 987 654 32</p>
            </div>
            <p className="text-slate-300 text-[10px] uppercase tracking-widest">© 2026 Aesthetics Clinic. Berlin</p>
          </div>
        </footer>

      </div>
  );
}