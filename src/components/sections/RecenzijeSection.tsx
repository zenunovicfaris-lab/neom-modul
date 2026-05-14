"use client";

import { useEffect, useRef, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/ui/FadeUp";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

const reviews = [
  {
    name: "Marko Belušić",
    city: "Zagreb",
    text: "Naručio sam saunu po mjeri za vikendicu u Lici. Od prve konzultacije do montaže, sve profesionalno. Detalji su nevjerojatni, drvo prelijepo, a kvaliteta premium. Preporučujem svima koji žele nešto jedinstveno.",
  },
  {
    name: "Ivana Kovač",
    city: "Split",
    text: "Tražili smo modernu crnu saunu za apartman za najam. NOEM modul je predložio dizajn koji se savršeno uklopio u prostor. Gosti su oduševljeni. Hvala!",
  },
  {
    name: "Stjepan Horvat",
    city: "Samobor",
    text: "Rad je jako kvalitetan, a komunikacija s vlasnikom odlična. Saunu su izradili točno prema našim željama, uključujući sitnice koje druge firme ne bi prihvatile. Top!",
  },
  {
    name: "Marina Tomić",
    city: "Rijeka",
    text: "Imali smo specifične dimenzije zbog terase i nisu nam mogli ponuditi rješenje nigdje drugdje. NOEM modul je sve riješio elegantno i kvalitetno. Sauna je sada središte naše terase.",
  },
  {
    name: "Dario Vuković",
    city: "Karlovac",
    text: "Ručna izrada se vidi u svakom detalju. Drvo je toplog tona, sve odlično spojeno, miris kao u pravoj finskoj sauni. Vrijedi svake kune.",
  },
  {
    name: "Petra Matijević",
    city: "Varaždin",
    text: "Profesionalni, brzi, fer. Saunu su isporučili u dogovorenom roku, montaža trajala pola dana. Šest mjeseci kasnije, bez ijednog problema.",
  },
];

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div className="bg-white p-7 lg:p-8 min-w-0 flex flex-col h-full select-none mx-3">
      {/* Quote mark */}
      <div
        className="font-display text-[#8b7355] leading-none mb-4 select-none"
        style={{ fontSize: "4rem", lineHeight: 0.8, fontWeight: 300 }}
        aria-hidden="true"
      >
        "
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={13} fill="#2c2a26" color="#2c2a26" />
        ))}
      </div>

      {/* Review text */}
      <p className="text-[14px] lg:text-[15px] text-[#2c2a26] leading-[1.8] flex-1 mb-6">
        {review.text}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-[#e6e2dc]">
        <div>
          <p className="font-medium text-[14px] text-[#2c2a26]">{review.name}</p>
          <p className="text-[12px] text-[#6b6b6b] mt-0.5">{review.city}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <GoogleG />
          <span className="text-[11px] text-[#6b6b6b] tracking-[0.05em]">Google</span>
        </div>
      </div>
    </div>
  );
}

export function RecenzijeSection() {
  const autoplay = useRef(
    Autoplay({ delay: 4500, stopOnInteraction: false, stopOnMouseEnter: true })
  );
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [autoplay.current]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section id="recenzije" className="bg-[#f7f5f1] section-padding overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <SectionLabel>Recenzije</SectionLabel>
            <FadeUp>
              <h2
                className="font-display font-light text-[#2c2a26] leading-[1.1]"
                style={{ fontSize: "clamp(2rem, 3.5vw, 3.2rem)", letterSpacing: "-0.02em" }}
              >
                Što kažu naši kupci
              </h2>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="text-[14px] text-[#6b6b6b] mt-3">
                Sve recenzije s Google platforme.
              </p>
            </FadeUp>
          </div>

          {/* Nav arrows */}
          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              className="w-10 h-10 border border-[#e6e2dc] bg-white flex items-center justify-center text-[#6b6b6b] hover:text-[#2c2a26] hover:border-[#2c2a26] transition-colors rounded-full"
              aria-label="Prethodna"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              className="w-10 h-10 border border-[#e6e2dc] bg-white flex items-center justify-center text-[#6b6b6b] hover:text-[#2c2a26] hover:border-[#2c2a26] transition-colors rounded-full"
              aria-label="Sljedeća"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Carousel — full width bleed */}
      <div ref={emblaRef} className="overflow-hidden pl-6 lg:pl-12 xl:pl-[calc((100vw-1400px)/2+48px)]">
        <div className="flex">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="flex-[0_0_90%] sm:flex-[0_0_60%] lg:flex-[0_0_38%] xl:flex-[0_0_30%]"
            >
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
