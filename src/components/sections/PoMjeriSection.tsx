"use client";

import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Razgovor",
    desc: "Slušamo vaše želje i potrebe.",
  },
  {
    number: "02",
    title: "Skica i dizajn",
    desc: "Predlažemo dizajn po mjeri prostora.",
  },
  {
    number: "03",
    title: "Ručna izrada",
    desc: "Svaki detalj rađen rukom u našoj radioni.",
  },
  {
    number: "04",
    title: "Isporuka i montaža",
    desc: "Dovozimo i postavljamo na lokaciji.",
  },
];

function ProcessLine() {
  const ref = useRef<SVGSVGElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <svg
      ref={ref}
      className="hidden lg:block absolute top-[2.8rem] left-[8%] w-[84%] h-[1px] overflow-visible"
      viewBox="0 0 100 1"
      preserveAspectRatio="none"
    >
      <motion.line
        x1="0"
        y1="0.5"
        x2="100"
        y2="0.5"
        stroke="#e6e2dc"
        strokeWidth="0.3"
        initial={{ pathLength: 0 }}
        animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 1.4, delay: 0.4, ease: "easeInOut" }}
        vectorEffect="non-scaling-stroke"
        style={{ strokeWidth: 1 }}
      />
    </svg>
  );
}

export function PoMjeriSection() {
  return (
    <section id="po-mjeri" className="bg-white section-padding">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-16 max-w-[640px] mx-auto">
          <SectionLabel className="text-center">Po mjeri</SectionLabel>
          <FadeUp>
            <h2
              className="font-display font-light text-[#2c2a26] mb-6 leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3.2rem)", letterSpacing: "-0.02em" }}
            >
              Vaša sauna. Vaše dimenzije. Vaša priča.
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-[15px] text-[#6b6b6b] leading-[1.8]">
              Svaki projekt počinje razgovorom. Od prve skice do gotovog objekta,
              sve radimo s vama.
            </p>
          </FadeUp>
        </div>

        {/* Full-width hero image */}
        <FadeUp delay={0.15}>
          <div className="relative w-full overflow-hidden mb-20 lg:mb-28" style={{ aspectRatio: "16/8" }}>
            <Image
              src="/images/model saune sa skicom/sauna i skica.jpg"
              alt="NOEM sauna s tehničkim tlocrtom, izrada po mjeri"
              fill
              className="object-cover object-center"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a1a]/20 to-transparent" />
          </div>
        </FadeUp>

        {/* 4-step process */}
        <div className="relative">
          <ProcessLine />
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.8,
                  delay: 0.5 + i * 0.15,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pt-0 lg:pt-0"
              >
                {/* Giant faded number */}
                <div className="step-number leading-none mb-2 select-none">
                  {step.number}
                </div>

                {/* Step content */}
                <div className="border-t border-[#e6e2dc] pt-5">
                  <h3 className="font-display text-[1.4rem] font-medium text-[#2c2a26] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[14px] text-[#6b6b6b] leading-[1.7]">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <FadeUp delay={0.3}>
          <div className="text-center mt-16">
            <a
              href="#kontakt"
              onClick={(e) => { e.preventDefault(); document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2 px-8 py-4 border border-[#2c2a26] text-[#2c2a26] rounded-full text-[13px] font-medium tracking-[0.06em] hover:bg-[#2c2a26] hover:text-white transition-all duration-300 group"
            >
              Pokrenite svoj projekt
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
