"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FadeUp } from "@/components/ui/FadeUp";

type Category = "sve" | "crne" | "sive" | "aframe" | "interijer";

const filters: { key: Category; label: string }[] = [
  { key: "sve", label: "Sve" },
  { key: "crne", label: "Crne saune" },
  { key: "sive", label: "Sive & Premium" },
  { key: "aframe", label: "A-frame & Glamping" },
  { key: "interijer", label: "Interijer" },
];

const galleryImages: { src: string; alt: string; category: Category }[] = [
  { src: "/images/ponude/14.jpg", alt: "Matte crna sauna s narančastim LED interijerom", category: "crne" },
  { src: "/images/ponude/1.jpg", alt: "Crna vanjska sauna s tušem i staklenim panelom", category: "crne" },
  { src: "/images/ponude/2.jpg", alt: "NOEM Modul, tamnosiva cube sauna CGI render", category: "crne" },
  { src: "/images/ponude/7.jpg", alt: "Crna sauna s prirodnim borovim okvirom i velikom staklenom površinom", category: "crne" },
  { src: "/images/ponude/10.jpg", alt: "Crna cube sauna s tušem i drvenom platformom", category: "crne" },
  { src: "/images/ponude/11.jpg", alt: "Antracit sauna s asimetričnim staklenim vratima", category: "crne" },
  { src: "/images/ponude/12.jpg", alt: "Duboko crna sauna s full-height kliznim staklom", category: "crne" },
  { src: "/images/ponude/15.jpg", alt: "Matte crna sauna, minimalistički dizajn", category: "crne" },
  { src: "/images/ponude/4.jpg", alt: "Antracit cube sauna s panoramskim staklom i tušem", category: "sive" },
  { src: "/images/ponude/5.jpg", alt: "Tamno grafitna sauna s drvenom lamelnom roletom", category: "sive" },
  { src: "/images/ponude/6.jpg", alt: "Plavo-siva sauna s borovim interijerom", category: "sive" },
  { src: "/images/ponude/18.jpg", alt: "Velika antracit sauna s panoramskim staklom i Harvia peći", category: "sive" },
  { src: "/images/ponude/9.jpg", alt: "A-frame sauna s klupama, CGI render", category: "aframe" },
  { src: "/images/ponude/13.jpg", alt: "Tamno oraho A-frame glamping kućica s crnim okvirima", category: "aframe" },
  { src: "/images/ponude/16.jpg", alt: "Crna A-frame kućica s prozorima", category: "aframe" },
  { src: "/images/ponude/19.jpg", alt: "A-frame glamping struktura od prirodnog drveta", category: "aframe" },
  { src: "/images/ponude/enterijer.jpg", alt: "Interijer saune, borov drvo, Harvia peć, panoramski pogled na snijeg", category: "interijer" },
  { src: "/images/ponude/17.jpg", alt: "Interijer saune, borovo drvo, LED spot rasvjeta, klupe", category: "interijer" },
];

function Lightbox({
  images,
  index,
  onClose,
}: {
  images: typeof galleryImages;
  index: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(index);

  const prev = useCallback(() => setCurrent((c) => (c - 1 + images.length) % images.length), [images.length]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % images.length), [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[100] bg-black/92 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors z-10"
        aria-label="Zatvori"
      >
        <X size={28} />
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-1/2 -translate-x-1/2 text-white/50 text-[13px] tracking-[0.1em]">
        {current + 1} / {images.length}
      </div>

      {/* Image */}
      <div
        className="relative w-full h-full max-w-[90vw] max-h-[85vh] mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.35 }}
            className="relative w-full h-full"
          >
            <Image
              src={images[current].src}
              alt={images[current].alt}
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Nav arrows */}
      <button
        onClick={(e) => { e.stopPropagation(); prev(); }}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors bg-black/30 rounded-full p-2"
        aria-label="Prethodna"
      >
        <ChevronLeft size={28} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); next(); }}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition-colors bg-black/30 rounded-full p-2"
        aria-label="Sljedeća"
      >
        <ChevronRight size={28} />
      </button>
    </motion.div>
  );
}

export function GalerijaSection() {
  const [activeFilter, setActiveFilter] = useState<Category>("sve");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeFilter === "sve"
      ? galleryImages
      : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <section id="galerija" className="bg-[#f7f5f1] section-padding">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-10">
          <SectionLabel>Galerija</SectionLabel>
          <FadeUp>
            <h2
              className="font-display font-light text-[#2c2a26] mb-3 leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 3.5vw, 3.2rem)", letterSpacing: "-0.02em" }}
            >
              Naši radovi
            </h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-[15px] text-[#6b6b6b]">
              Svaki projekt jedinstven, pogledajte što smo izradili.
            </p>
          </FadeUp>
        </div>

        {/* Filter tabs */}
        <FadeUp delay={0.15}>
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setActiveFilter(f.key)}
                className={`px-5 py-2 rounded-full text-[13px] font-medium tracking-[0.04em] transition-all duration-300 ${
                  activeFilter === f.key
                    ? "bg-[#2c2a26] text-white"
                    : "bg-white text-[#6b6b6b] hover:text-[#2c2a26] border border-[#e6e2dc]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </FadeUp>

        {/* Masonry grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="columns-1 sm:columns-2 lg:columns-3 gap-4"
          >
            {filtered.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="break-inside-avoid mb-4 group relative cursor-pointer overflow-hidden"
                onClick={() => setLightboxIndex(i)}
              >
                <div className="relative w-full overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={600}
                    height={800}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#1a1a1a]/0 group-hover:bg-[#1a1a1a]/40 transition-all duration-500 flex items-center justify-center">
                    <span className="text-white text-[13px] font-medium tracking-[0.1em] opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-white/60 px-4 py-2">
                      Pogledaj →
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={filtered}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
