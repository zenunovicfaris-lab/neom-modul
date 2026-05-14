"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { CountUp } from "@/components/ui/CountUp";

const stats = [
  { value: 100, suffix: "+", label: "Završenih projekata" },
  { value: 10, suffix: "+", label: "Modela po mjeri" },
  { value: 100, suffix: "%", label: "Ručna izrada" },
];

export function AboutSection() {
  return (
    <section id="o-nama" className="bg-white section-padding">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[45%_55%] gap-12 lg:gap-0 items-center">
          {/* Left column */}
          <div className="lg:pr-20">
            <SectionLabel>O nama</SectionLabel>

            <FadeUp delay={0.1}>
              <h2
                className="font-display font-light text-[#2c2a26] mb-8 leading-[1.1]"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3.2rem)", letterSpacing: "-0.02em" }}
              >
                Svaka sauna nastaje ručno, prema vašim željama.
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="text-[#6b6b6b] leading-[1.85] text-[15px] mb-10">
                NOEM modul d.o.o. izrađuje manje drvene objekte prilagođene željama
                kupaca. Vanjske saune kao i kućice za glamping ili robinzonski turizam
                samo su neki od proizvoda. Jedinstveni dizajn lako je uklopiti u bilo
                koje okruženje. Svaki projekt vodimo individualno, od prve ideje,
                preko izbora materijala, do završne izrade. Naša filozofija je
                jednostavna: kvaliteta koja traje, estetika koja se osjeti.
              </p>
            </FadeUp>

            {/* Stats */}
            <FadeUp delay={0.3}>
              <div className="border-t border-[#e6e2dc] pt-8">
                <div className="grid grid-cols-3 gap-6">
                  {stats.map((stat, i) => (
                    <div key={i}>
                      <div className="stat-number">
                        <CountUp end={stat.value} suffix={stat.suffix} />
                      </div>
                      <p className="text-[12px] text-[#6b6b6b] tracking-[0.08em] mt-1 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right column — image with charcoal frame */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              {/* Charcoal frame offset */}
              <div className="absolute -top-3 -left-3 w-full h-full border border-[#2c2a26] z-10 pointer-events-none" />
              <Image
                src="/images/ponude/enterijer.jpg"
                alt="Interijer NOEM saune, toplo borovo drvo, Harvia peć, panoramski pogled"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
