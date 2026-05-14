"use client";

import { motion } from "framer-motion";

const headline = "Saune koje pričaju svoju priču.";
const words = headline.split(" ");

const marqueeText = "NOEM MODUL · RUČNA IZRADA · VANJSKE SAUNE PO MJERI · JASTREBARSKO · HRVATSKA · ";

export function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        preload="auto"
      >
        <source src="/hero video/hero.mp4" type="video/mp4" />
      </video>

      {/* Warm gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.12) 0%, rgba(15,12,8,0.52) 60%, rgba(15,12,8,0.68) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between px-6 lg:px-16 xl:px-24">
        {/* Top-left label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="pt-[100px] text-[11px] tracking-[0.3em] uppercase text-white/60 font-medium"
        >
          Jastrebarsko · Hrvatska
        </motion.p>

        {/* Center content */}
        <div className="flex flex-col items-start max-w-[760px]">
          {/* Word-by-word headline */}
          <h1 className="font-display font-light text-white mb-6" style={{ fontSize: "clamp(2.6rem, 5.5vw, 5rem)", lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            {words.map((word, i) => (
              <motion.span
                key={i}
                className="inline-block mr-[0.25em]"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.9,
                  delay: 0.6 + i * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-white/75 text-[15px] lg:text-[17px] leading-[1.7] mb-10 max-w-[500px] font-body"
          >
            Ručno izrađene vanjske saune po mjeri, jedinstvene kao prostor u
            kojem se nalaze. Od ideje do zadnjeg detalja, sve radimo za vas.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#modeli"
              onClick={(e) => { e.preventDefault(); document.querySelector("#modeli")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-7 py-3.5 bg-white text-[#2c2a26] rounded-full text-[13px] font-medium tracking-[0.06em] hover:bg-[#f7f5f1] transition-colors"
            >
              Pogledajte modele
            </a>
            <a
              href="#o-nama"
              onClick={(e) => { e.preventDefault(); document.querySelector("#o-nama")?.scrollIntoView({ behavior: "smooth" }); }}
              className="px-7 py-3.5 border border-white/50 text-white rounded-full text-[13px] font-medium tracking-[0.06em] hover:bg-white/10 transition-colors"
            >
              Saznajte više
            </a>
          </motion.div>
        </div>

        {/* Bottom marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="overflow-hidden pb-8 border-t border-white/15 pt-4"
        >
          <div className="flex animate-marquee whitespace-nowrap">
            {[...Array(4)].map((_, i) => (
              <span
                key={i}
                className="text-[11px] tracking-[0.3em] uppercase text-white/50 font-medium shrink-0"
              >
                {marqueeText}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
