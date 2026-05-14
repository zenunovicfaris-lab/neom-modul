"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { MapPin, Phone, Mail, MessageCircle, CheckCircle } from "lucide-react";

const tipProjekta = [
  "Vanjska sauna",
  "Sauna s terasom",
  "Glamping kućica",
  "Drveni objekt po mjeri",
  "Nisam siguran, savjetujte me",
];

const brojOsoba = ["2", "3-4", "5-6", "6+", "Po mjeri"];

const budzet = [
  "Do 3.000 €",
  "3.000 – 5.000 €",
  "5.000 – 8.000 €",
  "Iznad 8.000 €",
  "Trebam savjet",
];

const inputClass =
  "w-full bg-white border border-[#e6e2dc] px-4 py-3 text-[14px] text-[#2c2a26] placeholder-[#c4b8a5] focus:outline-none focus:border-[#2c2a26] transition-colors duration-200 rounded-none";

const selectClass =
  "w-full bg-white border border-[#e6e2dc] px-4 py-3 text-[14px] text-[#2c2a26] focus:outline-none focus:border-[#2c2a26] transition-colors duration-200 appearance-none rounded-none cursor-pointer";

export function KontaktSection() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="bg-white section-padding">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-0 border border-[#e6e2dc]">
          {/* Left panel */}
          <div className="bg-[#f7f5f1] p-10 lg:p-14">
            <SectionLabel>Kontakt</SectionLabel>
            <FadeUp>
              <h2
                className="font-display font-light text-[#2c2a26] mb-6 leading-[1.1]"
                style={{ fontSize: "clamp(1.8rem, 3vw, 3rem)", letterSpacing: "-0.02em" }}
              >
                Pokrenite svoj projekt
              </h2>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="text-[15px] text-[#6b6b6b] leading-[1.8] mb-10">
                Svaka sauna počinje razgovorom. Javite nam se i pretvorit ćemo
                vašu viziju u stvarnost.
              </p>
            </FadeUp>

            {/* Contact info */}
            <FadeUp delay={0.2}>
              <div className="flex flex-col gap-5">
                <div className="flex items-start gap-4">
                  <MapPin size={16} className="text-[#8b7355] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] tracking-[0.15em] uppercase text-[#c4b8a5] mb-1">Lokacija</p>
                    <p className="text-[14px] text-[#2c2a26]">Jastrebarsko, Hrvatska</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={16} className="text-[#8b7355] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] tracking-[0.15em] uppercase text-[#c4b8a5] mb-1">Telefon</p>
                    <a href="tel:+385989212288" className="text-[14px] text-[#2c2a26] hover:text-[#8b7355] transition-colors">
                      +385 98 921 2288
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail size={16} className="text-[#8b7355] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] tracking-[0.15em] uppercase text-[#c4b8a5] mb-1">Email</p>
                    <a href="mailto:marko.rak84@gmail.com" className="text-[14px] text-[#2c2a26] hover:text-[#8b7355] transition-colors break-all">
                      marko.rak84@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MessageCircle size={16} className="text-[#8b7355] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-[11px] tracking-[0.15em] uppercase text-[#c4b8a5] mb-1">WhatsApp</p>
                    <a
                      href="https://wa.me/385989212288"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-[#2c2a26] hover:text-[#8b7355] transition-colors"
                    >
                      Dostupan · Pišite nam
                    </a>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right form */}
          <div className="p-10 lg:p-14">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center gap-5 py-10"
              >
                <CheckCircle size={40} className="text-[#8b7355]" strokeWidth={1.5} />
                <h3 className="font-display text-2xl font-light text-[#2c2a26]">
                  Hvala na upitu!
                </h3>
                <p className="text-[14px] text-[#6b6b6b] leading-[1.8] max-w-[320px]">
                  Javit ćemo vam se u roku od 24h. Za hitne upite zovite direktno na WhatsApp.
                </p>
                <a
                  href="https://wa.me/385989212288"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#2c2a26] text-white text-[13px] font-medium hover:bg-[#1a1a1a] transition-colors"
                >
                  Otvorite WhatsApp
                </a>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                {/* Row 1 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                      Ime i prezime *
                    </label>
                    <input required type="text" placeholder="Vaše ime" className={inputClass} />
                  </div>
                  <div>
                    <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                      Telefon *
                    </label>
                    <input required type="tel" placeholder="+385 ..." className={inputClass} />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                    Email *
                  </label>
                  <input required type="email" placeholder="vas@email.com" className={inputClass} />
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                      Tip projekta
                    </label>
                    <select className={selectClass}>
                      <option value="">Odaberite...</option>
                      {tipProjekta.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-4 top-[calc(50%+8px)] -translate-y-1/2 text-[#6b6b6b]">
                      ↓
                    </div>
                  </div>
                  <div className="relative">
                    <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                      Broj osoba
                    </label>
                    <select className={selectClass}>
                      <option value="">Odaberite...</option>
                      {brojOsoba.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-4 top-[calc(50%+8px)] -translate-y-1/2 text-[#6b6b6b]">
                      ↓
                    </div>
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                      Lokacija (grad/regija)
                    </label>
                    <input type="text" placeholder="npr. Zagreb, Istra..." className={inputClass} />
                  </div>
                  <div className="relative">
                    <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                      Okvirni budžet
                    </label>
                    <select className={selectClass}>
                      <option value="">Odaberite...</option>
                      {budzet.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute right-4 top-[calc(50%+8px)] -translate-y-1/2 text-[#6b6b6b]">
                      ↓
                    </div>
                  </div>
                </div>

                {/* File upload */}
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                    Slika ili skica prostora (opcionalno)
                  </label>
                  <label className="flex items-center gap-3 w-full border border-dashed border-[#e6e2dc] px-4 py-3 cursor-pointer hover:border-[#c4b8a5] transition-colors">
                    <span className="text-[13px] text-[#c4b8a5]">📎</span>
                    <span className="text-[13px] text-[#6b6b6b]">
                      {fileName || "Odaberi datoteku..."}
                    </span>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*,.pdf"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name || null)}
                    />
                  </label>
                </div>

                {/* Textarea */}
                <div>
                  <label className="block text-[11px] tracking-[0.15em] uppercase text-[#6b6b6b] mb-2">
                    Vaše ideje i želje
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Opišite što zamišljate: materijali, dimenzije, posebne zahtjeve..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-[#2c2a26] text-white py-4 text-[13px] font-medium tracking-[0.08em] uppercase hover:bg-[#1a1a1a] transition-colors duration-300"
                >
                  Pošaljite upit
                </button>

                <p className="text-[12px] text-[#c4b8a5] leading-[1.7] mt-1">
                  * Javit ćemo vam se u roku od 24h. Za hitne upite zovite direktno na WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
