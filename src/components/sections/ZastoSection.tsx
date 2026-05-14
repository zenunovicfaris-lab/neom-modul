"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { Hand, Ruler, TreePine, Sparkles } from "lucide-react";

const pillars = [
  {
    icon: Hand,
    title: "Ručna izrada",
    desc: "Svaki komad rađen je rukom, s pažnjom u svakom detalju.",
  },
  {
    icon: Ruler,
    title: "Po mjeri",
    desc: "Dimenzije, materijali, dizajn, sve prilagođeno vama.",
  },
  {
    icon: TreePine,
    title: "Vrhunski materijali",
    desc: "Kvalitetno drvo i izolacija za sigurnost i dugotrajnost.",
  },
  {
    icon: Sparkles,
    title: "Jedinstveni dizajn",
    desc: "Lako se uklapa u bilo koje okruženje, moderno ili klasično.",
  },
];

export function ZastoSection() {
  return (
    <section id="zasto" className="bg-white section-padding">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 text-center max-w-[560px] mx-auto">
          <SectionLabel className="text-center">Zašto baš mi</SectionLabel>
          <FadeUp>
            <h2
              className="font-display font-light text-[#2c2a26] leading-[1.1]"
              style={{ fontSize: "clamp(1.8rem, 3vw, 2.8rem)", letterSpacing: "-0.02em" }}
            >
              Razlika koja se osjeti u svakom detalju.
            </h2>
          </FadeUp>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 divide-x-0 sm:divide-x divide-[#e6e2dc]">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="px-0 lg:px-10 first:pl-0 last:pr-0 py-8 sm:py-0"
              >
                <Icon
                  size={22}
                  className="text-[#8b7355] mb-5"
                  strokeWidth={1.5}
                />
                <h3 className="font-display text-[1.35rem] font-medium text-[#2c2a26] mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[14px] text-[#6b6b6b] leading-[1.75]">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
