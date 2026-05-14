"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { ArrowRight } from "lucide-react";

const models = [
  {
    id: "01",
    name: "Vanjska sauna za 4 osobe",
    price: "od 4.300 €",
    description:
      "Kompaktna vanjska sauna idealna za četveročlanu obitelj. Moderan dizajn, kvalitetna izolacija i topli drveni interijer.",
    image: "/images/modeli cijenama na slikama/sauna za 4 osobe 4300e.jpg",
    imageAlt: "Vanjska sauna za 4 osobe, 4.300 €",
  },
  {
    id: "02",
    name: "Vanjska sauna za 4 osobe, premium serija",
    price: "od 5.200 €",
    description:
      "Naprednija verzija s većim staklenim površinama i premium završnom obradom. Spoj minimalizma i luksuza.",
    image: "/images/modeli cijenama na slikama/vanjska sauna za 4 osobe 5200e.jpg",
    imageAlt: "Vanjska sauna za 4 osobe premium, 5.200 €",
  },
  {
    id: "03",
    name: "Sauna s natkrivenom terasom",
    price: "od 8.900 €",
    description:
      "Finska sauna s natkrivenom terasom, savršeno mjesto za opuštanje. Velika staklena stijena, prostrana terasa, idealno za dvorište, vikendicu ili apartman za najam.",
    image: "/images/modeli cijenama na slikama/sauna sa natkrivenom terasom 8900e.jpg",
    imageAlt: "Sauna s natkrivenom terasom i jacuzzijem, 8.900 €",
  },
  {
    id: "04",
    name: "Crna serija",
    price: "od 2.800 €",
    description:
      "Minimalistički dizajn s crnom vanjskom oblogom i toplim drvenim interijerom. Ručna izrada, savršena ravnoteža odlika stilom i snagom.",
    image: "/images/modeli cijenama na slikama/vanjska sauna za 4 osobe 4300e.jpg",
    imageAlt: "Crna serija vanjske saune, od 2.800 €",
  },
];

function ModelCard({ model, index }: { model: typeof models[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white flex flex-col"
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
        <Image
          src={model.image}
          alt={model.imageAlt}
          fill
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        />
        {/* Model number badge */}
        <div className="absolute top-4 left-4 w-8 h-8 bg-white/90 flex items-center justify-center">
          <span className="font-display text-[11px] font-medium text-[#2c2a26] tracking-[0.1em]">
            {model.id}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="pt-6 pb-2 flex flex-col flex-1 border-t border-[#e6e2dc]">
        <h3
          className="font-display font-light text-[#2c2a26] mb-3 leading-tight"
          style={{ fontSize: "clamp(1.25rem, 2vw, 1.5rem)" }}
        >
          {model.name}
        </h3>
        <p className="text-[14px] text-[#6b6b6b] leading-[1.75] mb-5 flex-1">
          {model.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#e6e2dc]">
          <span
            className="font-display font-medium text-[#2c2a26]"
            style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.6rem)" }}
          >
            {model.price}
          </span>
          <a
            href="#kontakt"
            onClick={(e) => { e.preventDefault(); document.querySelector("#kontakt")?.scrollIntoView({ behavior: "smooth" }); }}
            className="flex items-center gap-1.5 text-[13px] text-[#8b7355] font-medium hover:gap-2.5 transition-all duration-300"
          >
            Saznaj više <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export function ModeliSection() {
  return (
    <section id="modeli" className="bg-[#f7f5f1] section-padding">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <SectionLabel>Modeli</SectionLabel>
          <FadeUp>
            <h2
              className="font-display font-light text-[#2c2a26] mb-4 leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3.2rem)", letterSpacing: "-0.02em" }}
            >
              Izložbeni modeli: početne cijene
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-[15px] text-[#6b6b6b] max-w-[520px] leading-relaxed">
              Svaka sauna se izrađuje prema vašim željama i mjerama, prikazani
              modeli su polazišna točka, ne ograničenje.

            </p>
          </FadeUp>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {models.map((model, i) => (
            <ModelCard key={model.id} model={model} index={i} />
          ))}
        </div>

        {/* Pricing note */}
        <FadeUp delay={0.2}>
          <div className="mt-12 pt-8 border-t border-[#e6e2dc]">
            <p className="text-[13px] text-[#6b6b6b] leading-[1.8] max-w-[680px]">
              * Cijene su za izložbene modele. Svaka sauna se izrađuje po vašim
              mjerama i specifikacijama; cijena ovisi o finalnoj konfiguraciji.
              Kontaktirajte nas za besplatnu konzultaciju i individualnu ponudu.
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
